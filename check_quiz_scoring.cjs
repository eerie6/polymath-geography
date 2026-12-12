const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});for(const mobile of [false,true]){const p=await b.newPage({viewport:{width:mobile?390:1280,height:900},isMobile:mobile,hasTouch:mobile});const errors=[];p.on('pageerror',e=>errors.push(e.message));const now=new Date();
await p.clock.install({time:now});
await p.clock.pauseAt(new Date(+now+10000));
await p.route('http://localhost/',route=>route.fulfill({path:'docs/index.html'}));
await p.goto('http://localhost/');const question=async(iso,mode,format='mcq',direction='sample')=>{await p.evaluate(({iso,mode,format,direction})=>{const fresh=$('mode').value!==mode||$('quiz-format').value!==format||
  (mode==='language'&&$('language-direction').value!==direction)||!quizRunning;
$('mode').value=mode;
if(fresh)chooseRegion('World');
index=items.findIndex(r=>r.iso===iso);$('quiz-format').value=format;$('language-direction').value=direction;revealed=false;render();
if(fresh)$('start-quiz').click()},{iso,mode,format,direction});if(format==='mcq')await p.clock.runFor(4000)};const assertScore=async(s,n)=>{const actual=await p.evaluate(()=>[quizStreak,$('quiz-points').textContent]);if(actual[0]!==s||actual[1]!==String(n))throw Error('Score '+JSON.stringify(actual)+' expected '+s+','+n)};
await p.evaluate(()=>{
  const milestones=[[4,25],[5,28],[9,28],[10,30],[14,30],[15,33],[19,33],[20,35],[30,40],[99,73],[100,75],[105,75]];
  for(const [streak,expected] of milestones){
    quizStreak=streak-1;quizPointTenths=0n;quizAttemptScored=false;answerStart=null;
    scoreQuizAnswer(true);
    if(quizStreak!==streak||quizPointTenths!==BigInt(expected)*10n)throw Error('Streak bonus at '+streak);
  }
  quizStreak=9;quizPointTenths=0n;quizAttemptScored=false;answerStart=performance.now();
  scoreQuizAnswer(true);
  if(quizPointTenths!==600n)throw Error('Timer and streak bonuses should multiply');
  quizAttemptScored=false;scoreQuizAnswer(false);
  if(quizStreak!==0||quizPointTenths!==600n)throw Error('Wrong answer should only reset the streak');
  quizPointTenths=0n;
});
for(const [ms,percent,phase] of [[999,200,'green'],[1000,100,'yellow'],[5999,100,'yellow'],[6000,90,'red'],[7000,80,'red'],[8000,70,'red'],[9000,60,'red'],[10000,50,'red'],[12000,50,'red']]){
  await p.evaluate(()=>chooseRegion('World'));
  await question('JPN','flag');
  await p.evaluate(()=>{quizStreak=3;quizPointTenths=0n;render()});
  await p.clock.runFor(3000+ms);
  const timer=p.locator('#answer-timer');
  if(!await timer.isVisible() || await timer.getAttribute('data-phase')!==phase || await p.locator('#answer-rate').innerText()!==percent+'%')throw Error('Timer at '+ms);
  await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption===items[index].name).click());
  await assertScore(4,Math.round(25*percent/100));
  const frozen=await timer.innerText();
  await p.clock.runFor(1000);
  if(await timer.innerText()!==frozen)throw Error('Timer continued');
  await question('DEU','flag');
  await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption!==items[index].name).click());
  await assertScore(0,Math.round(25*percent/100));
}
await p.evaluate(()=>{quizPointTenths=0n;updateQuizScore()});
for(const [i,iso] of ['JPN','FRA','CAN','BRA','IND'].entries()){await question(iso,'flag');await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption===items[index].name).click());await assertScore(i+1,i===4?128:25*(i+1))}await question('DEU','flag');await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption!==items[index].name).click());await assertScore(0,128);
await question('ITA','flag','written');await p.locator('#quiz-written button').click();await assertScore(0,0);await p.locator('#quiz-response').fill('Italy');await p.locator('#quiz-written button').click();await p.locator('#quiz-written button').click();await assertScore(1,25);await p.locator('#quiz-format').selectOption('mcq');
await assertScore(0,0);
await p.locator('#start-quiz').click();
await p.clock.runFor(4000);
await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption===items[index].name).click());await assertScore(1,25);
await question('JPN','language','written','sample');await p.locator('#language-name-answer').fill('Japanese');await p.locator('#language-country-answer').fill('Japan');await p.locator('#language-written button').click();await p.locator('#language-written button').click();await assertScore(1,25);
await question('FRA','language','written','country');await p.locator('#language-name-answer').fill('French');await p.locator('#language-written button').click();await assertScore(1,25);
await question('JPN','language');await p.locator('[data-language-option]').filter({hasText:'Japanese'}).click();await assertScore(1,25);await question('BRA','language','written','country');await p.locator('#language-name-answer').fill('zzzzz');await p.locator('#language-written button').click();await assertScore(0,0);
await question('JPN','known','written');await p.locator('#quiz-response').fill('test');await p.locator('#quiz-written button').click();await p.locator('#quiz-self-correct').click();await assertScore(1,25);await question('FRA','neighbors','written');await p.locator('#quiz-response').fill('test');await p.locator('#quiz-written button').click();await p.locator('#quiz-self-review').click();await assertScore(0,0);
await question('CAN','map');await p.locator('#reveal').click();await p.locator('#quiz-format').selectOption('written');await p.locator('#start-quiz').click();
await p.locator('#end-quiz').click();
if(!await p.locator('#start-quiz').isVisible())throw Error('Expected start screen');await assertScore(0,0);await question('JPN','flag');
await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption===items[index].name).click());
for(const [i,iso] of ['CAN','USA','BRA'].entries()){
  await question(iso,'flag');
  await p.evaluate(()=>[...document.querySelectorAll('[data-quiz-option]')].find(e=>e.dataset.quizOption!==items[index].name).click());
  if(await p.locator('#quiz-strikes .spent').count()!==i+1)throw Error('Wrong strike count');
  await assertScore(0,25);
  if(await p.locator('#quiz-loss').isVisible()!==(i===2))throw Error('Game-over timing');
}
if(await p.locator('#quiz-final-points').textContent()!=='25')throw Error('Final points lost');
await p.locator('#restart-quiz').click();
await p.locator('#start-quiz').click();
if(await p.locator('#quiz-strikes .spent').count())throw Error('Lives not restored');
await assertScore(0,0);
if(errors.length)throw Error(errors.join());if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow');console.log(mobile?'Mobile scoring passed':'Desktop scoring passed');await p.close()}await b.close()})().catch(e=>{console.error(e);process.exit(1)});
