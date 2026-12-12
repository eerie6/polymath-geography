const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    for(const fallback of [false,true]){
      const p=await b.newPage({viewport:{width:fallback?375:1200,height:850}});
      p.setDefaultTimeout(5000);
      p.on('pageerror',e=>console.error(e.message));
      await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(fallback?'downloads/Geography%20Study%20Guide.html':''));
      await p.evaluate(()=>{window.now=0;performance.now=()=>window.now});
      await p.click('#challenge > summary');
      const star=iso=>p.locator('[data-capital-iso="'+iso+'"] path');
      assert.equal(await star('FRA').count(),0);
      await p.check('#challenge-capitals');
      assert.equal(await star('ZAF').count(),3);
      assert.equal(await p.locator('[data-capital-iso]').count(),await p.evaluate(()=>Object.values(capitalMarkers).flat().length));
      const choose=(iso,time)=>p.evaluate(([iso,time])=>{
        window.now=time;
        selectChallenge({target:document.querySelector('[data-challenge-country="'+iso+'"]')});
      },[iso,time]);
      const guess=(value,time)=>p.evaluate(([value,time])=>{
        window.now=time;$('challenge-answer').value=value;$('challenge-form').requestSubmit();
      },[value,time]);
      if(fallback)await p.evaluate(()=>window.open=()=>null);
      const open=async()=>{
        const popup=fallback?p:p.waitForEvent('popup');
        await p.click('#challenge-sequence');
        return await popup;
      };
      let view=await open();
      assert(await view.isVisible('.sequence-empty'));
      if(fallback)await view.click('#answer-history button');
      await choose('JPN',0);
      assert.equal(await star('JPN').getAttribute('fill'),'black');
      assert.equal(await star('FRA').getAttribute('fill'),'black');
      await guess('wrong',1000);
      await p.evaluate(()=>{window.now=2000;$('challenge-skip').click()});
      await choose('FRA',2000);
      await guess('France',3000);
      await choose('JPN',3000);
      assert.equal(await star('FRA').getAttribute('fill'),'black');

      await guess('Jappan',4500);
      await p.evaluate(()=>window.now=5000);
      await p.click('#accept-country-spelling');
      await choose('CAN',5000);
      await p.click('#challenge-reveal');
      if(fallback)view=await open();
      const cards=view.locator('#answer-history li');
      assert.equal(await cards.count(),3);
      assert.match(await cards.nth(2).innerText(),/Canada\s+Revealed/);
      assert.match(await cards.nth(0).innerText(),/France\s+1.00s\s+1st try/);
      assert.match(await cards.nth(1).innerText(),/Japan\s+4.00s\s+3rd try/);
      assert.equal(await cards.locator('.sequence-capital svg').count(),0);

      const stats=await view.locator('#answer-history dl').innerText();
      for(const v of ['France · 1.00s','Japan · 4.00s','50.0%','2.50s','5.00s'])assert(stats.includes(v),stats);
      await view.waitForFunction(()=>[...document.querySelectorAll('#answer-history li img')].every(i=>i.naturalWidth));
      await view.click('#answer-history button');
      view=await open();
      assert.equal(await view.locator('#answer-history li').count(),3);
      if(fallback)await view.click('#answer-history button');
      await p.click('#challenge-reset');
      if(fallback)view=await open();
      assert(await view.isVisible('.sequence-empty'));
      if(fallback)await view.click('#answer-history button');
      p.once('dialog',dialog=>dialog.accept());
      await p.click('#challenge-reveal-all');
      if(fallback)view=await open();
      assert.equal(await view.locator('#answer-history li .revealed').count(),397);
      assert.match(await view.locator('#answer-history dl').innerText(),/0 \/ 197/);
      if(fallback)await view.click('#answer-history button');
      await p.click('#challenge-reset');
      if(fallback)view=await open();
      assert.equal(await view.locator('#answer-history li').count(),0);
      console.log(fallback?'Mobile dialog passed':'Live popup passed');
      await p.close();
    }
  }finally{await b.close()}
})();
