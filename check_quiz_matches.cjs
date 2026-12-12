const {chromium}=require('playwright');
const fs=require('node:fs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage();
    await page.route('http://localhost/',route=>route.fulfill({contentType:'text/html',body:fs.readFileSync('docs/index.html')}));
    await page.goto('http://localhost/');
    console.log(await page.evaluate(()=>{
      let checked=0;
      for(const r of DATA){
        for(const mode of ['flag','map','neighbors','known']){
          const choices=quizOptions(r,mode);
          if(new Set(choices).size!==4||!choices.includes(quizAnswer(r,mode)))throw Error(r.iso+mode);
          if(mode==='map'||mode==='flag'){
            const wrong=DATA.filter(x=>x!==r&&choices.includes(x.name));
            if(isIslandCountry(r)){
              if(wrong.filter(isIslandCountry).length<2)throw Error('Island '+r.iso);
            }else if(!wrong.some(x=>quizMatches[r.iso].shape.includes(x.iso)))throw Error('Shape '+r.iso);
            if(mode==='flag'&&!wrong.some(x=>quizMatches[r.iso].flag.includes(x.iso)))throw Error('Flag '+r.iso);
          }
          checked++;
        }
        for(const direction of ['country','sample']){
          $('language-direction').value=direction;
          const q=languageQuizData(r);
          if(!q)continue;
          if(q.options.filter(x=>x.correct).length!==1||new Set(q.options.map(x=>languageName(x.g))).size!==4||
             new Set(q.options.map(x=>x.g.example)).size!==4)throw Error('Language '+r.iso);
          checked++;
        }
      }
      return {checked,countries:DATA.length,islands:DATA.filter(isIslandCountry).length};
    }));
  }finally{await browser.close()}
})();
