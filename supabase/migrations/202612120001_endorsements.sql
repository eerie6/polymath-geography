begin;
create schema endorsement;
revoke all on schema endorsement from public, anon, authenticated, service_role;
create table endorsement.votes(
 id uuid primary key default gen_random_uuid(),
 identity_key text unique not null check(identity_key ~ '^[a-f0-9]{64}$'),
 created timestamptz not null default now(),
 academic_domain text check(academic_domain ~ '^[a-f0-9]{64}$'),
 feedback text check(length(feedback)<=500),
 invalidated timestamptz
);
create table endorsement.codes(
 key text primary key, challenge uuid unique not null, proof text not null,
 purpose text not null check(purpose in ('endorse','withdraw')),
 domain_key text, expires timestamptz not null, attempts int not null default 0
);
create table endorsement.events(
 at_time timestamptz not null default now(), ip text, mailbox text, kind text not null,
 captcha text unique
);
create index on endorsement.events(at_time);
create index on endorsement.events(ip,at_time);
create index on endorsement.events(mailbox,at_time);
create table endorsement.audit(
 at_time timestamptz not null default now(), actor uuid not null, vote uuid, reason text not null
);
alter table endorsement.votes enable row level security;
alter table endorsement.codes enable row level security;
alter table endorsement.events enable row level security;
alter table endorsement.audit enable row level security;
revoke all on all tables in schema endorsement from public, anon, authenticated, service_role;

-- Only the server calls this RPC. All mutations of one address serialize.
create function public.endorsement_api(op text, p jsonb default '{}') returns jsonb
language plpgsql security definer set search_path = pg_catalog, endorsement as $$
declare
 k text:=p->>'key'; host text:=p->>'ip'; c endorsement.codes; result text;
 n int; recent int; first_day date; last_day date; admin_id uuid;
begin
 perform set_config('TimeZone','UTC',true);
 if op='count' then
  return jsonb_build_object('count',(select count(*) from votes where invalidated is null));
 elsif op='cleanup' then
  delete from codes where expires<=now();
  delete from events where at_time<now()-interval '24 hours';
  delete from audit where at_time<now()-interval '365 days';
  update votes set feedback=null where feedback is not null and created<now()-interval '90 days';
  return '{}';
 elsif op in ('report','invalidate') then
  admin_id:=(p->>'actor')::uuid;
  if op='invalidate' then
   if (p->>'reason') not in ('automation','confirmed abuse','invalid verification') then raise exception 'reason required'; end if;
   update votes set invalidated=now(),feedback=null where id=(p->>'id')::uuid and invalidated is null;
   if not found then raise exception 'unknown record'; end if;
   insert into audit(actor,vote,reason) values(admin_id,(p->>'id')::uuid,p->>'reason');
   return '{"status":"invalidated"}';
  end if;
  first_day:=(p->>'from')::date;last_day:=(p->>'to')::date;
  if last_day<first_day or last_day-first_day>365 then raise exception 'invalid range';end if;
  insert into audit(actor,reason) values(admin_id,'report');
  return jsonb_build_object(
   'total',(select count(*) from votes where invalidated is null),
   'prior',(select count(*) from votes where invalidated is null and created<first_day),
   'domains',(select count(distinct academic_domain) from votes where invalidated is null and created::date between first_day and last_day),
   'days',(select jsonb_agg(to_jsonb(d) order by day) from (
    select created::date as day,count(*) verified,count(academic_domain) academic from votes
    where invalidated is null and created::date between first_day and last_day group by 1) d),
   'events',(select jsonb_object_agg(kind,n_events) from (select kind,count(*) n_events from events where at_time::date between first_day and last_day group by kind) e),
   'records',(select jsonb_agg(to_jsonb(r)) from (select id,created,feedback,invalidated from votes where created::date between first_day and last_day order by created desc,id limit 100 offset (p->>'offset')::int) r),
   'audit',(select jsonb_agg(to_jsonb(a)) from (select * from audit order by at_time desc limit 100) a));
 end if;
 if host is null or host !~ '^[a-f0-9]{64}$' then raise exception 'missing client';end if;
 perform pg_advisory_xact_lock(1,hashtext(host));
 if op='gate' then
  select count(*),count(*) filter(where kind in ('captcha','wrong','blocked','replay')) into n,recent
  from events where ip=host and at_time>now()-interval '1 minute';
  if n>=120 or recent>=15 then
   if not exists(select from events where ip=host and kind='throttle' and at_time>now()-interval '1 minute') then
    insert into events(ip,kind) values(host,'throttle');
   end if;
   return '{"status":"limited"}';
  end if;
  insert into events(ip,kind) values(host,'request');
  return '{"status":"ok"}';
 elsif op in ('captcha','blocked') then
  insert into events(ip,kind) values(host,op);
  return '{"status":"denied"}';
 end if;
 if k is null or k !~ '^[a-f0-9]{64}$' then raise exception 'missing key'; end if;
 perform pg_advisory_xact_lock(2,hashtext(k));
 select * into c from codes where key=k for update;
 if op='issue' then
  if p->>'captcha' is null then raise exception 'missing token'; end if;
  insert into events(ip,mailbox,kind,captcha) values(host,k,'challenge',p->>'captcha') on conflict do nothing;
  if not found then
   insert into events(ip,kind) values(host,'replay');
   return '{"status":"denied"}';
  end if;
  select count(*),count(*) filter(where at_time>now()-interval '1 hour') into n,recent
  from events where mailbox=k and kind='send' and at_time>now()-interval '1 day';
  if n>=6 or recent>=3 or c.expires>now() or
   exists(select from events where mailbox=k and kind='send' and at_time>now()-interval '1 minute' * power(2,recent)) or
   (select count(*) from events where ip=host and kind='send' and at_time>now()-interval '1 hour')>=100 then
   insert into events(ip,mailbox,kind) values(host,k,'limited');
   return '{"status":"limited"}';
  end if;
  delete from codes where key=k;
  insert into codes(key,challenge,proof,purpose,domain_key,expires)
   values(k,(p->>'challenge')::uuid,p->>'proof',p->>'purpose',p->>'domain',now()+interval '10 minutes');
  result:='send';
 elsif op='verify' then
  if c.key is null or c.expires<=now() or c.challenge is distinct from (p->>'challenge')::uuid or c.attempts>=5 then result:='invalid';
  elsif c.proof is distinct from p->>'proof' then
   update codes set attempts=attempts+1 where key=k;
   result:='wrong';
  else
   delete from codes where key=k;
   if c.purpose='withdraw' then
    update audit set vote=null where vote in (select id from votes where identity_key=k);
    delete from votes where identity_key=k;
    delete from events where mailbox=k and kind<>'send';
    k:=null; result:='withdrawn';
   else
    insert into votes(identity_key,academic_domain,feedback) values(k,c.domain_key,nullif(p->>'feedback','')) on conflict do nothing;
    if found then result:='verified';
    elsif exists(select from votes where identity_key=k and invalidated is not null) then result:='rejected';
    else result:='duplicate';end if;
   end if;
  end if;
 else raise exception 'unknown operation'; end if;
 insert into events(ip,mailbox,kind) values(host,k,result);
 return jsonb_build_object('status',result);
end $$;
revoke all on function public.endorsement_api(text,jsonb) from public,anon,authenticated;
grant execute on function public.endorsement_api(text,jsonb) to service_role;
commit;
