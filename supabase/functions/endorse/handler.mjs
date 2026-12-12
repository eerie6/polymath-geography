const bytes=new TextEncoder();
export function mailbox(input){
 if(typeof input!=='string'||input.length>254)return;
 const [local,domain,...extra]=input.trim().split('@');
 if(extra.length||!domain||local.length>64||!/^[-A-Za-z0-9_+.'%]+$/.test(local)||/^\.|\.\.|\.$/.test(local)||!/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(domain))return;
 const d=domain.toLowerCase(), email=local+'@'+d;
 // Only consumer Gmail documents equivalent dotted addresses.
 const canonical=['gmail.com','googlemail.com'].includes(d)?local.toLowerCase().split('+')[0].replaceAll('.','')+'@gmail.com':email;
 if(canonical.startsWith('@'))return;
 return {email,canonical,d};
}
function pin(){
 const a=new Uint32Array(1);
 do crypto.getRandomValues(a);while(a[0]>=4294000000);
 return String(a[0]%1000000).padStart(6,'0');
}
export function handler(env,rpc,request=fetch){
 const origin=env.SITE_ORIGIN;
 if(!origin||!env.GATEWAY_SECRET||env.HMAC_SECRET?.length<32||!env.HMAC_SECRET)throw Error('Configuration missing');
 const key=crypto.subtle.importKey('raw',bytes.encode(env.HMAC_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const mac=async(...v)=>Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',await key,bytes.encode(JSON.stringify(v)))),x=>x.toString(16).padStart(2,'0')).join('');
 const list=s=>(s||'').toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
 const denied=list(env.DISPOSABLE_DOMAINS);
 return async req=>{
  const h=req.headers;
  const reply=(data,status=200)=>Response.json(data,{status,headers:{'Access-Control-Allow-Origin':origin,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  const invalid=()=>reply({status:'invalid'},400);
  const limited=()=>reply({status:'limited'},429);
  try{
   if(h.get('x-gateway')!==env.GATEWAY_SECRET||h.get('origin')!==origin)return reply({},403);
   if(req.method==='GET')return reply(await rpc('count',{}));
   const address=h.get('x-visitor');
   if(req.method!=='POST'||!address||h.get('content-type')!=='application/json')return invalid();
   const ip=await mac('ip',address);
   if((await rpc('gate',{ip})).status!=='ok')return limited();
   const raw=await req.text();
   if(raw.length>4096)return invalid();
   let p;
   try{p=JSON.parse(raw)}catch{return invalid()}
   const m=mailbox(p?.email);
   if(!m)return invalid();
   const key=await mac('email',m.canonical);
   if(p.op==='verify'){
    if(Object.keys(p).some(k=>!['op','email','challenge','code','feedback'].includes(k))||typeof p.code!=='string'||!/^\d{6}$/.test(p.code)||typeof p.challenge!=='string'||!/^([a-f0-9]{8}-)([a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(p.challenge))return invalid();
    const feedback=p.feedback??'';
    if(typeof feedback!=='string'||feedback.length>500||/[\x00-\x08\x0b-\x1f]/.test(feedback))return invalid();
    const r=await rpc('verify',{key,ip,challenge:p.challenge,proof:await mac('otp',key,p.challenge,p.code),feedback:feedback.trim()});
    return ['duplicate','withdrawn','verified','rejected'].includes(r.status)?reply(r):invalid();
   }
   if(p.op!=='issue'||Object.keys(p).some(k=>!['op','purpose','token','email'].includes(k))||!['endorse','withdraw'].includes(p.purpose)||typeof p.token!=='string'||!p.token.length||p.token.length>2048)return invalid();
   if(p.purpose==='endorse'&&denied.some(d=>m.d===d||m.d.endsWith('.'+d))){
    await rpc('blocked',{ip});return reply({status:'blocked'},400);
   }
   const check=await request('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:p.token,remoteip:address}),signal:AbortSignal.timeout(6000)});
   if(!check.ok)throw Error();
   const verdict=await check.json();
   if(verdict.success!==true||verdict.hostname!==new URL(origin).hostname||verdict.action!=='endorse'){
    await rpc('captcha',{ip});return reply({status:'captcha'},403);
   }
   const code=pin(),challenge=crypto.randomUUID();
   const domain=list(env.ACADEMIC_DOMAINS).includes(m.d)?await mac('domain',m.d):null;
   const r=await rpc('issue',{key,ip,challenge,domain,purpose:p.purpose,captcha:await mac('token',p.token),proof:await mac('otp',key,challenge,code)});
   if(r.status!=='send')return limited();
   const mail=await request('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_KEY,'Content-Type':'application/json','Idempotency-Key':challenge},signal:AbortSignal.timeout(8000),body:JSON.stringify({from:env.MAIL_FROM,to:[m.email],subject:'Polymath verification code',text:'Your code to '+(p.purpose==='withdraw'?'withdraw your endorsement':'endorse Polymath')+' is '+code+'. It expires in 10 minutes. Do not share it. If you did not request this, ignore this email.'})});
   if(!mail.ok)throw Error();
   return reply({status:'sent',challenge});
  }catch{return reply({status:'unavailable'},503)}
 };
}
