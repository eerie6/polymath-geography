function languageSample(g){return `<span class="language-quiz-sample" dir="${g.direction==='rtl'?'rtl':'ltr'}" lang="${esc(g.lang||'')}">${esc(g.example)}</span>`}
function languageKey(g){return g.corpus_key||g.lang||g.label}
function languageName(g){return g.source_variety&&normalizeSearch(g.source_variety)!==normalizeSearch(g.label)?`${g.label} (${g.source_variety})`:g.label}
function languageQuizData(r){
  const guides=(r.language_guides||[]).filter(g=>g.example&&g.source);
  if(!guides.length)return null;
  const g=guides[Math.floor(Math.random()*guides.length)];
  const reverse=quizDirection('language-direction')==='sample';
  const accepted=reverse?[g]:r.language_guides;
  const keys=new Set(accepted.map(languageKey));
  const names=new Set(accepted.map(x=>normalizeLanguageAnswer(languageName(x))));
  const samples=new Set(accepted.map(x=>x.example));
  const pool=[];
  for(const row of DATA){
    for(const other of row.language_guides||[]){
      if(!other.example||!other.source||keys.has(languageKey(other)))continue;
      pool.push({g:other,r:row,correct:false});
    }
  }
  const ranked=rankQuizRows(pool,o=>
    (o.g.script===g.script?12:0)+geographyScore(r,o.r)+Math.random()*5);
  const options=[{g,r,correct:true}];
  for(const option of ranked){
    const name=normalizeLanguageAnswer(languageName(option.g));
    if(names.has(name)||samples.has(option.g.example)||keys.has(languageKey(option.g)))continue;
    names.add(name);
    samples.add(option.g.example);
    keys.add(languageKey(option.g));
    options.push(option);
    if(options.length===4)break;
  }
  return {g,reverse,options:shuffleQuiz(options)};
}
function renderLanguageQuiz(r){const q=languageQuizData(r);$('country-label').hidden=quizDirection('language-direction')==='sample';if(!q){$('card').innerHTML='<div class="quiz"><p>No sourced written sample is available for this country yet.</p><button id="reveal">Reveal full page</button></div>';$('reveal').onclick=()=>{closeQuizAttempt();revealed=true;render()};return}const {g,reverse,options}=q;const written=$('quiz-format').value==='written';const question=reverse?`<p>What language is this?${written?' Name one country whose guide lists it.':''}</p>
${languageSample(g)}
<button type="button" id="country-hint" aria-controls="example-country">Show example country</button>
<p id="example-country" hidden>Example country: <strong>${esc(r.name)}</strong></p>
<p class="language-quiz-note">A language may be used in several countries.</p>`:`<h2>${esc(r.name)}</h2><p>${written?'Name one language listed for this country.':'Which written sample and language name belong to a language listed for this country?'}</p>`;
const controls=written?`<form id="language-written"><label for="language-name-answer">Language name</label><input id="language-name-answer" autocomplete="off">${reverse?'<label for="language-country-answer">Country</label><input id="language-country-answer" autocomplete="off">':''}<button type="submit">Check answer</button></form>`:`<fieldset class="quiz-options"><legend>${reverse?'Choose the language':'Choose the sample and language name'}</legend>${options.map((o,i)=>`<button type="button" class="quiz-option" data-language-option="${i}">${String.fromCharCode(65+i)}. ${reverse?esc(languageName(o.g)):`${languageSample(o.g)}<span>${esc(languageName(o.g))}</span>`}</button>`).join('')}</fieldset>`;
$('card').innerHTML=`<div class="quiz">${question}${controls}<div id="quiz-feedback" role="status"></div><button class="primary" id="reveal">Reveal full page</button></div>`;$('reveal').onclick=()=>{closeQuizAttempt();revealed=true;render()};
if(reverse)$('country-hint').onclick=()=>{
  $('example-country').hidden=false;
  $('country-hint').hidden=true;
};
const feedback=(lead,guide=g)=>{$('quiz-feedback').innerHTML=`<p>${esc(lead)}</p>${languageSample(guide)}<p><strong>${esc(languageName(guide))}</strong></p>${guide.caveat?`<p class="language-quiz-note">${esc(guide.caveat)}</p>`:''}<p class="language-quiz-note">${esc(guide.meaning||'')} <a href="${esc(guide.source)}" target="_blank" rel="noopener">Sample source</a></p>`};
startQuizCountdown();
for(const button of $('card').querySelectorAll('[data-language-option]'))button.onclick=()=>{const correct=options[Number(button.dataset.languageOption)].correct;scoreQuizAnswer(correct);for(const option of $('card').querySelectorAll('[data-language-option]')){option.disabled=true;if(options[Number(option.dataset.languageOption)].correct)option.classList.add('quiz-correct')}if(!correct)button.classList.add('quiz-wrong');feedback(correct?'Correct!':'Not quite. Here is the matching language.')};
const matches=(value,guide)=>[guide.label,guide.source_variety,guide.native_name,languageName(guide)].filter(Boolean).some(name=>normalizeLanguageAnswer(name)===normalizeLanguageAnswer(value));
if(written)$('language-written').onsubmit=e=>{e.preventDefault();const name=$('language-name-answer').value.trim(),country=reverse?$('language-country-answer').value.trim():'';if(!name||(reverse&&!country)){$('quiz-feedback').textContent='Fill in the requested answer fields first.';return}const guides=(r.language_guides||[]).filter(x=>x.example&&x.source),matching=reverse?(matches(name,g)?g:null):guides.find(x=>matches(name,x));if(!matching){scoreQuizAnswer(false);feedback('That language name was not matched. Compare it with the sourced answer below; alternate names may differ.');return}if(!reverse){scoreQuizAnswer(true);feedback('Correct!',matching);return}const row=DATA.find(x=>[x.name,...(challengeAliases[x.iso]||[])].some(n=>normalizeLanguageAnswer(n)===normalizeLanguageAnswer(country)));if(row&&(row.language_guides||[]).some(x=>languageKey(x)===languageKey(g))){scoreQuizAnswer(true);feedback(`Correct! ${row.name} lists this language.`);return}scoreQuizAnswer(false);feedback('The language matches. This country–language pairing is not recorded in the guide, so it cannot be automatically confirmed. Languages may also be spoken elsewhere.');};
}
function normalizeLanguageAnswer(value){return String(value).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
