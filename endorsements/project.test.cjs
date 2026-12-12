const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const root=process.env.SITE_URL;
  for(const width of [1280,360]){
   const p=await b.newPage({viewport:{width,height:850},permissions:['clipboard-read','clipboard-write']});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(4500);
   for(const topic of ['index','anatomy']){
    await p.goto(root+topic+'.html');
    await p.evaluate(()=>document.fonts.ready);
    if(process.env.SHOTS)await p.locator('header').first().screenshot({path:'.tools/project'+width+'.png'});
    const links=p.locator('header .project-links a');
    assert.equal(await links.count(),7);
    assert(await p.evaluate(()=>document.querySelector('header .project-links').getBoundingClientRect().top>=document.querySelector('header a[download]').getBoundingClientRect().bottom));
    await links.first().click();
    await p.waitForURL('**/project/about.html');
   }
   for(const slug of ['about','methodology','validation','sources','privacy','cite']){
    await p.click('nav a[href="'+slug+'.html"]');
    await p.waitForURL('**/project/'+slug+'.html');
    await p.evaluate(()=>document.fonts.ready);
    assert.equal(await p.innerText('h1'),await p.innerText('[aria-current]'));
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.fonts.check('17px Literata')));
    if(slug==='about')await p.click('#theme');
    assert.equal(await p.locator('html').getAttribute('data-theme'),'light');
    if(slug==='validation'&&process.env.SHOTS)await p.screenshot({path:'.tools/validation'+width+'.png'});
    if(await p.locator('a[download]').count()){
     const download=p.waitForEvent('download');await p.click('a[download]');
     assert.equal(await (await download).failure(),null);
    }
    const urls=await p.locator('a').evaluateAll(links=>links.map(l=>l.href).filter(url=>url.startsWith(location.origin+'/')));
    for(const url of new Set(urls))assert((await p.request.head(url)).ok(),url);
   }
   await p.click('#copy');
   assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),await p.innerText('blockquote'));
   assert.deepEqual(errors,[]);console.log(width,'project pages passed');await p.close();
  }
 }finally{await b.close()}
})();
