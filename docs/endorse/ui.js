import {endpoint,sitekey} from './config.js';
const header=document.querySelector('header');
const box=document.createElement('aside');
box.className='endorse';
box.innerHTML='<span>Verified Endorsements</span><strong aria-live="polite">—</strong><button type="button" hidden>Found this tool useful? Endorse it</button><a href="endorse/privacy.html">Privacy & withdrawal</a>';
header.insertBefore(box,header.querySelector('p'));
const count=box.querySelector('strong'),open=box.querySelector('button');
const configured=endpoint.startsWith('https://')&&sitekey;
if(!configured){
 count.textContent='Not enabled';open.hidden=false;open.disabled=true;
}else{
 open.hidden=false;
 setup();
}
function setup(){
 const dialog=document.createElement('dialog');
 dialog.id='endorse-box';
 dialog.setAttribute('aria-labelledby','endorse-title');
 dialog.innerHTML=`<form method="post">
 <h2 id="endorse-title">Verified Endorsements</h2>
 <small>One endorsement covers Geography and Anatomy. Studying is free either way. <a href="endorse/privacy.html" target="_blank" rel="noopener">Privacy notice</a></small>
 <label>Request<select name="purpose"><option value="endorse">Endorse Polymath</option><option value="withdraw">Withdraw and delete my endorsement</option></select></label>
 <label>Personal or academic email<input required type="email" name="email" autocomplete="email" maxlength="254"></label>
 <div id="bot-check"></div>
 <label hidden>Six-digit code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6"></label>
 <label hidden>Optional private feedback<textarea name="feedback" maxlength="500" placeholder="Please omit personal information"></textarea></label>
 <span role="status" aria-live="polite"></span>
 <button type="submit">Send code</button><button type="button">Close</button></form>`;
 document.body.append(dialog);
 const form=dialog.querySelector('form'),{email,purpose,code,feedback}=form.elements;
 const [submit,close]=form.querySelectorAll('button'),message=form.querySelector('[role=status]'),bot=form.querySelector('#bot-check');
 let widget,token='',challenge='',loading,busy=false,session=0;
 async function api(data){
  const res=await fetch(endpoint,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(18000),...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})});
  return res.json();
 }
 async function refresh(){
  try{
   const r=await api();
   if(!Number.isSafeInteger(r.count)||r.count<0)throw Error();
   count.textContent=r.count.toLocaleString();
  }catch{count.textContent='Unavailable'}
 }
 refresh();
 function load(){
  if(!loading)loading=new Promise((ok,fail)=>{
   const s=document.createElement('script');
   s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
   s.onload=ok;s.onerror=()=>{loading=null;fail()};document.head.append(s);
  });
  return loading;
 }
 open.onclick=async()=>{
  const current=++session;
  form.reset();challenge=token='';busy=false;code.required=false;
  code.parentElement.hidden=feedback.parentElement.hidden=true;
  email.disabled=purpose.disabled=bot.hidden=submit.hidden=false;
  submit.disabled=true;submit.textContent='Send code';
  message.textContent='Loading security check…';
  dialog.showModal();email.focus();
  try{
   await load();
   if(current!==session)return;
   widget=window.turnstile.render(bot,{sitekey,action:'endorse',size:'compact',
    callback:t=>{if(current===session&&!challenge){token=t;submit.disabled=false;if(message.textContent==='Loading security check…')message.textContent=''}},
    'expired-callback':()=>{if(!challenge){submit.disabled=true;token='';message.textContent='Security check expired. Please retry.'}},
    'error-callback':()=>{message.textContent='Security check failed. Close and try again.'}});
  }catch{message.textContent='Security check unavailable. Please retry later.'}
 };
 close.onclick=()=>dialog.close();
 dialog.onclose=()=>{
  session++;form.reset();token=challenge='';
  if(widget!=null){window.turnstile.remove(widget);widget=null}
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  if(busy||(!challenge&&!token))return;
  const current=session;
  busy=true;submit.disabled=true;message.textContent='Please wait…';
  try{
   const r=await api(challenge?{op:'verify',email:email.value,challenge,code:code.value,feedback:feedback.value}:{op:'issue',purpose:purpose.value,email:email.value,token});
   if(current!==session)return;
   if(r.status==='sent'){
    challenge=r.challenge;purpose.disabled=email.disabled=bot.hidden=code.required=true;
    code.parentElement.hidden=false;feedback.parentElement.hidden=purpose.value==='withdraw';
    submit.textContent=purpose.value==='withdraw'?'Verify and withdraw':'Verify endorsement';
    message.textContent='Check your email. The code expires in 10 minutes.';code.focus();
   }else if(['verified','duplicate','withdrawn','rejected'].includes(r.status)){
    message.textContent=({verified:'Thank you! Your endorsement is verified.',duplicate:'You have already endorsed Polymath.',withdrawn:'Any matching endorsement and feedback have been deleted.',rejected:'This endorsement cannot be recorded.'})[r.status];
    submit.hidden=code.parentElement.hidden=feedback.parentElement.hidden=true;close.focus();refresh();
   }else{
    message.textContent=({limited:'Too many requests. Please wait before trying again.',blocked:'Use a permanent email address.',invalid:challenge?'Incorrect or expired code. Five attempts maximum.':'Check your email address.',captcha:'Please repeat the security check.'})[r.status]||'Service unavailable. Please try again later.';
    if(challenge)code.select();
   }
  }catch{if(current===session)message.textContent='Connection interrupted. Check your email and retry later.'}
  finally{
   if(current===session){
    busy=false;submit.disabled=false;
    if(!challenge){token='';submit.disabled=true;window.turnstile.reset(widget)}
   }
  }
 };
}
