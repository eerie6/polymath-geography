const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 for(const width of [1280,360])for(const path of ['index.html','anatomy.html']){
  const p=await browser.newPage({viewport:{width,height:850}});
  p.setDefaultTimeout(4000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  let result='verified';
  await p.route('**/*',async r=>{
   const u=new URL(r.request().url());
   if(u.host==='api.test')return r.fulfill({headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'content-type'},json:r.request().method()==='POST'?(r.request().postDataJSON().op==='issue'?{status:'sent',challenge:'stub'}:{status:result}):{count:42}});
   if(u.host==='challenges.cloudflare.com')return r.fulfill({contentType:'text/javascript',body:"window.turnstile={render:(e,o)=>{o.callback('dummy');return 1},remove(){},reset(){}}"});
   if(u.host!=='site.test')return r.abort();
   if(u.pathname.endsWith('config.js'))return r.fulfill({contentType:'text/javascript',body:"export const endpoint='https://api.test/endorse',sitekey='dummy'"});
   if(!/^\/[\w./-]+$/.test(u.pathname)||!fs.existsSync('docs'+u.pathname))return r.abort();
   return r.fulfill({path:'docs'+u.pathname});
  });
  await p.goto('https://site.test/'+path);
  await p.waitForSelector('.endorse button');
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.innerText('.endorse strong'),'42');
  assert(await p.evaluate(()=>{
   const a=document.querySelector('.endorse').getBoundingClientRect(),b=document.querySelector('header h1').getBoundingClientRect();
   return a.right<=innerWidth&&(innerWidth>825?a.left>=b.right:a.top>=b.bottom-1);
  }));
  if(process.env.SHOTS)await p.locator('header').first().screenshot({path:'.tools/'+width+path+'.png'});
  for(result of ['verified','duplicate','withdrawn']){
   await p.click('.endorse button');
   if(result==='withdrawn')await p.selectOption('#endorse-box select','withdraw');
   await p.fill('#endorse-box input[type=email]','test@example.org');
   await p.click('#endorse-box [type=submit]');
   await p.fill('[name=code]','123456');
   assert(await p.evaluate(()=>{const d=document.querySelector('#endorse-box');return d.scrollWidth<=d.clientWidth+1}));
   await p.click('#endorse-box [type=submit]');
   await p.waitForSelector('#endorse-box [type=submit]',{state:'hidden'});
   assert.match(await p.innerText('#endorse-box [role=status]'),/verified|already|deleted/);
   await p.keyboard.press('Escape');
   assert(await p.locator('.endorse button').evaluate(b=>b===document.activeElement));
  }
  assert.deepEqual(errors,[]);console.log(width,path,'passed');await p.close();
 }
 }finally{await browser.close()}
})();
