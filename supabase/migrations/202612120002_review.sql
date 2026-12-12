begin;
create table endorsement.reviewers(id uuid primary key);
alter table endorsement.reviewers enable row level security;
revoke all on endorsement.reviewers from public,anon,authenticated,service_role;
create function public.endorsement_review(op text,p jsonb) returns jsonb
language plpgsql security definer set search_path=pg_catalog,endorsement as $$
begin
 if (auth.jwt()->>'aal') is distinct from 'aal2' or
    not exists(select from reviewers where id=auth.uid()) or
    op not in ('report','invalidate') or op is null then
  raise exception 'access denied' using errcode='42501';
 end if;
 return public.endorsement_api(op,coalesce(p,'{}')||jsonb_build_object('actor',auth.uid()));
end $$;
revoke all on function public.endorsement_review(text,jsonb) from public,anon;
grant execute on function public.endorsement_review(text,jsonb) to authenticated;
commit;
