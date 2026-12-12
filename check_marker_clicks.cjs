const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 for(const mobile of [false,true]){
  const p=await browser.newPage({viewport:{width:mobile?390:1280,height:850},hasTouch:mobile});
  await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(mobile?'downloads/Geography%20Study%20Guide.html':''));
  await p.click('#challenge > summary');
  await p.uncheck('#challenge-auto-center');
  await p.uncheck('#challenge-capitals');
  for(const region of ['World','Europe']){
   await p.selectOption('#challenge-region',region);
   await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
   for(const zoom of [2,5,8]){
    await p.evaluate(z=>{challengeZoom=z;sizeChallengeMap()},zoom);
    for(const iso of ['LIE','MCO','SMR']){
     const marker=p.locator('[data-marker-country="'+iso+'"]');
     await marker.evaluate(el=>el.scrollIntoView({block:'center',inline:'center'}));
     const {x,y,width,height}=await marker.boundingBox();
     const cx=x+width/2,cy=y+height/2;
     assert.deepEqual(await marker.evaluate(el=>{
       const b=el.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2,r=b.width/2;
       return [[0,0],[0,.8],[0,-.8],[.8,0],[-.8,0]].map(([a,b])=>document.elementFromPoint(x+r*a,y+r*b)===el)
         .concat(document.elementFromPoint(x,y-r-2)===el);
     }),[true,true,true,true,true,false],region+iso+zoom);
     if(mobile)await p.touchscreen.tap(cx,cy);else await p.mouse.click(cx,cy);
     assert.equal(await p.evaluate(()=>challengeSelected),iso);
    }
   }
  }
  await p.close();
  console.log(mobile?'Touch passed':'Mouse passed');
 }
 }finally{await browser.close()}
})();
