function readProgress(key){
  try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function progressSaver(panel,anchor,key,snapshot){
  const button=document.createElement('button');
  button.type='button';
  button.id=panel.id+'-save';
  button.title='Automatically saved in this browser. Click to save now.';
  button.textContent='Save progress';
  anchor.after(button);
  const status=document.createElement('small');
  status.setAttribute('role','status');
  button.after(status);
  let touched=false,queued=false;
  function save(manual=false){
    try{
      const state=snapshot();
      if(!state)return;
      localStorage.setItem(key,JSON.stringify(state));
      if(manual||status.dataset.error){
        status.textContent='Saved on this device';
        delete status.dataset.error;
      }
    }catch{
      status.dataset.error='1';
      status.textContent='Could not save. Check browser storage.';
    }
  }
  button.onclick=()=>save(true);
  function changed(){
    touched=true;
    if(queued)return;
    queued=true;
    queueMicrotask(()=>{queued=false;save()});
  }
  for(const event of ['click','change','submit']){
    panel.addEventListener(event,e=>{if(e.target!==button)changed()});
  }
  panel.addEventListener('keydown',e=>{
    if((e.key==='Enter'||e.key===' ')&&e.target.closest('svg'))changed();
  });
  panel.addEventListener('pointerup',e=>{if(e.target.matches('canvas'))changed()});
  panel.addEventListener('toggle',()=>{if(touched||panel.open)changed()});
  document.addEventListener('visibilitychange',()=>{if(touched&&document.hidden)save()});
  window.addEventListener('pagehide',()=>{if(touched)save()});
  return changed;
}
const MARINE_LABELS=/*MARINE_LABELS*/{};
const challengeCapitalCoords={"AFG":[[34.52813,69.17233]],"AGO":[[-8.83682,13.23432]],"ALB":[[41.32744,19.81866]],"AND":[[42.50779,1.52109]],"ARE":[[24.45118,54.39696]],"ARG":[[-34.61315,-58.37723]],"ARM":[[40.17765,44.5126]],"ATG":[[17.12096,-61.84329]],"AUS":[[-35.28346,149.12807]],"AUT":[[48.20849,16.37208]],"AZE":[[40.37767,49.89201]],"BDI":[[-3.42708,29.92463]],"BEL":[[50.85045,4.34878]],"BEN":[[6.49646,2.60359]],"BFA":[[12.36566,-1.53388]],"BGD":[[23.7104,90.40744]],"BGR":[[42.69751,23.32415]],"BHR":[[26.22787,50.58565]],"BHS":[[25.05823,-77.34306]],"BIH":[[43.84864,18.35644]],"BLR":[[53.90019,27.56653]],"BLZ":[[17.25376,-88.76401]],"BOL":[[-19.03332,-65.26274]],"BRA":[[-15.77972,-47.92972]],"BRB":[[13.10732,-59.62021]],"BRN":[[4.89035,114.94006]],"BTN":[[27.46609,89.64191]],"BWA":[[-24.65451,25.90859]],"CAF":[[4.36122,18.55496]],"CAN":[[45.41117,-75.69812]],"CHE":[[46.94809,7.44744]],"CHL":[[-33.45694,-70.64827]],"CHN":[[39.9075,116.39723]],"CIV":[[6.82055,-5.27674]],"CMR":[[3.86667,11.51667]],"COD":[[-4.32758,15.31357]],"COG":[[-4.26613,15.28318]],"COL":[[4.60971,-74.08175]],"COM":[[-11.70216,43.25506]],"CPV":[[14.93152,-23.51254]],"CRI":[[9.93388,-84.08489]],"CUB":[[23.13302,-82.38304]],"CYP":[[35.17284,33.35397]],"CZE":[[50.08804,14.42076]],"DEU":[[52.52437,13.41053]],"DJI":[[11.58901,43.14503]],"DMA":[[15.30174,-61.38808]],"DNK":[[55.67594,12.56553]],"DOM":[[18.47186,-69.89232]],"DZA":[[36.73225,3.08746]],"ECU":[[-0.22985,-78.52495]],"EGY":[[30.06263,31.24967]],"ERI":[[15.33805,38.93184]],"ESP":[[40.4165,-3.70256]],"EST":[[59.43696,24.75353]],"ETH":[[9.02497,38.74689]],"FIN":[[60.16952,24.93545]],"FJI":[[-18.1416,178.4419]],"FRA":[[48.85341,2.3488]],"FSM":[[6.92477,158.16109]],"GAB":[[0.39241,9.45356]],"GBR":[[51.50853,-0.12574]],"GEO":[[41.69143,44.83412]],"GHA":[[5.55602,-0.1969]],"GIN":[[9.53795,-13.67729]],"GMB":[[13.45274,-16.57803]],"GNB":[[11.86357,-15.59767]],"GNQ":[[1.5925,10.82361]],"GRC":[[37.98376,23.72784]],"GRD":[[12.05288,-61.75226]],"GTM":[[14.64072,-90.51327]],"GUY":[[6.80448,-58.15527]],"HND":[[14.0818,-87.20681]],"HRV":[[45.81444,15.97798]],"HTI":[[18.54349,-72.33881]],"HUN":[[47.49835,19.04045]],"IDN":[[-6.21462,106.84513]],"IND":[[28.62137,77.2148]],"IRL":[[53.33306,-6.24889]],"IRN":[[35.69439,51.42151]],"IRQ":[[33.34058,44.40088]],"ISL":[[64.13548,-21.89541]],"ISR":[[31.76904,35.21633]],"ITA":[[41.89193,12.51133]],"JAM":[[17.99702,-76.79358]],"JOR":[[31.95522,35.94503]],"JPN":[[35.6895,139.69171]],"KAZ":[[51.1801,71.44598]],"KEN":[[-1.28333,36.81667]],"KGZ":[[42.87,74.59]],"KHM":[[11.56245,104.91601]],"KIR":[[1.357611,173.050444]],"KNA":[[17.2955,-62.72499]],"KOR":[[37.566,126.9784]],"KOS":[[42.67272,21.16688]],"KWT":[[29.367,47.97429]],"LAO":[[17.96667,102.6]],"LBN":[[33.89332,35.50157]],"LBR":[[6.30054,-10.7969]],"LBY":[[32.88743,13.18733]],"LCA":[[13.9957,-61.00614]],"LIE":[[47.14151,9.52154]],"LKA":[[6.88297,79.90708]],"LSO":[[-29.31667,27.48333]],"LTU":[[54.68916,25.2798]],"LUX":[[49.60982,6.13268]],"LVA":[[56.946,24.10589]],"MAR":[[34.01325,-6.83255]],"MCO":[[43.73718,7.42145]],"MDA":[[47.00902,28.85938]],"MDG":[[-18.91368,47.53613]],"MDV":[[4.17521,73.50916]],"MEX":[[19.42847,-99.12766]],"MHL":[[7.08971,171.38027]],"MKD":[[41.99646,21.43141]],"MLI":[[12.60915,-7.97522]],"MLT":[[35.89968,14.5148]],"MMR":[[19.745,96.12972]],"MNE":[[42.44124,19.26309]],"MNG":[[47.90771,106.88324]],"MOZ":[[-25.96553,32.58322]],"MRT":[[18.08581,-15.9785]],"MUS":[[-20.16194,57.49889]],"MWI":[[-13.96692,33.78725]],"MYS":[[3.1412,101.68653]],"NAM":[[-22.55941,17.08323]],"NER":[[13.51366,2.1098]],"NGA":[[9.05785,7.49508]],"NIC":[[12.13282,-86.2504]],"NLD":[[52.37403,4.88969]],"NOR":[[59.91273,10.74609]],"NPL":[[27.70169,85.3206]],"NRU":[[-0.54722,166.91667]],"NZL":[[-41.28664,174.77557]],"OMN":[[23.58413,58.40778]],"PAK":[[33.72148,73.04329]],"PAN":[[8.9936,-79.51973]],"PER":[[-12.04318,-77.02824]],"PHL":[[14.6042,120.9822]],"PLW":[[7.50077,134.6238]],"PNG":[[-9.47723,147.15089]],"POL":[[52.22977,21.01178]],"PRK":[[39.03385,125.75432]],"PRT":[[38.72509,-9.1498]],"PRY":[[-25.28646,-57.647]],"PSE":[[31.78336,35.23388]],"QAT":[[25.28545,51.53096]],"ROU":[[44.43225,26.10626]],"RUS":[[55.75204,37.61781]],"RWA":[[-1.94995,30.05885]],"SAU":[[24.68773,46.72185]],"SDN":[[15.55177,32.53241]],"SEN":[[14.6937,-17.44406]],"SGP":[[1.28967,103.85007]],"SLB":[[-9.43333,159.95]],"SLE":[[8.48714,-13.2356]],"SLV":[[13.68935,-89.18718]],"SMR":[[43.93667,12.44639]],"SOM":[[2.03711,45.34375]],"SRB":[[44.80401,20.46513]],"SSD":[[4.85165,31.58247]],"STP":[[0.33756,6.7299]],"SUR":[[5.86638,-55.16682]],"SVK":[[48.14816,17.10674]],"SVN":[[46.05108,14.50513]],"SWE":[[59.32938,18.06871]],"SWZ":[[-26.31667,31.13333],[-26.44639,31.20167]],"SYC":[[-4.62001,55.45501]],"SYR":[[33.5102,36.29128]],"TCD":[[12.10672,15.0444]],"TGO":[[6.12874,1.22154]],"THA":[[13.75398,100.50144]],"TJK":[[38.53575,68.77905]],"TKM":[[37.95,58.38333]],"TLS":[[-8.55861,125.57361]],"TON":[[-21.13683,-175.20114]],"TTO":[[10.66668,-61.51889]],"TUN":[[36.81897,10.16579]],"TUR":[[39.91987,32.85427]],"TUV":[[-8.52425,179.19417]],"TWN":[[25.05306,121.52639]],"TZA":[[-6.17221,35.73947]],"UGA":[[0.31628,32.58219]],"UKR":[[50.45466,30.5238]],"URY":[[-34.90328,-56.18816]],"USA":[[38.89511,-77.03637]],"UZB":[[41.26465,69.21627]],"VAT":[[41.90268,12.45414]],"VCT":[[13.15778,-61.225]],"VEN":[[10.48801,-66.87919]],"VNM":[[21.0245,105.84117]],"VUT":[[-17.73648,168.31366]],"WSM":[[-13.83333,-171.76666]],"YEM":[[15.35452,44.20646]],"ZAF":[[-25.74486,28.18783],[-29.12107,26.214],[-33.92584,18.42322]],"ZMB":[[-15.40669,28.28713]],"ZWE":[[-17.82772,31.05337]]};
const capitalViews={"World": [-180, -70, 180, 85], "Africa": [-26, -36, 64, 39], "Asia": [25, -12, 180, 82], "Europe": [-26, 33, 70, 82], "North America": [-170, 5, -45, 84], "South America": [-84, -57, -32, 14], "Oceania": [110, -50, 245, 30]};
const starPath='M0-10 2.6-3.6 9.51-3.09 4.2 1.36 5.88 8.09 0 4.42 -5.88 8.09 -4.2 1.36 -9.51-3.09 -2.6-3.6Z';
const includeCapitals=()=>$('challenge-capitals').checked;
const capitalsActive=()=>includeCapitals()&&!$('challenge-hide-capitals').checked;
const isCapital=id=>!!id?.includes(':');
const countryOf=id=>id?.split(':')[0];
const capitalIndex=id=>Number(id.split(':')[1]);
const targetName=id=>isCapital(id)?capitalNames({iso:countryOf(id)})[capitalIndex(id)]:challengeNames[id];
function capitalColor(iso){
  const regions={RUS:'Europe',TUR:'Asia',KAZ:'Asia',GEO:'Asia',AZE:'Asia',EGY:'Africa',IDN:'Asia'};
  return challengePalette[regions[iso]||challengePrimary[iso]];
}
function capitalTargets(iso,region=$('challenge-region').value){
  const [west,south,east,north]=capitalViews[region],scale=1000/(east-west);
  return challengeCapitalCoords[iso].flatMap(([lat,lon],i)=>{
    const lng=east>180&&lon<0?lon+360:lon;
    if(lng<west||lng>east||lat<south||lat>north)return [];
    return [{id:iso+':'+i,x:(lng-west)*scale,y:(north-lat)*scale}];
  });
}
function challengeIds(withCapitals=capitalsActive()){
  return challengeFeatures().flatMap(({iso})=>withCapitals?[iso,...capitalTargets(iso).map(t=>t.id)]:[iso]);
}
function mapStar(state,iso){
  const correct=state==='correct',selected=state==='selected';
  return `<path d="${starPath}" fill="${correct?capitalColor(iso):selected?'white':'black'}" stroke="${correct?'white':selected?'#202427':'none'}" stroke-width="1.25" stroke-linejoin="round"/>`;
}
function sequenceCapital(id){
  const iso=countryOf(id);
  const names=capitalMarkers[iso].flatMap(([name],i)=>{
    const key=iso+':'+i;
    if(isCapital(id)?id!==key:includeCapitals()&&!challengeSolved.has(key))return [];
    return [esc(name)];
  });
  if(!names.length)return '';
  return `<span class="sequence-capital">${names.join(' · ')} <svg width="16" height="16" viewBox="-12 -12 24 24" aria-hidden="true" style="vertical-align:middle">${mapStar('correct',iso)}</svg></span>`;
}
function drawCapitalLayer(svg){
  svg.querySelector('.challenge-capitals')?.remove();
  if(!capitalsActive())return;
  const m=CHALLENGE_MAPS[$('challenge-region').value];
  const zoom=svg.getBoundingClientRect().width/m.width;
  if(!zoom)return;
  const layers={initial:[],correct:[],selected:[]};
  for(const {iso} of challengeFeatures()){
    for(const {id,x,y} of capitalTargets(iso)){
      const status=challengeSolved.get(id);
      const state=status==='correct'?'correct':!status&&challengeSelected===id?'selected':'initial';
      const radius=state==='selected'?9:Math.min(8,4.5+zoom*.85);
      const label=status?esc(targetName(id)):'Unidentified capital';
      layers[state].push(`<g data-capital-iso="${iso}" data-capital-id="${id}" role="button" aria-label="${label}" tabindex="0" style="cursor:pointer" transform="translate(${x} ${y}) scale(${radius/(10*zoom)})"><title>${label}</title><circle r="10" fill="transparent"/>${mapStar(state,iso)}</g>`);
    }
  }
  svg.insertAdjacentHTML('beforeend',`<g class="challenge-capitals">${Object.values(layers).flat().join('')}</g>`);
}
function updateChallengeProgress(){
  const ids=challengeIds(),done=ids.filter(id=>challengeSolved.has(id));
  function count(keys){
    const results=keys.map(k=>challengeSolved.get(k)).filter(Boolean);
    const n=results.filter(v=>v==='correct').length;
    return `${results.length} / ${keys.length} identified · ${n} recalled · ${results.length-n} revealed`;
  }
  const capital=isCapital(challengeSelected);
  const owner=countryOf(challengeInspected||challengeSelected);
  const choices=owner&&capitalsActive()?[owner,...capitalTargets(owner).map(t=>t.id)]:[];
  const pos=choices.indexOf(challengeInspected||challengeSelected);
  const alternate=choices.slice(pos+1).concat(choices.slice(0,pos)).find(id=>!challengeSolved.has(id));
  switchTarget.hidden=!alternate;
  switchTarget.textContent=isCapital(alternate)?'Select capital':'Select country';
  switchTarget.onclick=()=>selectTarget(alternate);
  $('challenge-found').previousElementSibling.textContent=includeCapitals()?'Identified countries and capitals':'Identified countries';
  document.querySelector('label[for="challenge-answer"]').textContent=capital?'Capital name':'Country name';
  if(capital)$('challenge-answer').placeholder='Name the white star';
  $('challenge-reveal').textContent=capital?'Reveal this capital':'Reveal this country';
  $('challenge-reveal-all').textContent=capitalsActive()?'Reveal all':'Reveal all countries';
  $('challenge-score').textContent=(includeCapitals()?'Countries · '+count(ids.filter(k=>!isCapital(k)))+' | Capitals · '+count(challengeIds(true).filter(isCapital)):count(ids))+(done.length===ids.length?(includeCapitals()&&!capitalsActive()?' — Countries complete!':' — Challenge complete!'):'');
  $('challenge-found').innerHTML=done.map(id=>`<li>${isCapital(id)?'★ ':''}${esc(targetName(id))}${isCapital(id)?'':challengeDots(id)}${challengeSolved.get(id)==='revealed'?' (revealed)':''}</li>`).join('');
}
function drawMarineLabels(){
 const svg=$('challenge-map');svg.querySelector('.marine-labels')?.remove();drawCapitalLayer(svg);if(!$('challenge-water').checked||!$('challenge').open)return;
 const m=CHALLENGE_MAPS[$('challenge-region').value],rect=svg.getBoundingClientRect(),scale=rect.width/m.width;if(!scale)return;
 const occupied=[...svg.querySelectorAll('[data-challenge-label]')].map(el=>el.getBoundingClientRect());
 const overlap=(a,b)=>a.left<b.right+5&&a.right>b.left-5&&a.top<b.bottom+5&&a.bottom>b.top-5;
 const labels=[];
 for(const label of MARINE_LABELS[$('challenge-region').value]||[]){
  const desired=Math.min(label.kind==='ocean'?14:12,label.maxSize*scale);if(desired<(label.kind==='ocean'?8:10))continue;
  const size=desired/scale,x=rect.left+(label.x-m.left)*scale,y=rect.top+(label.y-m.top)*scale;
  const width=label.width*desired,height=label.height*desired,bounds={left:x-width/2,right:x+width/2,top:y-height/2,bottom:y+height/2};
  if(occupied.some(r=>overlap(bounds,r)))continue;occupied.push(bounds);
  labels.push(`<text data-marine-label="${esc(label.name)}" class="marine-name" x="${label.x}" y="${label.y}" text-anchor="middle" dominant-baseline="central" style="font-size:${size}px;stroke-width:${2/scale}px">${label.lines.map((line,i)=>`<tspan x="${label.x}" y="${label.y+(i-(label.lines.length-1)/2)*size*1.2}">${esc(line)}</tspan>`).join('')}</text>`);
 }
 svg.insertAdjacentHTML('beforeend',`<g class="marine-labels" pointer-events="none" aria-label="Ocean and sea labels">${labels.join('')}</g>`);
}
const CHALLENGE_MAPS=/*CHALLENGE_DATA*/{};
const challengePalette={'Africa':'#36ad61','Asia':'#e84848','Europe':'#a66be0','North America':'#f39732','South America':'#f4d94e','Oceania':'#3988e8','Antarctica':'#cbd5df'};
const challengeRegions=Object.fromEntries(DATA.map(r=>[r.iso,r.continents||[r.continent]]));
// Majority land area within the existing geographic boundary convention.
// Russia: https://countrystudies.us/russia/21.htm
const challengeMajority={RUS:'Asia',TUR:'Asia',KAZ:'Asia',GEO:'Asia',AZE:'Asia',EGY:'Africa',IDN:'Asia'};
const challengePrimary=Object.fromEntries(DATA.map(r=>[r.iso,challengeMajority[r.iso]||r.continent]));
function challengeFill(iso){if($('challenge-colors').value==='green')return '#477e61';return challengePalette[challengePrimary[iso]]||'#777'}
function challengeOtherRegions(iso){return (challengeRegions[iso]||[]).filter(ct=>ct!==challengePrimary[iso])}
function challengeDots(iso,svg=false){return challengeOtherRegions(iso).map(ct=>svg?`<tspan data-continent-dot="${ct}" fill="${challengePalette[ct]}" stroke="#111" stroke-width="2" aria-label="Smaller land share in ${ct}"> ●</tspan>`:` <span class="continent-dot" style="color:${challengePalette[ct]}" title="Smaller land share in ${ct}" aria-label="Smaller land share in ${ct}">●</span>`).join('')}
$('challenge-legend').innerHTML=Object.entries(challengePalette).map(([ct,color])=>`<span><i style="background:${color}"></i>${ct}${ct==='Antarctica'?' (no countries)':''}</span>`).join('')+'<span><b class="legend-dot">●</b>Fill = largest land share · dot = smaller share</span>';
const challengeNames=Object.fromEntries(DATA.map(r=>[r.iso,r.name]));
const challengeAliases={USA:['usa','us','united states of america'],GBR:['uk','great britain','britain'],CIV:['ivory coast'],CPV:['cape verde'],TUR:['turkey','turkiye'],CZE:['czech republic'],SWZ:['swaziland'],TLS:['east timor'],COD:['dr congo','drc','congo kinshasa'],COG:['congo brazzaville'],VAT:['vatican','vatican city','holy see'],FSM:['micronesia'],PSE:['state of palestine'],MMR:['burma'],KOR:['republic of korea'],PRK:['dprk'],BHS:['bahamas'],GMB:['gambia']};
let challengeSolved=new Map(),challengeSelected=null,challengeZoom=1,challengeBaseWidth=1000,challengeInspected=null;
let challengePreferredZoom=1,challengeLastFocus=null;
const challengeFeatures=()=>CHALLENGE_MAPS[$('challenge-region').value].features.filter(f=>f.target);
function challengeLabels(m){const solved=m.features.filter(f=>f.target&&f.label&&challengeSolved.has(f.iso));const lines=solved.filter(f=>!f.label.inside).map(f=>`<path class="challenge-leader" d="M${f.x},${f.y} L${f.label.endX},${f.label.endY}"/><circle cx="${f.x}" cy="${f.y}" r="2" fill="#ffe680"/>`).join('');return `<g pointer-events="none">${lines}${solved.map(f=>{const l=f.label;const size=l.fontSize||12;const words=l.lines||[challengeNames[f.iso]];return `<g transform="translate(${l.x} ${l.y}) scale(${size/48})"><text style="font-size:48px;stroke-width:6px" data-challenge-label="${f.iso}" x="0" y="0" text-anchor="${l.anchor||'middle'}" dominant-baseline="central">${words.map((line,i)=>`<tspan x="0" y="${(i-(words.length-1)/2)*48*1.3}">${esc(line)}${i===words.length-1?challengeDots(f.iso,true):''}</tspan>`).join('')}</text></g>`}).join('')}</g>`}
function constrainWorldLabels(m){if(m!==CHALLENGE_MAPS.World)return;const svg=$('challenge-map');for(const text of svg.querySelectorAll('[data-challenge-label]')){const iso=text.dataset.challengeLabel,l=m.features.find(f=>f.iso===iso).label,shape=svg.querySelector(`[data-challenge-country="${iso}"] path`);let scale=(l.fontSize||12)/48;for(let attempt=0;attempt<45;attempt++){text.parentElement.setAttribute('transform',`translate(${l.x} ${l.y}) scale(${scale})`);const bbox=text.getBBox(),matrix=svg.getScreenCTM().inverse().multiply(text.getScreenCTM());let fits=true;for(let i=0;i<=8&&fits;i++)for(let j=0;j<=8;j++){const point=new DOMPoint(bbox.x+bbox.width*i/8,bbox.y+bbox.height*j/8).matrixTransform(matrix);if(!shape.isPointInFill(point)){fits=false;break}}if(fits)break;scale*=.85}}}
const switchTarget=document.createElement('button');
switchTarget.type='button';
switchTarget.id='challenge-switch-target';
switchTarget.hidden=true;
$('challenge-reveal').after(switchTarget);
const capitalsToggle=document.createElement('label');
capitalsToggle.className='water-toggle';
capitalsToggle.innerHTML='<input type="checkbox" id="challenge-capitals"> Include capitals';
$('challenge-auto-center').closest('label').after(capitalsToggle);
const hideCapitals=document.createElement('label');
hideCapitals.className='water-toggle';
hideCapitals.id='hide-capitals-control';
hideCapitals.hidden=true;
hideCapitals.innerHTML='<input type="checkbox" id="challenge-hide-capitals"> Temporarily hide capitals';
capitalsToggle.after(hideCapitals);
$('challenge-hide-capitals').onchange=()=>{
  cancelTap();
  challengeInspected=null;
  const iso=countryOf(challengeSelected);
  if(!capitalsActive()&&isCapital(challengeSelected)&&!challengeSolved.has(iso))selectTarget(iso);
  else if(!challengeSelected||isCapital(challengeSelected))nextChallenge();
  else drawChallenge();
  $('challenge-feedback').textContent=capitalsActive()?'Capitals included.':'Capitals hidden. Country questions only.';
};
$('challenge-capitals').onchange=()=>{
  hideCapitals.hidden=!includeCapitals();
  $('challenge-hide-capitals').checked=false;
  cancelTap();
  challengeInspected=null;
  if(!challengeSelected||isCapital(challengeSelected))nextChallenge();
  else drawChallenge();
  $('challenge-feedback').textContent=includeCapitals()?'Select a star or double-click or double-tap a country to cycle through its capitals and back.':'';
  renderSequence();
};
const lastFlagToggle=document.createElement('label');
lastFlagToggle.className='water-toggle';
lastFlagToggle.innerHTML='<input type="checkbox" id="show-last-flag"> Show last flag and name';
$('challenge-auto-center').closest('label').after(lastFlagToggle);
const lastFlag=document.createElement('figure');
lastFlag.id='last-flag';
lastFlag.hidden=true;
lastFlag.style.cssText='position:absolute;left:8px;bottom:8px;z-index:12;margin:0;padding:6px;width:clamp(82px,22vw,116px);box-sizing:border-box;background:#202427f2;color:white;border:1px solid #ffffff40;border-radius:8px;pointer-events:none;text-align:center;overflow-wrap:anywhere;font:600 clamp(11px,2vw,13px)/1.25 Literata,Georgia,serif;box-shadow:0 2px 8px #0003';
lastFlag.innerHTML='<img alt="" style="display:block;margin:0 auto 4px;width:80%;height:clamp(34px,10vw,52px);object-fit:contain"><figcaption></figcaption>';
// Keep the flag inside the map frame but outside its scrolling content.
const mapFrame=document.createElement('div');
mapFrame.style.cssText='position:relative;overflow:hidden;isolation:isolate';
$('challenge-scroll').before(mapFrame);
mapFrame.append($('challenge-scroll'),lastFlag);
const lastFlagCheck=$('show-last-flag');
try{lastFlagCheck.checked=localStorage.getItem('polymath-last-flag')==='true'}catch{}
let lastFlagFrame;
function positionLastFlag(){
  lastFlagFrame=null;
  if(lastFlag.hidden||!$('challenge').open)return;
  const box=lastFlag.getBoundingClientRect();
  const selected=$('challenge-map').querySelector('.land.selected');
  const rect=selected?.getBoundingClientRect();
  const overlaps=rect&&rect.left<box.right&&rect.right>box.left&&rect.top<box.bottom&&rect.bottom>box.top;
  lastFlag.style.opacity=overlaps?'0.25':'1';
}
function scheduleLastFlag(){
  if(!lastFlag.hidden&&!lastFlagFrame)lastFlagFrame=requestAnimationFrame(positionLastFlag);
}
function updateLastFlag(){
  const img=lastFlag.querySelector('img');
  lastFlag.hidden=!lastFlagCheck.checked||!img.hasAttribute('src');
  scheduleLastFlag();
}
lastFlagCheck.onchange=()=>{
  try{localStorage.setItem('polymath-last-flag',String(lastFlagCheck.checked))}catch{}
  updateLastFlag();
};
$('challenge-scroll').addEventListener('scroll',scheduleLastFlag);
window.addEventListener('resize',scheduleLastFlag);
$('challenge').addEventListener('toggle',scheduleLastFlag);
function pinLastFlag(iso){
  lastFlag.dataset.iso=iso||'';
  const country=DATA.find(row=>row.iso===iso);
  const img=lastFlag.querySelector('img');
  if(country)img.src=country.flag;
  else img.removeAttribute('src');
  lastFlag.querySelector('figcaption').textContent=country?.name||'';
  updateLastFlag();
}
function createAnswerSequence({panel,button,title,total:totalTargets,current,ids,entry}){
  // Keep one running clock and accumulate visits separately for each country.
  const attempts=new Map(),answerSequence=[];
  let activeVisit=null,sequenceWindow=null,sequenceDialog=null;
  function syncVisit(){
    const now=performance.now();
    const iso=panel.open&&!document.hidden&&!sequenceDialog?.open?current():null;
    if(activeVisit?.iso===iso)return;
    if(activeVisit){
      activeVisit.record.ms+=now-activeVisit.start;
      activeVisit=null;
    }
    if(iso){
      if(!attempts.has(iso))attempts.set(iso,{iso,ms:0,tries:0});
      activeVisit={iso,start:now,record:attempts.get(iso)};
    }
  }
  panel.addEventListener('toggle',syncVisit);
  document.addEventListener('visibilitychange',syncVisit);
  function recordGuess(correct){
    syncVisit();
    const iso=current();
    if(!iso)return;
    if(!attempts.has(iso))attempts.set(iso,{iso,ms:0,tries:0});
    const record=attempts.get(iso);
    record.tries++;
    if(correct){
      if(activeVisit){
        record.ms+=performance.now()-activeVisit.start;
        activeVisit=null;
      }
      answerSequence.push(record);
    }
    renderSequence();
  }
  function recordReveals(ids){
    syncVisit();
    if(activeVisit){
      activeVisit.record.ms+=performance.now()-activeVisit.start;
      activeVisit=null;
    }
    for(const iso of ids){
      const record=attempts.get(iso);
      answerSequence.push({iso,ms:record?.ms||0,tries:record?.tries||0,revealed:true});
    }
    renderSequence();
  }
  function clearRegionSequence(){
    activeVisit=null;
    // A reset can replace a cached card with another attempt at the same target.
    sequenceDialog?.querySelector('.sequence-list')?.replaceChildren();
    const regionIds=new Set(ids());
    for(const iso of regionIds)attempts.delete(iso);
    for(let i=answerSequence.length-1;i>=0;i--){
      if(regionIds.has(answerSequence[i].iso))answerSequence.splice(i,1);
    }
    renderSequence();
  }
  function ordinalTry(n){
    const suffix=n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th');
    return n+suffix+' try';
  }
  function sequenceTime(ms){
    const hundredths=Math.round(ms/10);
    const minutes=Math.floor(hundredths/6000);
    return (minutes?minutes+'m ':'')+((hundredths%6000)/100).toFixed(2)+'s';
  }
  function renderSequence(){
    let root=sequenceDialog?.open?sequenceDialog:null;
    if(sequenceWindow&&!sequenceWindow.closed){
      try{root=sequenceWindow.document.getElementById('answer-history')}catch{return}
    }
    if(!root)return;
    const recalled=answerSequence.filter(r=>!r.revealed);
    const n=recalled.length;
    const first=recalled.filter(r=>r.tries===1).length;
    const total=recalled.reduce((sum,r)=>sum+r.ms,0);
    const errors=[...attempts.values()].reduce((sum,r)=>sum+r.tries,0)-n;
    const sorted=[...recalled].sort((a,b)=>a.ms-b.ms);
    const most=[...recalled].sort((a,b)=>b.tries-a.tries)[0];
    const timed=r=>r?entry(r.iso).name+' · '+sequenceTime(r.ms):'—';
    const mixed=panel.id==='challenge'&&(includeCapitals()||answerSequence.some(r=>isCapital(r.iso)));
    const capitals=recalled.filter(r=>isCapital(r.iso)).length;
    const stats=[
      ...(mixed?[['Countries recalled',(n-capitals)+' / '+totalTargets],['Capitals recalled',capitals+' / '+Object.values(capitalMarkers).flat().length]]:[['Correct answers',n+' / '+totalTargets]]),
      ['First-try accuracy',n?(100*first/n).toFixed(1)+'%':'—'],
      ['Fastest answer',timed(sorted[0])],
      ['Longest answer',timed(sorted[n-1])],
      ['Most attempts',most?entry(most.iso).name+' · '+most.tries:'—'],
      ['Average answer time',n?sequenceTime(total/n):'—'],
      ['Total answering time',sequenceTime(total)],
      ['First-try answers',first],
      ['Incorrect attempts',errors]
    ];
    if(answerSequence.length>n)stats.push(['Revealed',answerSequence.length-n]);
    const list=root.querySelector('.sequence-list');
    // Regional resets can remove earlier entries. Retain every surviving flag.
    const remaining=new Set(answerSequence.map(record=>record.iso));
    for(const card of Array.from(list.children)){
      if(!remaining.has(card.dataset.iso))card.remove();
    }
    answerSequence.forEach(({iso,ms,tries,revealed},i)=>{
      const existing=list.children[i];
      if(existing&&panel.id==='challenge'&&!isCapital(iso)){
        existing.querySelector('.sequence-capital')?.remove();
        existing.querySelector('strong').insertAdjacentHTML('afterend',sequenceCapital(iso));
      }
      if(existing){
        const number=existing.querySelector('small');
        if(number.textContent!=='#'+(i+1))number.textContent='#'+(i+1);
        return;
      }
      const row=entry(iso);
      const card=list.ownerDocument.createElement('li');
      card.dataset.iso=iso;
      card.innerHTML=`<small>#${i+1}</small><img alt=""><strong>${esc(row.country||row.name)}</strong>${row.country?'<small>Capital answer</small>':''}${row.flag?sequenceCapital(iso):''}
        <span>${revealed&&!ms?'':sequenceTime(ms)}</span><b class="${revealed?'revealed':'try-'+Math.min(tries,3)}">${revealed?'Revealed':ordinalTry(tries)}</b>`;
      if(row.flag)card.querySelector('img').src=row.flag;
      else{
        const type=list.ownerDocument.createElement('small');
        type.textContent=row.kind.toUpperCase();
        card.querySelector('img').replaceWith(type);
      }
      list.append(card);
    });
    root.querySelector('.sequence-empty').hidden=answerSequence.length>0;
    root.querySelector('dl').innerHTML=stats.map(([label,value])=>`<div><dt>${label}</dt><dd>${esc(String(value))}</dd></div>`).join('');
  }
  function openSequence(){
    if(sequenceWindow&&!sequenceWindow.closed){
      try{
        if(sequenceWindow.document.getElementById('answer-history')){sequenceWindow.focus();return}
      }catch{}
    }
    const inMap=panel.id==='challenge';
    if(inMap&&sequenceDialog?.open){
      sequenceDialog.querySelector('button').focus();
      return;
    }
    if(!inMap)sequenceWindow=window.open('','_blank','popup,width=760,height=720,resizable=yes,scrollbars=yes');
    let root;
    if(sequenceWindow){
      const doc=sequenceWindow.document;
      doc.title='Answer sequence · '+title;
      doc.documentElement.lang='en';
      const meta=doc.createElement('meta');
      meta.name='viewport';
      meta.content='width=device-width, initial-scale=1';
      doc.head.append(meta,document.getElementById('reading-font').cloneNode(true));
      doc.body.style.cssText='margin:0;background:#181b1e';
      root=doc.createElement('main');
      doc.body.append(root);
    }else{
      if(!sequenceDialog){
        sequenceDialog=document.createElement('dialog');
        sequenceDialog.addEventListener('close',syncVisit);
        (inMap?mapFrame:document.body).append(sequenceDialog);
      }
      root=sequenceDialog;

    }
    root.id=sequenceWindow?'answer-history':button.id+'-history';
    if(!sequenceWindow&&button.id==='challenge-sequence')root.id='answer-history';
    root.className='sequence-history';
    if(!root.childElementCount)root.innerHTML=`<style>
      .sequence-history{box-sizing:border-box;width:100%;max-width:940px;margin:auto;padding:18px;background:#181b1e;color:#f5f6f8;font:14px/1.45 Literata,Georgia,serif;font-variant-numeric:tabular-nums}
      dialog.sequence-history{max-width:min(94vw,900px);max-height:90vh;overflow:auto}
      dialog#answer-history.sequence-history{position:absolute;inset:0;z-index:20;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;padding:0 14px 14px;overflow:auto;overscroll-behavior:contain}
      #answer-history.sequence-history header{position:sticky;top:0;z-index:1;background:#181b1e;padding:8px 0;border-bottom:1px solid #394148}
      .sequence-history header{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .sequence-history h1,.sequence-history h2{font:700 21px Literata,Georgia,serif;margin:10px 0}
      .sequence-history button{padding:8px 14px;border:1px solid #566168;border-radius:7px;color:inherit;background:#262d32;cursor:pointer}
      .sequence-history ol,.sequence-history dl{display:grid;gap:10px;padding:0;list-style:none;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr))}
      .sequence-history li,.sequence-history dl div{background:#23292e;border:1px solid #394148;border-radius:10px;padding:12px;overflow-wrap:anywhere}
      .sequence-history li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px}
      .sequence-history img{width:80px;max-width:100%;height:52px;object-fit:contain;margin:4px 0}
      .sequence-history .sequence-capital{margin-bottom:auto;color:#cbd9e6;font-size:13px}
      .sequence-history small,.sequence-history dt,.sequence-history p{color:#b6c2cc}
      .sequence-history .try-1{color:#75e2aa}.sequence-history .try-2{color:#ffda74}.sequence-history .try-3{color:#ff9292}
      .sequence-history dl{grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr))}
      .sequence-history dd{margin:4px 0 0;font-weight:600}
    </style>
    <header><div><h1>Answer sequence</h1>${inMap&&current()?'<small role="status">Timer paused</small>':''}</div><button type="button">Close</button></header>
    <p class="sequence-empty">Your answers will appear here.</p>
    <ol class="sequence-list"></ol>
    <h2>Statistics</h2><dl></dl>
    <p>All regions combined. Times and accuracy cover correct answers. Incorrect attempts include every wrong guess, even on skipped or revealed answers.</p>`;
    const close=root.querySelector('button');
    if(inMap){
      cancelTap();
      const behind=[$('challenge-scroll'),lastFlag,$('challenge-form'),button.closest('.challenge-tools')];
      const setOpen=open=>{
        for(const el of behind)el.inert=open;
        button.setAttribute('aria-expanded',String(open));
        syncVisit();
      };
      root.setAttribute('aria-label','Answer sequence');
      close.onclick=()=>{
        root.close();
        setOpen(false);
        button.focus({preventScroll:true});
      };
      root.onkeydown=e=>{
        if(e.key==='Escape'){e.preventDefault();close.click()}
      };
      root.show();
      setOpen(true);
    }else if(root===sequenceDialog){
      close.onclick=()=>root.close();
      root.showModal();
      syncVisit();
    }else close.onclick=()=>sequenceWindow.close();
    renderSequence();
    if(inMap){
      root.scrollTop=0;
      close.focus({preventScroll:true});
      mapFrame.scrollIntoView({block:'nearest'});
    }
  }
  button.onclick=openSequence;
  function saveHistory(){
    const records=[...attempts.values()].map(r=>({...r,ms:r.ms+(activeVisit?.record===r?performance.now()-activeVisit.start:0)}));
    return {records,entries:answerSequence};
  }
  function restoreHistory(history,valid){
    activeVisit=null;
    attempts.clear();
    for(const r of history?.records||[])if(valid.has(r.iso))attempts.set(r.iso,r);
    for(const r of history?.entries||[])if(valid.has(r.iso))answerSequence.push(r);
    syncVisit();
  }
  return {syncVisit,recordGuess,recordReveals,clearRegionSequence,renderSequence,saveHistory,restoreHistory};
}
const sequenceButton=document.createElement('button');
sequenceButton.type='button';
sequenceButton.id='challenge-sequence';
sequenceButton.textContent='Sequence';
$('challenge-reset').after(sequenceButton);
const {syncVisit,recordGuess,recordReveals,clearRegionSequence,renderSequence,saveHistory,restoreHistory}=createAnswerSequence({
  panel:$('challenge'),button:sequenceButton,title:'Blank-map challenge',
  total:CHALLENGE_MAPS.World.features.filter(f=>f.target).length,
  current:()=>!challengeInspected&&!challengeSolved.has(challengeSelected)?challengeSelected:null,
  ids:()=>challengeIds(true),entry:id=>{
    const row=DATA.find(r=>r.iso===countryOf(id));
    return isCapital(id)?{...row,name:targetName(id),country:row.name}:row;
  }
});
function drawChallenge(){syncVisit();scheduleLastFlag();const green=$('challenge-colors').value==='green';$('challenge-map').dataset.colors=green?'green':'continents';$('challenge-legend').hidden=green;$('challenge-answer').placeholder=green?'Name the red country':'Name the white country';const m=CHALLENGE_MAPS[$('challenge-region').value];$('challenge-map').setAttribute('viewBox',`${m.left} ${m.top} ${m.width} ${m.layoutHeight}`);const markers=[];
$('challenge-map').innerHTML=m.features.map(f=>{const done=f.target&&challengeSolved.has(f.iso),active=f.iso===(challengeInspected||challengeSelected);const cls=`land ${f.target?'target':''} ${done?'solved':''} ${active?'selected':''}`;if(f.target&&(f.iso==='AND'||(f.tiny&&!(m==CHALLENGE_MAPS.World&&f.label)))){
  markers.push(`<circle data-marker-country="${f.iso}" class="${cls} challenge-marker challenge-hit" cx="${f.x}" cy="${f.y}" r="1.5" pointer-events="all">${done?`<title>${esc(challengeNames[f.iso])}</title>`:''}</circle>`);
}
return `<g ${f.target?`data-challenge-country="${f.iso}" role="button" tabindex="0" aria-label="${done?esc(challengeNames[f.iso]):'Unidentified country'}"`:''}>${done?`<title>${esc(challengeNames[f.iso])}</title>`:''}<path class="${cls}" style="--continent-fill:${challengeFill(f.iso)}" d="${f.path}"/></g>`}).join('')+challengeLabels(m)+markers.join('');constrainWorldLabels(m);updateChallengeProgress();for(const id of ['challenge-answer','challenge-check','challenge-skip','challenge-reveal'])$(id).disabled=!challengeSelected;drawMarineLabels();if(challengeLastFocus!==$('challenge-region').value+':'+(challengeInspected||challengeSelected))focusChallengeSelection();}
function nextChallenge(){
  cancelTap();
  challengeInspected=null;
  const left=challengeIds().filter(id=>!challengeSolved.has(id));
  const other=left.filter(id=>id!==challengeSelected);
  challengeSelected=other[Math.floor(Math.random()*other.length)]||left[0]||null;
  $('challenge-answer').value='';
  drawChallenge();
}
function resetChallenge(){
  clearRegionSequence();
  pinLastFlag(null);
  for(const id of challengeIds(true))challengeSolved.delete(id);
  switchChallengeRegion();
}
function switchChallengeRegion(){$('challenge-reset').textContent=$('challenge-region').value==='World'?'Restart world':'Restart this region';challengeSelected=null;challengeZoom=1;$('challenge-feedback').textContent='';nextChallenge();requestAnimationFrame(fitChallengeMap)}
$('challenge-region').innerHTML=Object.keys(CHALLENGE_MAPS).map(ct=>`<option>${ct}</option>`).join('');$('challenge-region').value='World';$('challenge-region').onchange=switchChallengeRegion;$('challenge-reset').onclick=resetChallenge;
function selectTarget(id){
  saveMap?.();
  if(challengeSolved.has(id)){
    challengeInspected=id;
    drawChallenge();
    $('challenge-feedback').textContent=targetName(id)+' — already identified.';
    return;
  }
  challengeInspected=null;
  challengeSelected=id;
  $('challenge-answer').value='';
  $('challenge-feedback').textContent=isCapital(id)?'Name the capital marked by the white star.':'Name the selected country.';
  drawChallenge();
}
const targetSelector='[data-capital-id],[data-challenge-country],[data-marker-country]';
function targetAt(el){
  const data=el?.closest(targetSelector)?.dataset;
  return data?.capitalId||data?.markerCountry||data?.challengeCountry;
}
function selectChallenge(e){
  const id=targetAt(e.target);
  if(id)selectTarget(id);
}
let touchTarget=null,pendingTap=null;
function cancelTap(){
  clearTimeout(pendingTap?.timer);
  pendingTap=null;
}
$('challenge-map').style.touchAction='manipulation';
$('challenge-map').onpointerdown=e=>{
  touchTarget=null;
  if(e.pointerType!=='touch')return;
  const hits=document.elementsFromPoint(e.clientX,e.clientY);
  const circle=hits.find(el=>el.dataset.markerCountry);
  touchTarget=targetAt(circle||hits[0]);
};
$('challenge-map').onpointercancel=()=>{touchTarget=null};
$('challenge-map').onclick=e=>{
  const tapped=e.detail&&touchTarget;
  touchTarget=null;
  const id=tapped||targetAt(e.target);
  if(!id)return;
  const iso=countryOf(id);
  const twice=pendingTap?.iso===iso||(!tapped&&e.detail===2&&!isCapital(id));
  cancelTap();
  if(!e.detail||!capitalsActive())return selectTarget(id);
  const current=challengeInspected||challengeSelected;
  if(twice){
    const cycle=[iso,...capitalTargets(iso).map(t=>t.id)];
    const index=Math.max(0,cycle.indexOf(current));
    return selectTarget(cycle[(index+1)%cycle.length]);
  }
  if(isCapital(id)&&id!==current)return selectTarget(id);
  pendingTap={iso,timer:setTimeout(()=>{pendingTap=null;selectTarget(id)},320)};
};
$('challenge-map').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectChallenge(e)}};
function spellingDistance(a,b){const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));for(let i=0;i<=a.length;i++)d[i][0]=i;for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]}
function countrySpellingSuggestion(guess,iso){guess=normalizeSearch(guess);if(guess.length<4)return null;const names=id=>[challengeNames[id],...(challengeAliases[id]||[])].map(normalizeSearch);if(DATA.some(r=>r.iso!==iso&&names(r.iso).includes(guess)))return null;return names(iso).some(name=>{const limit=name.length>=9?3:name.length>=6?2:1,dist=spellingDistance(guess,name);return name.length>=4&&dist>0&&dist<=limit&&dist/Math.max(guess.length,name.length)<=.34})?challengeNames[iso]:null}
$('challenge-answer').addEventListener('input',()=>{if($('accept-country-spelling'))$('challenge-feedback').textContent=''});
function floatChallengeFlag(iso){
  const country=DATA.find(row=>row.iso===iso);
  if(!country)return;
  const flag=new Image();
  flag.alt='';
  flag.className='challenge-flag';
  flag.onload=()=>{
    const input=$('challenge-answer'),form=$('challenge-form');
    if(!input.getClientRects().length)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    flag.style.cssText='position:absolute;z-index:10;pointer-events:none;width:90px;height:auto;filter:drop-shadow(0 3px 5px #0006);translate:-50% -50%';
    flag.style.left=(input.offsetLeft+input.offsetWidth/2)+'px';
    flag.style.top=(input.offsetTop+input.offsetHeight/2)+'px';
    const frames=reduced?[
      {transform:'translateY(-80px)',opacity:1,offset:0.7},
      {transform:'translateY(-80px)',opacity:0}
    ]:[
      {transform:'translateY(0) scale(.35)',opacity:1,easing:'ease-out'},
      {transform:'translateY(-52px) scale(1.08)',opacity:1,offset:.14},
      {transform:'translateY(-62px) scale(1)',opacity:1,offset:.23},
      {transform:'translateY(-120px) scale(1)',opacity:0}
    ];
    if(reduced)flag.style.transform='translateY(-80px)';
    form.append(flag);
    const animation=flag.animate(frames,{duration:2000,fill:'forwards'});
    animation.onfinish=animation.oncancel=()=>flag.remove();
  };
  flag.src=country.flag;
}
$('challenge-form').style.position='relative';
$('challenge-form').onsubmit=e=>{e.preventDefault();if(!challengeSelected)return;const guess=normalizeSearch($('challenge-answer').value);if(!guess){$('challenge-feedback').textContent='Enter a name first.';return}if(isCapital(challengeSelected)){
  const iso=countryOf(challengeSelected),name=targetName(challengeSelected);
  const correct=capitalMarkers[iso].length===1?checkCityAnswer({iso},$('challenge-answer').value,true):normalizeSearch(name)===guess;
  recordGuess(correct);
  if(correct){
    challengeSolved.set(challengeSelected,'correct');
    nextChallenge();
    $('challenge-feedback').textContent='Correct — '+name+'!';
  }else $('challenge-feedback').textContent='Try again or reveal this capital.';
  return;
}
const accepted=[challengeNames[challengeSelected],...(challengeAliases[challengeSelected]||[])].map(normalizeSearch);const correct=accepted.includes(guess);recordGuess(correct);if(correct){const name=challengeNames[challengeSelected];challengeSolved.set(challengeSelected,'correct');window.PolymathTree?.earn('geo:'+challengeSelected,'recall');pinLastFlag(challengeSelected);floatChallengeFlag(challengeSelected);nextChallenge();$('challenge-feedback').textContent=`Correct — ${name}!${challengeSelected?' Try the next selection.':''}`}else{const suggestion=countrySpellingSuggestion(guess,challengeSelected);if(suggestion){const selected=challengeSelected;$('challenge-feedback').innerHTML=`Did you mean <strong>${esc(suggestion)}</strong>? <button type="button" id="accept-country-spelling">Yes, use ${esc(suggestion)}</button>`;$('accept-country-spelling').onclick=()=>{if(challengeSelected!==selected)return;$('challenge-answer').value=suggestion;$('challenge-form').requestSubmit()}}else $('challenge-feedback').textContent='Not quite. Try again, choose another shape, or reveal this country.'}};
$('challenge-skip').onclick=()=>{nextChallenge();$('challenge-feedback').textContent='Try the next selection.'};$('challenge-reveal').onclick=()=>{if(!challengeSelected)return;const name=targetName(challengeSelected);recordReveals([challengeSelected]);if(!isCapital(challengeSelected))pinLastFlag(challengeSelected);challengeSolved.set(challengeSelected,'revealed');nextChallenge();$('challenge-feedback').textContent=`Revealed: ${name}. This does not count as a recalled answer.`};
function focusChallengeSelection(){
 if(!$('challenge-auto-center').checked||!$('challenge').open)return;
 const key=challengeInspected||challengeSelected,iso=countryOf(key);if(!iso)return;
 const shape=$('challenge-map').querySelector(`[data-challenge-country="${iso}"] path`);if(!shape)return;
 const viewport=$('challenge-scroll'),m=CHALLENGE_MAPS[$('challenge-region').value];
 const star=isCapital(key)&&capitalTargets(iso).find(t=>t.id===key);
 const bounds=star?{x:star.x,y:star.y,width:0,height:0}:m.features.find(f=>f.iso===iso)?.focus||shape.getBBox();
 const unitScale=challengeBaseWidth/m.width,padding=32;
 const fit=Math.min((viewport.clientWidth-padding*2)/Math.max(bounds.width*unitScale,1),(viewport.clientHeight-padding*2)/Math.max(bounds.height*unitScale,1));
 challengeZoom=Math.min(challengePreferredZoom,Math.max(.05,fit));sizeChallengeMap();
 const center=new DOMPoint(bounds.x+bounds.width/2,bounds.y+bounds.height/2).matrixTransform($('challenge-map').getScreenCTM()),view=viewport.getBoundingClientRect();
 viewport.scrollLeft+=center.x-(view.left+viewport.clientLeft+viewport.clientWidth/2);
 viewport.scrollTop+=center.y-(view.top+viewport.clientTop+viewport.clientHeight/2);
 challengeLastFocus=$('challenge-region').value+':'+key;drawMarineLabels();
}
function centerChallengeMap(){const m=CHALLENGE_MAPS[$('challenge-region').value],svg=$('challenge-map'),viewport=$('challenge-scroll');const scale=svg.getBoundingClientRect().width/m.width;viewport.scrollLeft=Math.max(0,(500-m.left)*scale-viewport.clientWidth/2);viewport.scrollTop=Math.max(0,(m.height/2-m.top)*scale-viewport.clientHeight/2)}
function sizeChallengeMap(preserveView=false){const viewport=$('challenge-scroll'),oldRect=$('challenge-map').getBoundingClientRect(),viewRect=viewport.getBoundingClientRect();const fx=(viewRect.left+viewport.clientLeft+viewport.clientWidth/2-oldRect.left)/oldRect.width,fy=(viewRect.top+viewport.clientTop+viewport.clientHeight/2-oldRect.top)/oldRect.height;const svg=$('challenge-map'),m=CHALLENGE_MAPS[$('challenge-region').value];svg.style.width=challengeBaseWidth*challengeZoom+'px';const h=challengeBaseWidth*challengeZoom*m.layoutHeight/m.width;svg.style.height=h+'px';const auto=$('challenge-auto-center').checked;svg.style.marginInline=auto?viewport.clientWidth/2+'px':'auto';svg.style.marginBlock=(auto?viewport.clientHeight/2:Math.max(0,(viewport.clientHeight-h)/2))+'px';if(preserveView){const rect=svg.getBoundingClientRect();viewport.scrollLeft+=rect.left+fx*rect.width-(viewRect.left+viewport.clientLeft+viewport.clientWidth/2);viewport.scrollTop+=rect.top+fy*rect.height-(viewRect.top+viewport.clientTop+viewport.clientHeight/2)}else centerChallengeMap();drawMarineLabels()}
function fitChallengeMap(){if(!$('challenge').open)return;const viewport=$('challenge-scroll'),m=CHALLENGE_MAPS[$('challenge-region').value];challengeZoom=$('challenge-auto-center').checked?challengePreferredZoom:1;challengeBaseWidth=m.width*Math.min(viewport.clientWidth/1040,viewport.clientHeight/(m.height+30));sizeChallengeMap();focusChallengeSelection()}
for(const [id,factor] of [['challenge-zoom-in',1.5],['challenge-zoom-out',1/1.5]])$(id).onclick=()=>{challengeZoom=Math.max(.5,Math.min(8,challengeZoom*factor));challengePreferredZoom=challengeZoom;try{localStorage.setItem('polymath-map-zoom',String(challengePreferredZoom))}catch(e){}sizeChallengeMap(true)};
$('challenge').addEventListener('toggle',()=>{if($('challenge').open)requestAnimationFrame(fitChallengeMap)});
window.addEventListener('resize',()=>{if($('challenge').open)requestAnimationFrame(fitChallengeMap)});
switchChallengeRegion();

$('challenge-reveal-all').onclick=()=>{
  const remaining=challengeIds().filter(id=>!challengeSolved.has(id));
  const noun=capitalsActive()?'targets':'countries';
  if(!remaining.length){$('challenge-feedback').textContent='All '+noun+' in this region are already identified.';return}
  if(!confirm(`Reveal all ${remaining.length} unanswered ${noun} in ${$('challenge-region').value}? These count as revealed.`))return;
  recordReveals(remaining);
  for(const id of remaining)challengeSolved.set(id,'revealed');
  nextChallenge();
  $('challenge-feedback').textContent=`Revealed ${remaining.length} ${noun}. Your recalled answers are unchanged.`;
};
try{const saved=localStorage.getItem('polymath-map-colors');if(['green','continents'].includes(saved))$('challenge-colors').value=saved}catch(e){}
$('challenge-colors').onchange=()=>{try{localStorage.setItem('polymath-map-colors',$('challenge-colors').value)}catch(e){}drawChallenge()};
drawChallenge();

try{$('challenge-water').checked=localStorage.getItem('polymath-water-labels')==='true'}catch(e){}
$('challenge-water').onchange=()=>{try{localStorage.setItem('polymath-water-labels',String($('challenge-water').checked))}catch(e){}drawMarineLabels()};
drawMarineLabels();

try{$('challenge-auto-center').checked=localStorage.getItem('polymath-auto-center')==='true';const saved=Number(localStorage.getItem('polymath-map-zoom'));if(saved>=.5&&saved<=8)challengePreferredZoom=saved}catch(e){}
$('challenge-auto-center').onchange=()=>{try{localStorage.setItem('polymath-auto-center',String($('challenge-auto-center').checked))}catch(e){}challengeLastFocus=null;if($('challenge-auto-center').checked)focusChallengeSelection();else{challengeZoom=challengePreferredZoom;sizeChallengeMap(true)}};
let saveMap;
const mapKey='polymath-map-progress-v1';
const mapSave=readProgress(mapKey);
if(Array.isArray(mapSave?.solved)&&Object.hasOwn(CHALLENGE_MAPS,mapSave.region)){
  $('challenge-region').value=mapSave.region;
  $('challenge-capitals').checked=!!mapSave.capitals;
  hideCapitals.hidden=!mapSave.capitals;
  $('challenge-hide-capitals').checked=!!mapSave.hidden;
  const valid=new Set(CHALLENGE_MAPS.World.features.filter(f=>f.target).flatMap(f=>[f.iso,...capitalTargets(f.iso,'World').map(t=>t.id)]));
  for(const [id,value] of mapSave.solved)if(valid.has(id)&&['correct','revealed'].includes(value))challengeSolved.set(id,value);
  restoreHistory(mapSave.history,valid);
  if(challengeSolved.has(mapSave.last))pinLastFlag(mapSave.last);
  switchChallengeRegion();
  if(challengeIds().includes(mapSave.selected)&&!challengeSolved.has(mapSave.selected))selectTarget(mapSave.selected);
}
saveMap=progressSaver($('challenge'),sequenceButton,mapKey,()=>({
  region:$('challenge-region').value,capitals:includeCapitals(),hidden:$('challenge-hide-capitals').checked,
  selected:challengeSelected,solved:[...challengeSolved],last:lastFlag.dataset.iso,history:saveHistory()
}));
