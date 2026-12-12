const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  for(const offline of [false,true]){
   const p=await b.newPage({viewport:{width:offline?360:1220,height:800}});
   p.setDefaultTimeout(8000);
   p.on('dialog',d=>d.accept());
   await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(offline?'downloads/Geography%20Study%20Guide.html':''));
   await p.context().setOffline(true);
   await p.click('#country-challenge>summary');
   const score=await p.textContent('#challenge-score');
   const start=async iso=>{
    await p.selectOption('#place-country',iso);await p.click('#place-start');await p.waitForSelector('#place-map');
   };
   await start('VAT');
   await p.fill('#place-answer','Vatican City');await p.press('#place-answer','Enter');
   assert.match(await p.textContent('#place-status'),/1 correct/);
   await start('FRA');await p.click('#place-in');await p.click('#place-fit');await p.click('#place-reveal');
   assert.match(await p.textContent('#place-status'),/1 revealed/);
   await p.evaluate(()=>{window.originalConfirm=window.confirm;window.confirm=()=>false});
   await p.click('#place-in');
   await p.fill('#place-answer','unfinished');
   await p.click('#place-all');
   assert.match(await p.textContent('#place-status'),/10 revealed/);
   assert(await p.isVisible('#place-list'));
   assert.equal(await p.locator('#place-list li').count(),10);
   await p.click('#place-undo');
   assert.match(await p.textContent('#place-status'),/1 revealed/);
   assert.equal(await p.inputValue('#place-answer'),'unfinished');
   assert.equal(await p.locator('#place-list li').count(),1);
   await p.click('#place-all');
   await start('JPN');
   await start('FRA');
   assert(await p.isVisible('#place-list'));
   assert.equal(await p.locator('#place-list li').count(),10);
   await p.evaluate(()=>{window.confirm=window.originalConfirm});
   await start('VAT');assert.match(await p.textContent('#place-status'),/1 correct/);
   await p.click('#place-restart');assert.match(await p.textContent('#place-status'),/0 correct/);
   assert.equal(await p.textContent('#challenge-score'),score);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   console.log(offline?'Offline':'Web',await p.evaluate(async()=>{
    let count=0;
    for(const r of DATA){
     const bytes=Uint8Array.from(atob(cityPacks[r.iso]),c=>c.charCodeAt(0));
     const [w,h,path,rows]=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
     if(!rows.length||!path||rows.some(([name,x,y])=>!name||x<0||x>w||y<0||y>h))throw Error(r.iso);
     count+=rows.length;
    }
    return [DATA.length,count];
   }));
   await p.close();
  }
 }finally{await b.close()}
})();
