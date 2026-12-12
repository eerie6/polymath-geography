function languageSample(g){return `<span class="language-quiz-sample" dir="${g.direction==='rtl'?'rtl':'ltr'}" lang="${esc(g.lang||'')}">${esc(g.example)}</span>`}
function languageKey(g){return g.corpus_key||g.lang||g.label}
function languageName(g){
  if(g.source_variety?.startsWith(g.label+' ('))return g.source_variety;
  if(g.source_variety?.startsWith(g.label+', '))return g.label+' ('+g.source_variety.slice(g.label.length+2)+')';
  return g.source_variety&&normalizeSearch(g.source_variety)!==normalizeSearch(g.label)?`${g.label} (${g.source_variety})`:g.label}
// The contrasts below refer to the cited titles, not to exclusive language markers.
const writingSystems={Latn:'Latin',Arab:'Arabic',Cyrl:'Cyrillic',Deva:'Devanagari',Hans:'Simplified Chinese',Hant:'Traditional Chinese',Jpan:'Japanese',Hang:'Hangul',Grek:'Greek',Hebr:'Hebrew',Ethi:'Ethiopic',Beng:'Bengali',Armn:'Armenian',Taml:'Tamil',Thai:'Thai',Laoo:'Lao',Khmr:'Khmer',Tibt:'Tibetan',Mymr:'Myanmar',Sinh:'Sinhala',Thaa:'Thaana',Tfng:'Tifinagh',Geor:'Georgian'};
const readingCues={
  spa:['por_PT','ción','Read the end of Declaración, then check for de Derechos. Humanos appears in both Spanish and Portuguese.'],
  por_PT:['spa','ção','Look for the cedilla under ç and the tilde above ã together. Then check for dos Direitos.'],
  cat:['spa','ció','Declaració ends in ó. Read on for Drets Humans, with no final o in either word.'],
  fra:['ita','des droits','Find the short word des before droits and the apostrophe in l’homme.'],
  ita:['fra','DIRITTI','Look for the doubled t in DIRITTI and the short word DEI just before it.'],
  eng:['nld','of Human Rights','Read the last three words. Universal and Declaration have close relatives in many other languages.'],
  nld:['afr','VAN DE','Find VAN DE twice, before RECHTEN and again before MENS.'],
  afr:['nld','MENSEREGTE','Read the final compound as MENSE + REGTE. The opening two words also appear in the Dutch title.'],
  deu_1996:['nld','Menschenrechte','Break the last word into Menschen and Rechte. Check for der before it.'],
  dan:['nob','HEDERNE','Zoom in on the final word. The Danish ending here has a d where the Norwegian title has a t.'],
  nob:['dan','HETENE','Skip the identical first two words. Look for the t in HETENE near the end.'],
  swe:['dan','RÄTT','Find ä in the final word and ö in FÖRKLARING.'],
  est:['fin','õ','Spot the tilde above o and then the two dots above u in ülddeklaratsioon.'],
  fin:['est','MAAILM','Look for the double a in the middle word and check for JULISTUS at the end.'],
  pol:['ces','Ł','Find the stroke through L in CZŁOWIEKA. The opening CZ gives you a second clue.'],
  ces:['slk','DEKLARACE','Read the middle word all the way through. It ends in CE here.'],
  slk:['ces','DEKLARÁCIA','Look at the accented Á and the final CIA. The last two words are very similar in Czech.'],
  hun:['fin','Nyilatkozata','Find the opening Az and the Ny at the start of the last word.'],
  ron_2006:['ita','Ț','Look below the T for a comma, then check the curved mark above the last A in UNIVERSALĂ.'],
  rus:['ukr','человека','Read the final word and look back at the ending ция in декларация.'],
  ukr:['rus','І','Find І in ДЕКЛАРАЦІЯ and at the end of ЛЮДИНІ.'],
  bel:['ukr','Ў','Look for the short curved mark above У at the end of ПРАВОЎ.'],
  bul:['mkd','ПРАВАТА','Compare ПРАВАТА here with ПРАВА in the Macedonian title. Look for НА after it.'],
  mkd:['bul','Ј','Spot the J shape in ДЕКЛАРАЦИЈА. Check the last word for ПРАВА.'],
  srp_cyrl:['mkd','ОПШТА','Check the opening word and the separate О before ПРАВИМА. Both titles contain Ј.'],
  hrv:['bos_latn','OPĆA','Look for Ć in the first word and Č in the last. Both marks appear in the Bosnian title too.'],
  bos_latn:['hrv','OPĆA','Find the acute accent on Ć and the wedge above Č. This title also appears under Croatian.'],
  kaz:['kir','ҚҰҚ','Look for the repeated Қ around Ұ, then the descending stroke on Ң.'],
  kir:['kaz','Укуктарынын','Look at the two к letters in the second word and compare their shape with Kazakh Қ.'],
  arb:['pes_1','ال','Reading from the right, find the repeated ال at the start of several words.'],
  pes_1:['arb','جهانی','Find جهانی after the opening word. حقوق appears in several languages that use Arabic script.'],
  pes_2:['pbu','جهانی','Read from the right and find جهانی in second position. The Persian title uses the same wording.'],
  pbu:['pes_2','ړ','Look for the small ring below the letter in نړيواله and the separate د near the beginning.'],
  urd:['arb','کا','Find the short word کا between حقوق and عالمی. The shared word حقوق alone is weak evidence.'],
  hin:['nep','की','The small word की stands on its own after अधिकारों. The opening मानव is shared with Nepali.'],
  nep:['hin','को','Look at the end of अधिकारको. The को is attached to the word here.'],
  ind:['mly_latn','Hak-Hak','Find the repeated word joined by a hyphen and the word tentang. Asasi Manusia appears in both titles.'],
  mly_latn:['ind','SEJAGAT','Read the last word and check that HAK appears once.'],
  jpn:['cmn_hans','権','This short title contains no kana. Compare the character after 人 with 权 and 權 in the Chinese titles.'],
  cmn_hans:['cmn_hant','权','Look at the right half of the fourth character. The simplified form has just 又 on that side.'],
  cmn_hant:['cmn_hans','權','The fourth character has many strokes on the right. Compare it with simplified 权 and Japanese 権.'],
  kor:['jpn','권','Look for the circle in 인 and the square arrangement of strokes inside each syllable block.'],
  tur:['azj_latn','hakları','Compare the dot above the capital İ at the start with the dotless ı at the end of hakları.'],
  vie:['ind','Tuyên','Check the roof above ê, then look for vowels carrying two marks later in the line.'],
  tgl:['ind','NG MGA','Find the two short words NG MGA together and another NG before TAO.'],
  swh:['zul','HAKI ZA','Look for the short words WA, YA and ZA between longer words. YA repeats several times.']
};
let sampleLibrary;
function sampleIndex(){
  if(sampleLibrary)return sampleLibrary;
  const all=DATA.flatMap(r=>r.language_guides||[]).filter(g=>g.example&&g.source);
  const unique=[...new Map(all.map(g=>[languageKey(g),g])).values()].map(g=>all.find(x=>languageKey(x)===languageKey(g)&&!x.caveat)||g);
  return sampleLibrary={all,unique,byKey:new Map(unique.map(g=>[languageKey(g),g]))};
}
function matchingSamples(g){return sampleIndex().all.filter(x=>x.example===g.example)}
function comparisonFor(g){
  const {byKey,unique}=sampleIndex();
  const pair=byKey.get(readingCues[languageKey(g)]?.[0]);
  if(pair)return pair;
  const words=new Set(g.example.toLowerCase().split(/\s+/));
  const score=x=>(x.script===g.script?100:0)+x.example.toLowerCase().split(/\s+/).filter(w=>words.has(w)).length;
  let best,high=-1;
  for(const x of unique){
    if(x.example===g.example)continue;
    const rank=score(x);
    if(rank>high){best=x;high=rank}
  }
  return best;
}
function sampleFocus(g,other){
  const cue=readingCues[languageKey(g)];
  if(cue&&g.example.includes(cue[1]))return cue[1];
  const words=g.example.match(/[\p{L}\p{M}]+/gu)||[];
  const distinct=words.filter(w=>!other || !other.example.toLowerCase().includes(w.toLowerCase()));
  return distinct.find(w=>w.length>=3)||distinct[0]||words[0]||g.example;
}
function readingPanel(g,other){
  const focus=sampleFocus(g,other),i=g.example.indexOf(focus);
  const line=esc(g.example.slice(0,i))+'<u>'+esc(focus)+'</u>'+esc(g.example.slice(i+focus.length));
  return `<div class="reading-panel"><strong>${esc(languageName(g))}</strong>
    <small>${esc(g.script==='Arab'?'Arabic script':g.script==='Latn'?'Latin script':writingSystems[g.script]||g.script)} · ${g.direction==='rtl'?'right to left':'left to right'}</small>
    <div class="language-example" lang="${esc(g.lang||'')}" dir="${g.direction==='rtl'?'rtl':'ltr'}"><mark>${line}</mark></div>
    <a href="${esc(g.source)}" target="_blank" rel="noopener">Sample source</a></div>`;
}
function contrastNotes(g,other){
  const cue=readingCues[languageKey(g)];
  const labels=[...new Set(matchingSamples(g).map(x=>x.label))];
  const tie=['pes_1','pes_2'].includes(languageKey(g))?'<div class="shared-title">Dari and Iranian Persian use identical wording here. This title alone cannot distinguish the two varieties.</div>':labels.length>1?`<div class="shared-title">The same title appears under ${esc(labels.join(' and '))}. You need more text to tell them apart.</div>`:'';
  const note=g.example===other.example&&cue?.[0]!==languageKey(other)?"Both samples use exactly the same text. Look for a longer passage before deciding.":cue&&cue[0]===languageKey(other)?esc(cue[2]):`Find <bdi>${esc(sampleFocus(g,other))}</bdi> in the first title and <bdi>${esc(sampleFocus(other,g))}</bdi> in the second. ${g.script===other.script?'Both use the same script. Compare the spelling of whole words.':'Compare how the strokes are grouped into letters or blocks.'}`;
  return `<div class="reading-pair">${readingPanel(g,other)}${readingPanel(other,g)}</div>
    <div class="reading-note">${note}${wordEvidence(g,other)}</div>${tie}`;
}
function readingLesson(g,other=comparisonFor(g),quiz=false){
  return `<div class="reading-lesson"><div class="reading-content">${contrastNotes(g,other)}${quiz?'':practicePair(g,other)}</div>
    ${quiz?'':`<div class="pair-test" hidden></div><details class="reading-picker"><summary>Compare with another language</summary><label>Second sample
    <select>${sampleIndex().unique.filter(x=>languageKey(x)!==languageKey(g)).sort((a,b)=>a.label.localeCompare(b.label)).map(x=>`<option value="${esc(languageKey(x))}" ${languageKey(x)===languageKey(other)?'selected':''}>${esc(languageName(x))}</option>`).join('')}</select></label><button type="button" class="reset-comparison" aria-label="Reset comparison for ${esc(g.label)}">Reset</button></details>`}
    </div>`;
}

function wordEvidence(g,other){
  if(readingCues[languageKey(g)])return '';
  const word=sampleFocus(g,other);
  const titles=new Set(sampleIndex().all.map(x=>x.example.toLowerCase()));
  const count=[...titles].filter(t=>t.includes(word.toLowerCase())).length;
  if(count>3||!count)return '';
  return ` <bdi>${esc(word)}</bdi> appears in ${count} of the ${titles.size} distinct titles here. Use it as a memory cue for this set.`;
}
function practicePair(g,other){
  if(g.example===other.example||languageName(g)===languageName(other))return '';
  return `<button type="button" class="practice-pair">Test yourself</button>`;
}
document.addEventListener('click',event=>{
  if(event.target.matches('.reset-comparison')){
    const select=event.target.closest('.reading-picker').querySelector('select');
    select.value=select.querySelector('option[selected]').value;
    select.dispatchEvent(new Event('change',{bubbles:true}));
    return;
  }
  if(!event.target.matches('.practice-pair'))return;
  const card=event.target.closest('.language-guide');
  const test=card.querySelector('.pair-test');
  const pair=[sampleIndex().all[Number(card.dataset.sampleIndex)],sampleIndex().byKey.get(card.querySelector('select').value)];
  if(Math.random()<0.5)pair.reverse();
  const answer=Math.random()<0.5?0:1;
  const target=pair[answer];
  const content=card.querySelector('.reading-content');
  const picker=card.querySelector('.reading-picker');
  content.hidden=picker.hidden=event.target.hidden=true;
  test.hidden=false;
  test.innerHTML=`<strong>Which sample is ${esc(languageName(target))}?</strong>
    <div class="reading-pair">${pair.map(x=>`<button type="button" lang="${esc(x.lang||'')}" dir="${x.direction==='rtl'?'rtl':'ltr'}">${esc(x.example)}</button>`).join('')}</div>
    <button type="button" class="pair-cancel">Back to comparison</button>`;
  const buttons=test.querySelectorAll('button');
  function finish(message){
    test.hidden=true;
    test.replaceChildren();
    content.hidden=picker.hidden=event.target.hidden=false;
    content.querySelector('.practice-result')?.remove();
    if(message)content.insertAdjacentHTML('afterbegin',`<p class="practice-result" role="status">${esc(message)}</p>`);
    event.target.focus({preventScroll:true});
    content.scrollIntoView({block:'nearest'});
  }
  buttons[0].focus({preventScroll:true});
  test.scrollIntoView({block:'nearest'});
  buttons.forEach((button,i)=>button.onclick=()=>finish(i===2?'':(i===answer?'Correct! ':'Try again. ')+languageName(target)+' was the '+(answer?'second':'first')+' sample in the test.'));
});

function languageLessons(r){
  const root=document.createElement('div');
  root.innerHTML=r.language_guide_html||'';
  const intro=root.querySelector('.language-intro');
  if(intro)intro.innerHTML='<strong>How to identify languages</strong>Start with the script. Compare the underlined parts of the two titles, then look for a second clue in the surrounding words. These are translations of the Universal Declaration of Human Rights title. A short match alone can be misleading.';
  root.querySelectorAll('.language-guide').forEach((card,i)=>{
    const g=r.language_guides[i];
    if(!g?.example||!g.source)return;
    card.querySelectorAll('.language-example,.language-meaning,.language-source').forEach(n=>n.remove());
    const more=document.createElement('details');
    more.innerHTML='<summary>Writing clues and common mix-ups</summary>';
    for(const n of [...card.children])if(!n.matches('h4,.native-name,.language-caveat'))more.append(n);
    card.dataset.sampleIndex=sampleIndex().all.indexOf(g);
    card.insertAdjacentHTML('beforeend',readingLesson(g));
    card.append(more);
  });
  return root.innerHTML;
}
document.addEventListener('change',event=>{
  if(!event.target.matches('.reading-picker select'))return;
  const card=event.target.closest('.language-guide');
  const g=sampleIndex().all[Number(card.dataset.sampleIndex)];
  const other=sampleIndex().byKey.get(event.target.value);
  card.querySelector('.reading-content').innerHTML=contrastNotes(g,other)+practicePair(g,other);
});

function languageQuizData(r){
  const guides=(r.language_guides||[]).filter(g=>g.example&&g.source);
  if(!guides.length)return null;
  const g=guides[Math.floor(Math.random()*guides.length)];
  const reverse=quizDirection('language-direction')==='sample';
  const accepted=reverse?matchingSamples(g):r.language_guides;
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
function singleLanguageFeedback(g){
  const clue=languageKey(g)==='hun' ? 'Find the opening Az and the Ny at the start of the last word.' : g.clue;
  return `<div class="reading-lesson">${readingPanel(g)}
    <div class="reading-note">${esc(clue||'')}${wordEvidence(g)}</div></div>`;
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
const feedback=(lead,guide=g,comparison)=>{$('quiz-feedback').innerHTML=`<p>${esc(lead)}</p>${comparison?readingLesson(guide,comparison,true):singleLanguageFeedback(guide)}${guide.caveat?`<p class="language-quiz-note">${esc(guide.caveat)}</p>`:''}<p class="language-quiz-note">${esc(guide.meaning||'')}</p>`};
startQuizCountdown();
for(const button of $('card').querySelectorAll('[data-language-option]'))button.onclick=()=>{const correct=options[Number(button.dataset.languageOption)].correct;scoreQuizAnswer(correct);for(const option of $('card').querySelectorAll('[data-language-option]')){option.disabled=true;if(options[Number(option.dataset.languageOption)].correct)option.classList.add('quiz-correct')}if(!correct)button.classList.add('quiz-wrong');feedback(correct?'Correct!':'Not quite. Compare the answer with your pick.',g,correct?undefined:options[Number(button.dataset.languageOption)].g)};
const matches=(value,guide)=>[guide.label,guide.source_variety,guide.native_name,languageName(guide)].filter(Boolean).some(name=>normalizeLanguageAnswer(name)===normalizeLanguageAnswer(value));
if(written)$('language-written').onsubmit=e=>{e.preventDefault();const name=$('language-name-answer').value.trim(),country=reverse?$('language-country-answer').value.trim():'';if(!name||(reverse&&!country)){$('quiz-feedback').textContent='Fill in the requested answer fields first.';return}const guides=(r.language_guides||[]).filter(x=>x.example&&x.source),matching=(reverse?matchingSamples(g):guides).find(x=>matches(name,x));if(!matching){scoreQuizAnswer(false);const picked=sampleIndex().unique.find(x=>matches(name,x));feedback(picked?'Compare the answer with the language you entered.':'That language name was not matched. Check the sample and spelling below.',g,picked);return}if(!reverse){scoreQuizAnswer(true);feedback('Correct!',matching);return}const row=DATA.find(x=>[x.name,...(challengeAliases[x.iso]||[])].some(n=>normalizeLanguageAnswer(n)===normalizeLanguageAnswer(country)));const paired=row?.language_guides?.find(x=>x.example===g.example&&matches(name,x));if(paired){scoreQuizAnswer(true);feedback(`Correct! ${row.name} lists this language.`,paired);return}scoreQuizAnswer(false);feedback('The language matches. This country–language pairing is not recorded in the guide, so it cannot be automatically confirmed. Languages may also be spoken elsewhere.');};
}
function normalizeLanguageAnswer(value){return String(value).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
