import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('docs');
const server=createServer(async(req,res)=>{
 try{
  const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if(!path.startsWith(root+sep)&&path!==root)throw Error();
  const file=path===root?root+'/index.html':path;
  if(req.method==='HEAD'){await stat(file);res.writeHead(200).end();return}
  const data=await readFile(file);
  res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png'})[extname(path)]||'text/html;charset=utf-8');
  res.end(data);
 }catch{res.writeHead(404).end()}
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
try{
 for(const f of ['endorsements/project.test.cjs','check_water_challenge.cjs','check_gauntlet.cjs','anatomy/test.cjs']){
  const proc=spawn(process.execPath,[f],{stdio:'inherit',env:{...process.env,SITE_URL:'http://127.0.0.1:'+server.address().port+'/'}});
  const [code]=await once(proc,'exit');
  console.log(f,code);
  if(code!==0)process.exitCode=1;
 }
}finally{server.close()}
