const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 for(const mobile of [false,true]){
  const p=await b.newPage({viewport:{width:mobile?390:1280,height:880},hasTouch:mobile});
  p.setDefaultTimeout(4000);
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  await p.goto('http://localhost:3000/'+(mobile?'downloads/Geography%20Study%20Guide.html':''));
  await p.click('#challenge > summary');
  await p.check('#challenge-capitals');
  await p.uncheck('#challenge-auto-center');
  const star=id=>p.locator('[data-capital-id="'+id+'"]');
  const answer=async value=>{await p.fill('#challenge-answer',value);await p.press('#challenge-answer','Enter')};
  const current=()=>p.evaluate(()=>challengeSelected);
  await p.evaluate(()=>{challengeZoom=4;sizeChallengeMap();selectTarget('RUS')});
  await answer('Russia');
  await p.evaluate(()=>selectTarget('FRA'));
  assert.equal(await star('RUS:0').locator('path').getAttribute('fill'),'black');
  await star('RUS:0').evaluate(el=>el.scrollIntoView({block:'center',inline:'center'}));
  if(mobile){
    const point=await p.evaluate(()=>{
      const el=document.querySelector('[data-challenge-country="RUS"] path');
      for(let y=0;y<innerHeight;y+=4)for(let x=0;x<innerWidth;x+=4)if(document.elementFromPoint(x,y)===el)return [x,y];
    });
    assert(point);
    await p.touchscreen.tap(...point);
    await p.touchscreen.tap(...point);
  }else await star('RUS:0').click();
  assert.equal(await current(),'RUS:0');
  assert.equal(await star('RUS:0').locator('path').getAttribute('fill'),'white');
  await answer('Wrong');assert.equal(await current(),'RUS:0');
  await answer('Moscow');
  assert.equal(await star('RUS:0').locator('path').getAttribute('fill'),'#a66be0');
  assert.match(await p.textContent('#challenge-score'),/Capitals · 1 \/ 200/);
  await p.click('#challenge-sequence');
  const popup=p.locator('#answer-history');
  assert.match(await popup.locator('li').last().innerText(),/Moscow\s+.*2nd try/s);
  assert.equal(await popup.locator('li').last().locator('svg path').getAttribute('fill'),'#a66be0');
  await popup.locator('button').click();
  await p.evaluate(()=>selectTarget('ZAF:1'));
  await answer('Pretoria');assert.equal(await current(),'ZAF:1');
  await answer('Bloemfontein');
  assert.equal(await star('ZAF:1').locator('path').getAttribute('fill'),'#36ad61');
  await p.uncheck('#challenge-capitals');
  await p.check('#challenge-capitals');
  assert.equal(await star('RUS:0').locator('path').getAttribute('stroke'),'white');
  await p.click('#challenge-reset');
  assert.equal(await p.evaluate(()=>challengeSolved.size),0);
  if(mobile){
    const lie=p.locator('[data-marker-country="LIE"]');
    await lie.evaluate(el=>el.scrollIntoView({block:'center',inline:'center'}));
    const {x,y,width,height}=await lie.boundingBox();
    const tap=()=>p.touchscreen.tap(x+width/2,y+height/2);
    await tap();
    await p.waitForFunction(()=>challengeSelected==='LIE');
    await tap();await tap();
    assert.equal(await current(),'LIE:0');
    await p.click('#challenge-switch-target');
    assert.equal(await current(),'LIE');
  }
  if(!mobile){
    for(const auto of [false,true]){
      await p.setChecked('#challenge-auto-center',auto);
      await p.evaluate(()=>{challengeZoom=1;sizeChallengeMap()});
      await p.evaluate(()=>selectTarget('BRA'));
      await p.locator('#challenge-scroll').evaluate(el=>el.scrollIntoView({block:'center'}));
      const point=await p.evaluate(()=>{
        const path=document.querySelector('[data-challenge-country="BRA"] path');
        const box=$('challenge-scroll').getBoundingClientRect();
        for(let y=box.top+5;y<box.bottom-5;y+=5)for(let x=box.left+5;x<box.right-5;x+=5)
          if(document.elementFromPoint(x,y)===path)return [x,y];
      });
      assert(point);
      await p.mouse.dblclick(...point);
      assert.equal(await current(),'BRA:0');
      await p.waitForTimeout(360);
      assert.equal(await current(),'BRA:0');
      await p.locator('[data-capital-id="BRA:0"]').dblclick();
      assert.equal(await current(),'BRA');
    }
  }
  await p.uncheck('#challenge-auto-center');
  await p.evaluate(()=>{challengeZoom=6;sizeChallengeMap();selectTarget('ZAF')});
  await star('ZAF:1').evaluate(el=>el.scrollIntoView({block:'center',inline:'center'}));
  const location=await p.evaluate(()=>{
    const path=document.querySelector('[data-challenge-country="ZAF"] path');
    // Interior of the Northern Cape, away from borders and stars.
    const {x,y}=new DOMPoint(202*1000/360,115*1000/360).matrixTransform(path.getScreenCTM());
    if(document.elementFromPoint(x,y)===path)return [x,y];
  });
  assert(location);
  for(const expected of ['ZAF:0','ZAF:1','ZAF:2','ZAF']){
    if(mobile){await p.touchscreen.tap(...location);await p.touchscreen.tap(...location)}
    else await p.mouse.dblclick(...location);
    assert.equal(await current(),expected);
  }
  assert.deepEqual(errors,[]);
  await p.close();console.log(mobile?'Touch passed':'Desktop passed');
 }
 }finally{await b.close()}
})();
