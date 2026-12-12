const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    for(const offline of [false,true]){
      const p=await browser.newPage({viewport:{width:offline?375:1280,height:850}});
      p.setDefaultTimeout(5000);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      const now=Date.now();
      await p.clock.install({time:new Date(now)});
      await p.clock.pauseAt(new Date(now+5000));
      await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(offline?'downloads/Geography%20Study%20Guide.html':''));
      await p.selectOption('#mode','gauntlet');
      for(const format of ['mcq','written']){
        await p.selectOption('#quiz-format',format);
        assert(await p.isVisible('#start-quiz'));
        await p.locator('#start-quiz').evaluate(b=>b.click());
        const rounds=await p.evaluate(()=>gauntletRounds);
        for(let i=0;i+7<=rounds.length;i+=7)assert.equal(new Set(rounds.slice(i,i+7).map(r=>r.mode)).size,7);
        for(const type of ['cities','language'])assert.equal(new Set(rounds.slice(0,14).filter(r=>r.mode===type).map(r=>r.direction)).size,2);
        for(let i=0;i<14;i++){
          const {mode,direction}=rounds[i];
          assert.match(await p.textContent('#progress'),/Gauntlet/);
          if(['map','flag','cities'].includes(mode)||direction==='sample')assert(!await p.isVisible('#country-label'));
          if(format==='mcq'){
            assert(!await p.isVisible('.quiz-options'));
            await p.clock.runFor(3500);
            assert(await p.isVisible('.quiz-options'));
            assert.equal(await p.locator('.quiz-option').count(),4);
            await p.evaluate(mode=>{
              const buttons=[...document.querySelectorAll('.quiz-option')];
              const correct=buttons.find(b=>b.dataset.quizOption===quizAnswer(items[index],mode)||mode==='cities'&&checkCityAnswer(items[index],b.dataset.quizOption||''));
              (correct||buttons[0]).click();
            },mode);
            assert(await p.textContent('#quiz-feedback'));
            const streak=await p.textContent('#quiz-streak');
            await p.locator('#next').evaluate(b=>b.click());
            assert.equal(await p.textContent('#quiz-streak'),streak);
          }else{
            assert(await p.isVisible(mode==='language'?'#language-written':'#quiz-written'));
            await p.locator('#next').evaluate(b=>b.click());
          }
        }
        await p.locator('#end-quiz').evaluate(b=>b.click());
        assert.equal(await p.textContent('#quiz-points'),'0');
      }
      const click=selector=>p.locator(selector).evaluate(b=>b.click());
      await click('#gauntlet-pair');
      assert.equal(await p.locator('#gauntlet-picker input:checked').count(),2);
      await click('#start-quiz');
      const pair=await p.evaluate(()=>gauntletRounds.map(r=>r.mode));
      assert.deepEqual([...new Set(pair)].sort(),['flag','map']);
      assert(pair.every((mode,i)=>!i||mode!==pair[i-1]));
      await click('#end-quiz');
      await click('#gauntlet-picker input[value=map]');
      assert(!await p.isVisible('#map-difficulty-label'));
      await click('#gauntlet-picker input[value=flag]');
      assert(await p.isDisabled('#start-quiz'));
      await click('#gauntlet-picker input[value=cities]');
      await click('#start-quiz');
      assert(await p.evaluate(()=>gauntletRounds.every(r=>r.mode==='cities')));
      await click('#end-quiz');
      await click('#gauntlet-all');
      assert.equal(await p.locator('#gauntlet-picker input:checked').count(),7);
      await click('#gauntlet-pair');
      for(const type of ['flag','map','water'])await click('#gauntlet-picker input[value='+type+']');
      await click('#start-quiz');
      assert(await p.evaluate(()=>items.length===173&&gauntletRounds.every(r=>r.mode==='water')));
      await p.fill('#quiz-response',await p.evaluate(()=>items[index].name));
      await click('#quiz-written button');
      assert.equal(await p.textContent('#quiz-feedback'),'Correct!');
      await p.selectOption('#mode','water');
      await p.selectOption('#quiz-format','mcq');
      await click('#start-quiz');
      assert(await p.isVisible('#water-quiz-map'));
      assert(!await p.isVisible('.quiz-options'));
      await p.clock.runFor(3100);
      await p.evaluate(()=>[...document.querySelectorAll('.quiz-option')].find(b=>b.dataset.quizOption===items[index].name).click());
      assert.equal(await p.textContent('#quiz-feedback'),'Correct!');
      assert.equal(await p.textContent('#quiz-streak'),'1');
      await click('#next');
      await click('#reveal');
      assert.equal(await p.textContent('#card h2'),await p.evaluate(()=>items[index].name));
      for(const ct of await p.evaluate(()=>continents)){
        await click('[data-continent="'+ct+'"]');
        await click('#start-quiz');
        assert(await p.isVisible('#water-quiz-map'));
        assert(await p.evaluate(()=>items.every(r=>new Set(waterOptions(r)).size===4)));
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      console.log(offline?'Offline mobile passed':'Desktop passed');
      await p.close();
    }
  }finally{await browser.close()}
})();
