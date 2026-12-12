// Only this gateway can supply a trusted visitor address to the Edge Function.
export default {async fetch(req,env){
 const origin=env.SITE_ORIGIN,ip=req.headers.get('CF-Connecting-IP');
 if(!ip||!origin||req.headers.get('origin')!==origin||new URL(req.url).pathname!=='/endorse')return new Response(null,{status:403});
 const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type'};
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(!['GET','POST'].includes(req.method))return new Response(null,{status:405});
 if(req.method==='POST'&&(req.headers.get('content-type')!=='application/json'||!req.headers.has('content-length')||Number(req.headers.get('content-length'))>4096||req.headers.has('content-encoding')))return new Response(null,{status:400,headers:cors});
 return fetch(env.EDGE_URL,{method:req.method,body:req.body,redirect:'error',headers:{origin,'x-gateway':env.GATEWAY_SECRET,'x-visitor':ip,'Content-Type':'application/json'}});
}};
