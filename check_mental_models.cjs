const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    for(const width of [1280,360]){
      const page=await browser.newPage({viewport:{width,height:910}});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.setDefaultTimeout(4000);
      await page.goto(new URL('philosophy-and-reasoning.html',process.env.SITE_URL||'http://localhost:3000/').href);
      const name=()=>page.textContent('#name');
      assert.equal(await name(),'Cobra Effect');
      const count=await page.locator('#models option').count();
      assert.ok(count>=100);
      const links=await page.evaluate(()=>{
        const select=document.querySelector('#models');
        return [...select.options].map(option=>{
          select.value=option.value;
          select.dispatchEvent(new Event('change'));
          if(document.querySelector('#name').textContent!==option.textContent ||
             document.documentElement.scrollWidth>innerWidth ||
             ['question','example','definition'].some(id=>!document.getElementById(id).textContent))
            throw Error(option.textContent);
          return location.hash;
        });
      });
      assert.equal(new Set(links).size,count);
      await page.click('#next');
      assert.equal(await name(),'Cobra Effect');
      await page.click('#previous');
      assert.equal(await name(),'Chunking');
      await page.click('#random');
      assert.notEqual(await name(),'Chunking');
      await page.fill('#search','classroom bins');
      assert.equal(await name(),'Cobra Effect');
      await page.selectOption('#category',{label:'Systems & change'});
      assert.ok(await page.isVisible('#empty'));
      await page.fill('#search','');
      assert.equal(await name(),'Feedback Loops');
      await page.click('#clear');
      await page.fill('#search',"goodhart's");
      assert.equal(await name(),'Goodhart’s Law');
      assert.ok(await page.isDisabled('#next'));
      await page.reload();
      assert.equal(await name(),'Goodhart’s Law');
      await page.click('#theme');
      assert.equal(await page.getAttribute('html','data-theme'),'light');
      assert.deepEqual(errors,[]);
      console.log(width,count,'models passed');
      await page.close();
    }
  }finally{await browser.close()}
})();
