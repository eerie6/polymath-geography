const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    for(const file of ['docs/index.html','Geography Study Kit/Geography Study Guide.html']){
      const page=await browser.newPage({viewport:{width:390,height:850}});
      await page.route('http://localhost/',route=>route.fulfill({contentType:'text/html',body:fs.readFileSync(file)}));
      await page.goto('http://localhost/');
      await page.selectOption('#mode','cities');
      for(const direction of ['capital','country']){
        await page.selectOption('#city-direction',direction);
        const count=await page.evaluate(()=>{
          let total=0;
          for(const row of DATA)for(const city of capitalNames(row)){
            const r={...row,city};
            const options=cityOptions(r);
            if(new Set(options).size!==4||options.filter(x=>checkCityAnswer(r,x)).length!==1||
               !options.includes(askForCountry()?r.name:city)||!checkCityAnswer(r,askForCountry()?r.name:city))throw Error(row.iso);
            total++;
          }
          return total;
        });
        assert.equal(count,200);
        await page.selectOption('#quiz-format','mcq');
        await page.click('#start-quiz');
        assert(!await page.isVisible('#country-label'));
        assert(!await page.isVisible('.quiz-options'));
        await page.waitForSelector('.quiz-options',{timeout:6000});
        await page.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(b=>checkCityAnswer(items[index],b.dataset.quizOption)).click());
        assert.equal(await page.innerText('#quiz-streak'),'1');
        await page.selectOption('#quiz-format','written');
        await page.click('#start-quiz');
        await page.evaluate(()=>{index=items.findIndex(r=>r.iso==='ZAF');render()});
        await page.fill('#quiz-response',direction==='capital'?'Cape Town':'South Africa');
        await page.click('#quiz-written button');
        assert.equal(await page.innerText('#quiz-feedback'),'Correct!');
        assert.equal(await page.innerText('#quiz-points'),'1');
        await page.click('#reveal');
        assert.equal(await page.locator('#card .capital-star').count(),3);
        console.log(file,direction,count,'passed');
      }
      await page.close();
    }
  }finally{await browser.close()}
})();
