const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  for(const offline of [false,true]){
   const p=await b.newPage({viewport:{width:offline?375:1280,height:820}});
   p.setDefaultTimeout(5000);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(offline?'downloads/Geography%20Study%20Guide.html':''));
   await p.context().setOffline(true);
   await p.click('#water-challenge>summary');
   const original=await p.textContent('#challenge-score');
   await p.waitForSelector('.water-point');
   assert.equal(await p.locator('.water-point').count(),173);
   assert.deepEqual(await p.evaluate(()=>{
     const seas=WATER_TARGETS.World.filter(r=>r.kind==="sea");
     return [seas.length,seas.filter(r=>r.path.includes("L")).length,seas.find(r=>r.name==="Sargasso Sea").path.includes("L"),WATER_TARGETS.Asia.some(r=>r.name==="Norwegian Sea")];
   }),[71,44,false,false]);
   const issues=await p.evaluate(()=>{
     const c=document.createElement('canvas').getContext('2d'),issues=[];
     c.lineWidth=.22;c.lineCap='round';
     for(const [region,rows] of Object.entries(WATER_TARGETS)){
       const land=CHALLENGE_MAPS[region].features.map(f=>new Path2D(f.path));
       if(region==='World')land.push(new Path2D(WATER_ANTARCTICA));
       for(const {name,kind,path,x,y} of rows){
         const g=new Path2D(path);
         if(kind==='river'?!c.isPointInStroke(g,x,y):path.includes('L')&&!c.isPointInPath(g,x,y,'evenodd'))issues.push([region,name,'off shape']);
         if(!['lake','river'].includes(kind)&&land.some(f=>c.isPointInPath(f,x,y,'evenodd')))issues.push([region,name,'over land']);
       }
     }
     return issues;
   });
   assert.deepEqual(issues,[]);
   await p.locator('#water-frame').screenshot({path:require('node:path').join(require('node:os').tmpdir(),'water'+offline+'.png')});
   await p.check('#water-last');
   const [popup]=await Promise.all([p.waitForEvent('popup'),p.click('#water-sequence')]);
   await p.evaluate(()=>{
     const i=WATER_TARGETS.World.findIndex(r=>r.name==='Indian Ocean');
     document.querySelector('[data-point="'+i+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));
   });
   await p.fill('#water-answer','indian');await p.press('#water-answer','Enter');
   assert.equal(await p.innerText('#water-pin'),'Indian Ocean');
   assert.equal(await popup.innerText('li strong'),'Indian Ocean');
   await p.selectOption('#water-kind','ocean');
   assert.match(await p.innerText('#water-score'),/1 \/ 5/);
   await p.click('#water-all');assert.equal(await p.locator('#water-found li').count(),5);
   await p.click('#water-all');assert.equal(await p.locator('#water-found li').count(),1);
   await p.selectOption('#water-kind','sea');
   assert.equal(await p.locator('.water-point').count(),71);
   await p.evaluate(()=>{
     WATER_TARGETS.World.filter(r=>r.kind==='sea').forEach((r,i)=>{
       document.querySelector('#water-map [data-point="'+i+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));
       document.querySelector('#water-answer').value=r.name;
       document.querySelector('#water-form').requestSubmit();
     });
   });
   assert.match(await p.innerText('#water-score'),/71 \/ 71 identified · 71 recalled/);
   await p.click("#water-reset");
   await p.selectOption('#water-kind','');
   await p.click('#water-in');await p.click('#water-skip');await p.click('#water-reveal');
   await p.selectOption('#water-colors','green');await p.check('#water-countries');
   await p.selectOption('#water-region','Asia');
   await p.click('#water-reset');assert.equal(await popup.locator('li').count(),0);
   assert.equal(original,await p.textContent('#challenge-score'));
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   await popup.close();await p.close();console.log(offline?'Offline mobile passed':'Desktop passed');
  }
 }finally{await b.close()}
})();
