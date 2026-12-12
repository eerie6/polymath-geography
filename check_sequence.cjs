const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    for(const mobile of [false,true]){
      const p=await b.newPage({viewport:{width:mobile?375:1200,height:850}});
      p.setDefaultTimeout(5000);
      p.on('pageerror',e=>console.error(e.message));
      await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(mobile?'downloads/Geography%20Study%20Guide.html':''));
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
      const open=async()=>{
        await p.click('#challenge-sequence');
        assert.equal(p.context().pages().length,1);
        assert(await p.isVisible('#answer-history'));
        assert(await p.evaluate(()=>{
          const outer=$('challenge-scroll').parentElement.getBoundingClientRect();
          const inner=$('answer-history').getBoundingClientRect();
          return ['top','left','height','width'].every(k=>Math.abs(outer[k]-inner[k])<1)&&$('challenge-scroll').inert;
        }));
        return p;
      };
      await p.click('#challenge-zoom-in');
      const mapState=()=>p.evaluate(()=>[challengeZoom,$('challenge-scroll').scrollLeft,$('challenge-scroll').scrollTop]);
      const before=await mapState();
      let view=await open();
      assert(await view.isVisible('.sequence-empty'));
      await view.click('#answer-history button');
      assert.deepEqual(await mapState(),before);
      await choose('JPN',0);
      assert.equal(await star('JPN').getAttribute('fill'),'black');
      assert.equal(await star('FRA').getAttribute('fill'),'black');
      await p.evaluate(()=>window.now=500);
      await open();
      await p.evaluate(()=>window.now=10500);
      await p.keyboard.press('Escape');
      assert(!await p.isVisible('#answer-history'));
      assert.equal(await p.evaluate(()=>challengeSelected),'JPN');
      await guess('wrong',11000);
      await p.evaluate(()=>{window.now=12000;$('challenge-skip').click()});
      await choose('FRA',12000);
      await guess('France',13000);
      await choose('JPN',13000);
      assert.equal(await star('FRA').getAttribute('fill'),'black');

      await guess('Jappan',14500);
      await p.evaluate(()=>window.now=15000);
      await p.click('#accept-country-spelling');
      await choose('CAN',15000);
      await p.click('#challenge-reveal');
      view=await open();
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
      await view.click('#answer-history button');
      await p.click('#challenge-reset');
      view=await open();
      assert(await view.isVisible('.sequence-empty'));
      await view.click('#answer-history button');
      p.once('dialog',dialog=>dialog.accept());
      await p.click('#challenge-reveal-all');
      view=await open();
      assert.equal(await view.locator('#answer-history li .revealed').count(),397);
      assert(await p.evaluate(()=>{
        const root=$('answer-history');
        root.scrollTop=root.scrollHeight;
        const close=root.querySelector('button').getBoundingClientRect();
        return root.scrollTop>0&&close.top>=root.getBoundingClientRect().top&&close.bottom<=root.getBoundingClientRect().bottom;
      }));
      assert.match(await view.locator('#answer-history dl').innerText(),/0 \/ 197/);
      await view.click('#answer-history button');
      await p.click('#challenge-reset');
      view=await open();
      assert.equal(await view.locator('#answer-history li').count(),0);
      console.log(mobile?'Mobile overlay passed':'Desktop overlay passed');
      await p.close();
    }
  }finally{await b.close()}
})();
