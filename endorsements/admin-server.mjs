import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
const {SUPABASE_URL:url,SUPABASE_PUBLISHABLE_KEY:key}=process.env;
if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)||!key?.startsWith('sb_publishable_'))throw Error('Set project URL and publishable key');
createServer((req,res)=>{
 const types={'/':'text/html','/admin.js':'text/javascript','/config':'application/json'};
 if(req.headers.host!=='127.0.0.1:8789'||req.method!=='GET'||!Object.hasOwn(types,req.url)){res.writeHead(404).end();return}
 res.writeHead(200,{'Content-Type':types[req.url]+';charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'; connect-src 'self' "+url});
 res.end(req.url==='/config'?JSON.stringify({url,key}):readFileSync(new URL(req.url==='/'?'admin.html':'admin.js',import.meta.url)));
}).listen(8789,'127.0.0.1',()=>console.log('Private review at http://127.0.0.1:8789'));
