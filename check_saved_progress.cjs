const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
(async()=>{
 for(const offline of [false,true]){
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'geography-test-'));
  const errors=[];
  let context,p;
  async function open(){
   context=await chromium.launchPersistentContext(profile,{executablePath:process.env.CHROMIUM_PATH,viewport:{width:offline?390:1280,height:850}});
   p=context.pages()[0];
   p.setDefaultTimeout(7000);
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   p.on('dialog',d=>d.accept());
   await p.goto((process.env.SITE_URL||'http://localhost:3000/')+(offline?'downloads/Geography%20Study%20Guide.html':''));
   if(offline)await context.setOffline(true);
  }
  const answer=async text=>{await p.fill('#challenge-answer',text);await p.press('#challenge-answer','Enter')};
  const save=async id=>{
   await p.click('#'+id+'-save');
   assert.match(await p.textContent('#'+id+'-save + small'),/Saved/);
  };
  try{
   await open();
   await p.click('#challenge>summary');
   assert.ok(await p.isHidden('#challenge-hide-capitals'));
   await p.check('#challenge-capitals');
   await p.evaluate(()=>selectTarget('FRA:0'));
   await answer('Paris');
   await p.evaluate(()=>selectTarget('BRA:0'));
   await p.check('#challenge-hide-capitals');
   assert.equal(await p.locator('[data-capital-id]').count(),0);
   assert.equal(await p.evaluate(()=>challengeSelected),'BRA');
   await save('challenge');
   await answer('wrong');
   await p.click('#water-challenge>summary');
   await p.selectOption('#water-kind','ocean');
   await save('water-challenge');
   await p.click('#water-reveal');
   const waterScore=await p.textContent('#water-score');
   assert.match(waterScore,/1 revealed/);
   await p.click('#country-challenge>summary');
   await p.selectOption('#place-country','FRA');
   await p.click('#place-start');
   await p.click('#place-reveal');
   const cityScore=await p.textContent('#place-status');
   await save('country-challenge');
   await p.click('#place-all');
   await p.selectOption('#mode','flag');
   await p.click('#start-quiz');
   await context.close();
   await open();
   await p.click('#challenge>summary');
   assert.ok(await p.isChecked('#challenge-hide-capitals'));
   assert.equal(await p.evaluate(()=>challengeSelected),'BRA');
   await answer('Brazil');
   assert.deepEqual(await p.evaluate(()=>saveHistory().entries.map(e=>[e.iso,e.tries])),[['FRA:0',1],['BRA',2]]);
   await p.uncheck('#challenge-hide-capitals');
   assert.ok(await p.locator('[data-capital-id]').count()>0);
   assert.equal(await p.evaluate(()=>challengeSolved.get('FRA:0')),'correct');
   await p.click('#water-challenge>summary');
   assert.equal(await p.inputValue('#water-kind'),'ocean');
   assert.equal(await p.textContent('#water-score'),waterScore);
   await p.click('#country-challenge>summary');
   assert.equal(await p.inputValue('#place-country'),'FRA');
   assert.match(await p.textContent('#place-start'),/Resume/);
   await p.click('#place-start');
   await p.click('#place-undo');
   assert.equal(await p.textContent('#place-status'),cityScore);
   if(offline)await context.setOffline(false);
   await p.reload();
   assert.equal(await p.evaluate(()=>challengeSolved.get('BRA')),'correct');
   await p.click('#challenge>summary');
   await p.click('#challenge-reset');
   await p.reload();
   assert.equal(await p.evaluate(()=>challengeSolved.size),0);
   assert.equal(await p.textContent('#water-score'),waterScore);
   assert.deepEqual(errors,[]);
   console.log(offline?'Offline mobile passed':'Web passed');
  }finally{
   await context?.close();
   fs.rmSync(profile,{recursive:true,force:true});
  }
 }
})();
