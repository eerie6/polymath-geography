const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const site=process.env.SITE_URL||'http://localhost:3000/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 for(const width of [1280,360]){
  const p=await browser.newPage({viewport:{width,height:800},hasTouch:width<600});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(9000);
  await p.goto(site+'systems.html');
  assert.equal(await p.locator('.syllabus ol a').count(),100);
  await p.click('.syllabus summary');
  await p.click('.syllabus a[href$=":scarcity"]');
  await p.waitForSelector('#learn-topic');
  assert.equal(await p.textContent('#node-recap'),'Learn about Scarcity');
  if(width===1280){
   const stats=await p.evaluate(()=>{
    const source=treePaths,g=createKnowledgeGraph(treeCatalog,source),api=PolymathTree;
    const button=document.createElement('button');
    document.body.append(button);
    const select=id=>{button.dataset.id=id;button.click()};
    for(const id of api.ui.ids){
      select(id);
      if(document.querySelector('#detail h2').textContent!==g.topics.get(id).name)throw Error('Wrong node '+id);
      if(document.querySelector('#detail .lesson,#tree-reading,#detail .practice,#detail img,#detail .citations'))throw Error('Early reveal '+id);
      if(!document.querySelector('#detail .gate,#detail .action'))throw Error('No entry '+id);
      if(source.lessons[id]){
        document.querySelector('#learn-topic').click();
        const content=document.querySelector('.lesson');
        if(!content.textContent.includes(source.lessons[id].definition)||!content.querySelector('.citations a'))throw Error('Missing lesson '+id);
      }
    }
    if(Object.keys(api.read().facts).length)throw Error('Preview earned progress');
    for(const id of Object.keys(source.lessons)){
      select(id);document.querySelector('#learn-topic').click();document.querySelector('#mark-reading').click();
    }
    for(const id of Object.keys(source.nodes).filter(k=>k.startsWith('link:case-'))){
      select(id);document.querySelector('#learn-topic').click();
      if(!document.querySelector('#tree-reading .citations a'))throw Error('Missing case source '+id);
      document.querySelector('#mark-reading').click();
    }
    const data=api.read();
    const copy=api.validate({...data,format:'Polymath Learning'},api.ui.ids);
    api.store(api.blank());
    button.remove();
    return [api.ui.ids.size,Object.keys(source.exercises).length,Object.keys(copy.facts).length];
   });
   assert.deepEqual(stats,[817,700,117]);
  }
  const visit=async id=>{
    await p.goto(site+'connections/tree.html#'+id);
    await p.waitForSelector('.node.sel[data-node="'+id+'"]');
    assert.equal(await p.locator('#tree-reading,.lesson').count(),0);
    assert.match(await p.textContent('#node-recap'),/^Learn about /);
  };
  await visit('link:case-bengal');
  await p.click('#detail .gate');
  await p.waitForSelector('.node.sel[data-node="systems:entitlement"]');
  await p.click('#learn-topic');
  assert.ok((await p.textContent('.lesson')).includes('household'));
  assert.equal(await p.evaluate(()=>Object.keys(PolymathTree.read().facts).length),0);
  await p.click('#mark-reading');
  await p.waitForSelector('.sel.earned');
  await p.click('#detail [data-id="link:case-bengal"]');
  await p.click('#learn-topic');
  assert.match(await p.textContent('#tree-reading'),/1943/);
  await p.click('#mark-reading');
  await p.click('#back-map');
  await p.waitForSelector('.hub.systems.earned');
  await p.reload();
  assert.equal(await p.evaluate(()=>Object.keys(PolymathTree.read().facts).length),2);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await visit('geo:FRA');
  await visit('body:heart');
  await visit('mind:cobra-effect');
  await visit('systems:comparative');
  await p.fill('#find','classroom bins');
  assert.equal(await p.locator('#items .entry').count(),0);
  assert.deepEqual(errors,[]);
  console.log(width,'Systems checks passed');
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
