'use strict';
const el=id=>document.getElementById(id),main=document.querySelector('main');
const date=d=>new Date(d).toISOString().slice(0,10);
let token='',config,report,offset=0,series=[],range;
el('range').elements.to.value=date(Date.now());
el('range').elements.from.value=date(Date.now()-29*86400000);
async function post(path,body){
 const headers={apikey:config.key,'Content-Type':'application/json'};
 if(token)headers.Authorization='Bearer '+token;
 const r=await fetch(config.url+path,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store',redirect:'error'});
 if(!r.ok)throw Error();
 return r.status===204?{}:r.json();
}
const review=(op,p)=>post('/rest/v1/rpc/endorsement_review',{op,p});
function run(fn){return async e=>{
 e.preventDefault();
 el('status').textContent='Working…';
 try{await fn();el('status').textContent=''}
 catch{el('status').textContent='Request failed. Check access, connection and date range (maximum 366 days).'}
}}
el('login').onsubmit=run(async()=>{
 config=await (await fetch('/config')).json();
 let login=el('login'),{email,password,otp}=Object.fromEntries(new FormData(login));
 login.reset();token='';
 const session=await post('/auth/v1/token?grant_type=password',{email,password});
 token=session.access_token;
 let factor=session.user.factors?.find(f=>f.factor_type==='totp'&&f.status==='verified');

 if(!factor){
  if(!confirm('Set up an authenticator on this private computer? Never share the setup key.'))throw Error();
  factor=await post('/auth/v1/factors',{factor_type:'totp',friendly_name:'Polymath '+Date.now()});
  const setup=el('enroll');
  setup.hidden=false;
  setup.textContent='Enter this secret into your authenticator. '+factor.totp.secret;
  const done=document.createElement('button');
  done.type='button';done.textContent='Verify authenticator';
  setup.append(done);login.hidden=true;
  const expiry=setTimeout(()=>location.reload(),120000);
  await new Promise(resolve=>{done.onclick=resolve});
  clearTimeout(expiry);login.hidden=false;
  otp=prompt('Six-digit code from your authenticator');
 }
 el('enroll').textContent='';
 const base='/auth/v1/factors/'+factor.id;
 const challenge=await post(base+'/challenge',{});
 token=(await post(base+'/verify',{challenge_id:challenge.id,code:otp})).access_token;
 await apply();login.hidden=true;main.hidden=false;
 setTimeout(()=>location.reload(),900000);
});
el('exit').onclick=async()=>{try{await post('/auth/v1/logout?scope=local',{})}finally{location.reload()}};
function row(target,values){
 const tr=el(target).insertRow();
 for(const v of values)tr.insertCell().textContent=v??'';
 return tr;
}
function chart(){
 const buckets=new Map(),daily=new Map((report.days||[]).map(d=>[d.day,d]));
 for(let d=new Date(range.from);date(d)<=range.to;d.setUTCDate(d.getUTCDate()+1)){
  const t=new Date(d);
  if(el('period').value==='Month')t.setUTCDate(1);
  if(el('period').value==='Week')t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7);
  const key=date(t),b=buckets.get(key)||[0,0],v=daily.get(date(d));
  buckets.set(key,[b[0]+(v?.verified||0),b[1]+(v?.academic||0)]);
 }
 let sum=report.prior;
 series=Array.from(buckets,([day,[n,a]])=>[day,n,a,n-a,sum+=n]);
 el('series').replaceChildren();
 const peak=Math.max(1,...series.map(r=>r[1]));
 for(const r of series){
  const tr=row('series',r);
  for(const i of [1,4]){
   const m=document.createElement('meter');m.max=i===1?peak:Math.max(1,report.total);m.value=r[i];m.setAttribute('aria-label',i===1?'New':'Cumulative');tr.cells[i].append(m);
  }
 }
 el('stats').textContent=report.total+' verified overall · '+(sum-report.prior)+' in range · '+report.domains+' academic domains in range';
}
async function load(){
 report=await review('report',{...range,offset});
 chart();
 el('events').textContent=Object.entries(report.events||{}).map(([k,n])=>k+' '+n).join(' · ')||'No retained events';
 el('records').replaceChildren();el('audit').replaceChildren();
 for(const a of report.audit||[])row('audit',[a.at_time,a.actor,a.reason,a.vote]);
 for(const r of report.records||[]){
  const tr=row('records',[r.created,r.id,r.feedback,r.invalidated]);
  if(r.invalidated)continue;
  const select=document.createElement('select'),button=document.createElement('button');
  select.setAttribute('aria-label','Reason for '+r.id);
  for(const s of ['automation','confirmed abuse','invalid verification'])select.add(new Option(s,s));
  button.textContent='Invalidate';
  button.onclick=run(async()=>{
   if(!confirm('Invalidate '+r.id+' for '+select.value+'? This removes feedback.'))return;
   await review('invalidate',{id:r.id,reason:select.value});await load();
  });
  tr.cells[3].append(select,button);
 }
 el('prev').disabled=!offset;el('next').disabled=report.records?.length!==100;
}
async function apply(){offset=0;range=Object.fromEntries(new FormData(el('range')));await load()}
el('range').onsubmit=run(apply);
el('next').onclick=run(async()=>{offset+=100;await load()});
el('prev').onclick=run(async()=>{offset=Math.max(0,offset-100);await load()});
el('period').onchange=chart;
el('csv').onclick=()=>{
 const a=document.createElement('a');a.download='polymath-'+el('period').value+'.csv';
 a.href=URL.createObjectURL(new Blob(['period_start,verified,academic,other,cumulative\r\n'+series.map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}));
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
