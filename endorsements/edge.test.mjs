import assert from 'node:assert/strict';
import {handler,mailbox} from '../supabase/functions/endorse/handler.mjs';
import worker from './worker.mjs';
const env={HMAC_SECRET:'x'.repeat(40),GATEWAY_SECRET:'test',SITE_ORIGIN:'https://site.test',DISPOSABLE_DOMAINS:'mail.test',ACADEMIC_DOMAINS:'uni.test'};
assert.equal(mailbox('A.B+alias@gmail.com').canonical,'ab@gmail.com');
assert.notEqual(mailbox('a.b@uni.test').canonical,mailbox('ab@uni.test').canonical);
for(const v of ['<x>@host.test','a..b@host.test','a@a@a.com','x@y','a@host.test\nBcc:x@y.test',42])assert(!mailbox(v));
let proof,code,issued=0,delivery=0,fail=false;
const api=handler(env,async(op,p)=>{
 if(fail)throw Error('private');
 if(op==='count')return {count:7};
 if(op==='gate')return {status:'ok'};
 if(op==='issue'){
  assert(!JSON.stringify(p).includes('@'));
  assert(p.domain);if(!issued)proof=p.proof;
  return {status:issued++?'denied':'send'};
 }
 if(op==='verify')return {status:p.proof===proof?'verified':'wrong'};
},async(url,opts)=>{
 if(url.includes('siteverify')){
  if(opts.body.get('response')==='offline')throw Error();
  return Response.json({success:opts.body.get('response')==='pass',hostname:'site.test',action:'endorse'});
 }
 delivery++;code=JSON.parse(opts.body).text.match(/\d{6}/)[0];return Response.json({});
});
const headers={origin:env.SITE_ORIGIN,'x-gateway':'test','x-visitor':'192.0.2.1','Content-Type':'application/json'};
const issue={op:'issue',purpose:'endorse',email:'person@uni.test',token:'pass'};
const post=(p,h=headers)=>api(new Request('https://edge.test',{headers:h,method:'POST',body:JSON.stringify(p)}));
for(const [p,status] of [[{op:'report'},400],[{email:'a@mail.test'},400],[{email:'foo'},400],[{token:'bad'},403],[{token:'offline'},503],[{count:9},400],[{op:'invalidate'},400]])assert.equal((await post({...issue,...p})).status,status);
assert.equal((await post(issue,{...headers,'x-gateway':'wrong'})).status,403);
assert.equal((await post(issue,{...headers,origin:'https://other.test'})).status,403);
assert.equal(delivery,0);
const {challenge}=await (await post(issue)).json();
assert(challenge&&code);assert.equal((await post(issue)).status,429);assert.equal(delivery,1);
const verify={op:'verify',email:issue.email,challenge,code};
assert.equal((await post({...verify,code:code==='000000'?'111111':'000000'})).status,400);
assert.equal((await (await post(verify)).json()).status,'verified');
fail=true;assert.equal((await post(issue)).status,503);
assert.equal((await worker.fetch(new Request('https://gateway.test/endorse',{headers}),env)).status,403);
console.log('Edge tests passed with fake providers');
