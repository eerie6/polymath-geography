const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const p=await b.newPage();p.setDefaultTimeout(4000);
  let invalidated=false;
  await p.route('**/*',r=>{
   const path=new URL(r.request().url()).pathname;
   if(path==='/')return r.fulfill({path:'endorsements/admin.html'});
   if(path==='/admin.js')return r.fulfill({path:'endorsements/admin.js'});
   if(path==='/config')return r.fulfill({json:{url:'https://admin.test',key:'fake'}});
   if(path.includes('/auth/'))return r.fulfill({json:{user:{factors:[{factor_type:'totp',status:'verified',id:'test'}]},access_token:'fake',id:'test'}});
   if(path.includes('/rpc/')){
    const {op,p}=r.request().postDataJSON();
    if(op==='invalidate'){invalidated=true;return r.fulfill({json:{}})}
    return r.fulfill({json:{days:[{day:p.to,verified:3,academic:1}],total:3,prior:0,domains:1,records:[{id:'fake',feedback:'<img src=x onerror=alert(1)>'}]}});
   }
   return r.abort();
  });
  await p.goto('https://admin.test/');
  for(const [key,value] of Object.entries({email:'test@example.org',password:'test',otp:'123456'}))await p.fill('[name='+key+']',value);
  await p.click('#login button');await p.waitForSelector('#stats');
  assert.equal(await p.locator('#series tr').count(),30);
  assert.equal(await p.locator('#records img').count(),0);
  await p.selectOption('#period','Week');
  assert(await p.locator('#series tr').count()<=6);
  const download=p.waitForEvent('download');await p.click('#csv');
  const csv=require('node:fs').readFileSync(await (await download).path(),'utf8');
  assert(csv.includes(',3,1,2,3')&&!csv.includes('fake'));
  p.once('dialog',d=>d.accept());await p.click('#records button');
  await p.waitForFunction(()=>document.querySelector('#status').textContent==='');
  assert(invalidated);console.log('Mock review UI passed');
 }finally{await b.close()}
})();
