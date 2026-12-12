const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage();
    page.setDefaultTimeout(7000);
    await page.goto(process.env.SITE_URL||'http://localhost:3000/');
    await page.context().setOffline(true);
    await page.click('#challenge > summary');
    await page.check('#show-last-flag');

    const solve=iso=>page.evaluate(iso=>{
      selectChallenge({target:document.querySelector('[data-challenge-country="'+iso+'"]')});
      $('challenge-answer').value=challengeNames[iso];
      $('challenge-form').requestSubmit();
    },iso);
    await solve('SAU');
    await page.click('#challenge-sequence');
    const first=await page.locator('#answer-history li img').elementHandle();
    await page.click('#answer-history button');
    for(const iso of 'TZA ESP SSD LBY RUS NZL ITA TUN LVA CMR GUY VAT NPL GRD'.split(' '))await solve(iso);
    await page.click('#challenge-sequence');
    assert(await first.evaluate(img=>img.isConnected));
    assert.equal(await page.evaluate(async()=>{
      const flags=[...document.querySelectorAll('.sequence-list img')];
      await Promise.all(flags.map(img=>img.decode()));
      return flags.length;
    }),15);
    assert.equal(await page.innerText('#last-flag figcaption'),'Grenada');
    await page.locator('#last-flag img').evaluate(img=>img.decode());
    await page.evaluate(()=>selectChallenge({target:document.querySelector('[data-challenge-country="JPN"]')}));
    await page.click('#answer-history button');
    await page.click('#challenge-reveal');
    assert.equal(await page.innerText('#last-flag figcaption'),'Japan');
    await page.locator('#last-flag img').evaluate(img=>img.decode());
    await page.click('#challenge-sequence');
    assert.equal(await page.locator('.sequence-list img').count(),16);
    assert.equal(await page.evaluate(()=>challengeSolved.get('JPN')),'revealed');
    assert.equal(await page.evaluate(async()=>{
      for(const row of DATA){
        const img=new Image();
        img.src=row.flag;
        await img.decode();
      }
      return DATA.length;
    }),197);
    console.log('Offline Grenada replay and all 197 flags passed');
  }finally{await browser.close()}
})();
