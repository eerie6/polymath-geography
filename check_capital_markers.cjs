const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage();
    await page.goto(process.env.SITE_URL||'http://localhost:3000/');
    const count=await page.evaluate(async()=>{
      let total=0;
      for(const r of DATA){
        const box=document.createElement('div');
        box.innerHTML=profile(r);
        const stars=box.querySelectorAll('.capital-star');
        const img=box.querySelector('.capital-map img');
        await img.decode();
        if(img.naturalWidth!==1500||![1170,1395].includes(img.naturalHeight))throw Error(r.iso);
        if(stars.length!==({ZAF:3,SWZ:2}[r.iso]||1))throw Error(r.iso);
        total+=stars.length;
      }
      return total;
    });
    assert.equal(count,200);
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:850});
      for(const iso of ['FRA','SWZ','ZAF','NRU']){
        await page.selectOption('#country',iso);
        await page.click('[data-regional]');
        await page.click('#zoomin');
        await page.evaluate(async iso=>{
          for(const root of ['#card .capital-map','#zoom-frame']){
            const box=document.querySelector(root),img=box.querySelector('img');
            await img.decode();
            const rect=img.getBoundingClientRect();
            const stars=box.querySelectorAll('.capital-star');
            if(stars.length!==capitalMarkers[iso].length)throw Error(iso);
            stars.forEach((star,i)=>{
              const s=star.getBoundingClientRect(),[,x,y]=capitalMarkers[iso][i];
              if(!s.width||Math.abs(s.x+s.width/2-rect.x-x*rect.width/100)>1||
                 Math.abs(s.y+s.height/2-rect.y-y*rect.height/100)>1)throw Error(iso+root);
            });
          }
        },iso);
        await page.click('#closemap');
      }
    }
    console.log(count,'markers verified');
  }finally{await browser.close()}
})();
