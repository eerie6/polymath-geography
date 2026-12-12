const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 for(const width of [1280,360]){
  const p=await b.newPage({viewport:{width,height:820},isMobile:width===360,hasTouch:width===360,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  await p.goto(process.env.SITE_URL||pathToFileURL(path.resolve('docs/index.html')).href);
  await p.selectOption('#polymath-topic','anatomy');await p.waitForSelector('#model');
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.locator('#structure option').count(),336);
  assert.equal(await p.locator('[data-scope=Full]').getAttribute('aria-pressed'),'true');
  assert.deepEqual(await p.locator('[data-layer][aria-pressed=true]').allTextContents(),['Organs','Skeleton','Muscles']);
  assert(await p.locator('#shortcuts img').evaluate(img=>img.src.startsWith('data:image/gif')&&img.naturalWidth===168));
  const checkReturn=async()=>{
   const snapshot=()=>p.evaluate(()=>{
    view.draw();
    return [view.canvas.toDataURL(),document.querySelector('#structure').value,
     ...Array.from(document.querySelectorAll('#card [aria-pressed=true]'),b=>b.textContent)];
   });
   const before=await snapshot();
   await p.click('#free-explore');await p.click('[data-fit]');
   await p.click('[data-layer=Surface]');await p.click('[data-label]');
   await p.click('#free-explore');
   assert((await snapshot()).every((v,i)=>v===before[i]),'Free Explore changed the saved profile');
  };
  await p.click('[data-view=side]');await p.click('[data-view=plus]');await p.click('[data-view=pan]');
  await p.locator('#model').dragTo(p.locator('#model'),{sourcePosition:{x:90,y:110},targetPosition:{x:117,y:138}});
  await checkReturn();
  await p.click('[data-view=reset]');
  await p.click('#subparts button:nth-of-type(2)');await checkReturn();
  const heartColor=()=>p.evaluate(()=>{
   const {canvas,hit}=view;
   const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
   let delta=0;
   hit.forEach((id,i)=>{if(id===current.idx)delta+=pixels[i*4]-pixels[i*4+1]});
   return Math.sign(delta);
  });
  await p.click('[data-scope=Isolated]');
  assert.equal(await heartColor(),1,'Isolated heart should be red');
  await p.click('[data-scope=Regional]');
  assert.equal(await heartColor(),-1,'Regional heart should be teal');
  await p.click('[data-layer=Surface]');
  for(const angle of ['front','side','back']){
   await p.click('[data-view='+angle+']');
   await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>resolve())));
   assert(await p.evaluate(()=>current.name==='Heart'&&view.hit.includes(current.idx)&&view.hit.some(i=>all[i]?.name==='Skin')&&view.hit.every(i=>i<0||i===current.idx||all[i].name==='Skin')));
  }
  assert.deepEqual(await p.locator('.layer-box button').allTextContents(),['Organs','Skeleton','Muscles','Surface']);
  assert(await p.locator('.footlinks img').evaluate(img=>img.naturalWidth===168));
  await p.click('[data-layer=Organs]');
  assert(await p.evaluate(()=>view.hit.includes(current.idx)&&view.hit.every(i=>i<0||all[i].system!=='Integumentary')));
  await p.click('[data-layer=Muscles]');
  await p.click('[data-layer=Surface]');
  await p.click('[data-view=front]');
  await p.click('[data-layer=Surface]');
  assert(await p.evaluate(()=>view.hit.includes(current.idx)&&view.hit.some(i=>all[i]?.system==='Muscular')));
  await p.click('#mark');await p.reload();await p.waitForSelector('#model');assert.match(await p.innerText('#mark'),/Studied/);
  await p.click('#subparts button:nth-of-type(2)');assert.match(await p.innerText('#subparts'),/vena/);
  await p.click('[data-view=back]');await p.waitForFunction(()=>document.querySelector('#direction').textContent==='Posterior');
  await p.click('[data-view=reset]');
  await p.click('[data-s=Skeletal]');assert.equal(await p.locator('#structure option').count(),206);
  await p.fill('#search','femur');assert.equal(await p.locator('#structure option').count(),2);
  await p.click('[data-s=Muscular]');assert.equal(await p.locator('#structure option').count(),70);
  await p.fill('#search','Pectoralis major');
  await p.click('[data-layer=Muscles]');
  assert(await p.evaluate(()=>current.name==='Pectoralis major'&&!view.hit.includes(current.idx)&&view.hit.some(i=>i>=0)));
  await p.click('[data-layer=Muscles]');
  assert(await p.evaluate(()=>view.hit.includes(current.idx)));
  await p.click('#free-explore');
  assert.equal(await p.locator('#structure').evaluate(e=>e.selectedIndex),-1);
  await p.click('[data-layer=Muscles]');
  assert(await p.evaluate(()=>!view.hit.includes(current.idx)));
  await p.click('[data-fit]');
  await p.locator('#model').click();
  assert.equal(await p.innerText('#card h2'),'Free Explore');
  await p.click('#free-explore');
  assert.equal(await p.innerText('#card h2'),'Pectoralis major');
  await p.fill('#search','');
  await p.selectOption('#mode','action');await p.selectOption('#format','typed');await p.click('#begin');
  for(let i=0;i<5;i++){
   const answer=await p.evaluate(()=>session.deck[session.n-1].name);
   await p.fill('#answer',answer);await p.click('#entry button');await p.click('#advance')
  }
  assert.match(await p.innerText('#streak-bonus'),/10%/);assert.equal(await p.innerText('#quiz-points'),'128');
  for(let i=0;i<3;i++){await p.fill('#answer','incorrect');await p.click('#entry button');if(i<2)await p.click('#advance')}
  await p.waitForSelector('#again');assert.match(await p.innerText('#card'),/Game over/);
  await p.click('#study');
  assert(await p.evaluate(()=>document.querySelector('.topic-bar').nextElementSibling.id==='shortcuts'&&document.querySelector('#shortcuts img').naturalWidth>0));
  assert.equal(await p.locator('#mode option[value=blank]').count(),0);
  await p.click('#shortcuts summary');
  for(const system of ['Full body','Muscular','Cardiovascular','Nervous']){
   await p.click('[data-quick="'+system+'"]');
   assert(await p.evaluate(s=>session.blank&&session.deck.length>0&&session.deck.every(t=>belongs(t,s)),system));
   await p.click('#leave');
  }
  await p.click('[data-quick=Skeletal]');await p.click('#sequence');
  let t=await p.innerText('#elapsed');await p.waitForTimeout(300);assert.equal(await p.innerText('#elapsed'),t);await p.click('#close');
  await p.fill('#answer',await p.evaluate(()=>session.deck[0].name));await p.click('#entry button');await p.click('#skip');
  await p.click('#reveal');await p.click('#skip');assert.match(await p.innerText('#card'),/2 \/ 206 identified/);
  await p.click('#leave');await p.click('[data-s="Full body"]');
  await p.selectOption('#mode','mixed');await p.click('#begin');await p.locator('#choices button').first().click();await p.waitForSelector('#feedback strong');
  await p.click('#end-quiz');await p.click('#study');
  for(const k of ['label','shape','role','function','system','neighbor','action','nerve','attachment']){
   await p.selectOption('#mode',k);await p.click('#begin');
   assert.equal(await p.locator('#choices button').count(),4,k);
   await p.click('#show');assert.match(await p.innerText('#feedback'),/Revealed/);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),k+' overflows');
   await p.click('#show');
  }
  await p.selectOption('#mode','find');await p.click('#begin');
  const xy=await p.evaluate(()=>{const c=view.canvas,k=view.hit.indexOf(session.deck[0].idx);return {x:(k%c.width+.5)*c.clientWidth/c.width,y:(Math.floor(k/c.width)+.5)*c.clientHeight/c.height}});
  await p.locator('#model').click({position:xy});await p.waitForSelector('#feedback strong');
  await p.selectOption('#mode','study');
  await p.selectOption('#reference','female');
  assert.equal(await p.locator('#structure option').count(),97);
  assert.equal(await p.innerText('#scene'),'Adult female reference');
  assert(await p.evaluate(()=>current.name==='Heart'&&view.hit.includes(current.idx)&&view.hit.some(i=>all[i]?.system==='Skeletal')));
  assert(await p.evaluate(()=>rows.every(r=>r.role&&r.tip&&r.tri.length&&paint(140,180,[r],frame([r]),{},()=>0xffffff).hit.includes(r.idx))));
  await p.click('[data-layer=Surface]');
  await p.click('[data-layer=Muscles]');
  assert(await p.evaluate(()=>view.hit.some(i=>all[i]?.name==='Quadriceps')&&view.hit.every(i=>i<0||all[i].system==='Muscular')));
  await p.click('[data-layer=Surface]');
  await p.click('[data-layer=Bones]');
  assert(await p.evaluate(()=>view.hit.some(i=>i>=0)&&view.hit.every(i=>i<0||all[i].system==='Skeletal')));
  await p.click('[data-layer=Surface]');
  await p.click('[data-layer=Organs]');
  assert(await p.evaluate(()=>view.hit.includes(current.idx)&&view.hit.some(i=>all[i]?.name==='Liver')&&!view.hit.some(i=>all[i]?.name==='Skin')));
  await p.fill('#search','uterus');
  await p.click('[data-scope="Full"]');
  assert(await p.evaluate(()=>current.name==='Uterus'&&view.hit.includes(current.idx)));
  await p.selectOption('#mode','label');await p.click('#begin');
  assert.equal(await p.locator('#choices button').count(),4);
  await p.selectOption('#mode','study');
  assert.equal(await p.locator('#reference option').count(),3);
  assert(await p.evaluate(()=>rows.filter(t=>['Gluteal muscles','Quadriceps'].includes(t.name)).every(t=>Math.max(-t.bounds[0],t.bounds[3])<.18)));
  await p.selectOption('#reference','male');
  assert.equal(await p.locator('#structure option').count(),333);
  await p.selectOption('#reference','library');
  assert.equal(await p.locator('#structure option').count(),336);
  assert.deepEqual(errors,[]);console.log(width,'passed');await p.close();
 }
 }finally{await b.close()}
})()
