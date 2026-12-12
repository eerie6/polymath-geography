const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});try{
for(const width of [1280,360]){
const p=await b.newPage({viewport:{width,height:820}});p.setDefaultTimeout(4500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(require('url').pathToFileURL(path.resolve(width===360?'Geography Study Kit/Geography Study Guide.html':'docs/index.html')).href);
await p.selectOption('#country','AFG');
const dari=p.locator('.language-guide').filter({hasText:'Dari'}).filter({has:p.locator('h4',{hasText:'Dari'})}).first();
await dari.locator('.reading-picker summary').click();
const picker=dari.locator('select');
assert.equal(await picker.inputValue(),'pbu');
const original=await dari.locator('.reading-content').innerText();
await picker.selectOption('pap');
assert.match(await dari.innerText(),/Papiamentu/);
await dari.locator('.reset-comparison').click();
assert.equal(await picker.inputValue(),'pbu');
assert.equal(await dari.locator('.reading-content').innerText(),original);
await p.selectOption('#country','ESP');
const lesson=p.locator('.reading-lesson').first();

await lesson.locator('summary').click();await lesson.locator('select').selectOption('jpn');
assert((await lesson.innerText()).includes('権'));
await lesson.locator('.practice-pair').click();
assert(await lesson.locator('.reading-content').isHidden());
await lesson.locator('.pair-test .reading-pair button').first().click();
assert(await lesson.locator('.practice-result').isVisible());
assert(await lesson.locator('.reading-content').isVisible());
console.log(width,await p.evaluate(()=>{
let n=0;
for(const [k,c] of Object.entries(readingCues)){
const g=sampleIndex().byKey.get(k);if(!g?.example.includes(c[1])||!sampleIndex().byKey.has(c[0]))throw Error('cue '+k)}
for(const r of DATA){
const el=document.createElement('div');el.innerHTML=languageLessons(r);
const gs=r.language_guides.filter(x=>x.example&&x.source);
const cards=el.querySelectorAll('.reading-lesson');
if(cards.length!==gs.length)throw Error(r.iso+' missing lesson');
cards.forEach((card,i)=>{if(card.querySelector('mark').textContent!==gs[i].example)throw Error(r.iso+' text');n++});
for(const dir of ['sample','country']){
$('language-direction').value=dir;const q=languageQuizData(r);
if(q&&(q.options.length!==4||new Set(q.options.map(o=>o.g.example)).size!==4))throw Error('quiz '+r.iso);
}}
return n}));
await p.selectOption('#mode','language');await p.selectOption('#language-direction','sample');await p.selectOption('#quiz-format','written');await p.click('#start-quiz');
for(const [iso,lang,country] of [['HRV','Bosnian','Bosnia and Herzegovina'],['JPN','Japanese','Japan']]){
await p.evaluate(iso=>{index=items.findIndex(r=>r.iso===iso);render()},iso);
await p.fill('#language-name-answer',lang);await p.fill('#language-country-answer',country);await p.click('#language-written button');
assert.match(await p.innerText('#quiz-feedback'),/Correct!/);
assert.equal(await p.locator('#quiz-feedback .reading-panel').count(),1);
}
await p.evaluate(()=>{index=items.findIndex(r=>r.iso==='ESP');render()});
await p.fill('#language-name-answer','Portuguese');await p.fill('#language-country-answer','Portugal');
await p.click('#language-written button');
assert.match(await p.innerText('#quiz-feedback'),/Portuguese/);
await p.click('#end-quiz');
await p.selectOption('#quiz-format','mcq');await p.click('#start-quiz');
await p.evaluate(()=>{index=items.findIndex(r=>r.iso==='HUN');render()});
await p.locator('[data-language-option]').filter({hasText:'Hungarian'}).click({timeout:7000});
assert.equal(await p.locator('#quiz-feedback .reading-panel').count(),1);
assert.doesNotMatch(await p.innerText('#quiz-feedback'),/Finnish/);
assert.match(await p.innerText('#quiz-feedback'),/opening Az/);
await p.click('#end-quiz');
await p.selectOption('#language-direction','country');await p.click('#start-quiz');
await p.evaluate(()=>{index=items.findIndex(r=>r.iso==='JPN');render()});
const wrong=p.locator('[data-language-option]').filter({hasNotText:'Japanese'}).first();
await wrong.click({timeout:7000});
assert.equal(await p.locator('#quiz-feedback .reading-panel').count(),2);
assert.match(await p.innerText('#quiz-feedback'),/Not quite/);
assert.deepEqual(errors,[]);await p.close()
}}finally{await b.close()}})()
