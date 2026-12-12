import {handler} from './handler.mjs';
const env=Deno.env.toObject();
for(const k of ['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','TURNSTILE_SECRET','RESEND_KEY','MAIL_FROM','DISPOSABLE_DOMAINS'])if(!env[k])throw Error('Missing configuration');
Deno.serve(handler(env,async(op:string,p:unknown)=>{
 const token=env.SUPABASE_SERVICE_ROLE_KEY;
 const r=await fetch(env.SUPABASE_URL+'/rest/v1/rpc/endorsement_api',{method:'POST',headers:{'Content-Type':'application/json',apikey:token,Authorization:'Bearer '+token},body:JSON.stringify({op,p}),signal:AbortSignal.timeout(5000)});
 if(!r.ok)throw Error('Database unavailable');
 return r.json();
}));
