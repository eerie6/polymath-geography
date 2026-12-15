let all,cartilage;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,' ').trim();
const sample=xs=>xs[Math.floor(Math.random()*xs.length)];
function shuffle(xs){
 const a=xs.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function read(k,f){try{return JSON.parse(localStorage.getItem('polymath.anatomy.'+k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem('polymath.anatomy.'+k,JSON.stringify(v))}catch{$('notice').textContent='Storage unavailable. Progress will last for this session.'}}
const aliases={heart:'cardiac cor',brain:'encephalon',esophagus:'oesophagus',skin:'integument',uterus:'womb','uterine-tubes':'fallopian tubes','pituitary-gland':'hypophysis','adrenal-glands':'suprarenal glands','urinary-bladder':'bladder','tympanic-membranes':'eardrums',sternum:'breastbone',mandible:'lower jaw',coccyx:'tailbone'};
const common={clavicle:'collarbone',scapula:'shoulder blade',patella:'kneecap',femur:'thigh bone',tibia:'shinbone',calcaneus:'heel bone',humerus:'upper arm bone'};
const systems=['Full body','Skeletal','Muscular',...Object.keys(palette).filter(s=>!['Skeletal','Muscular'].includes(s))];
const belongs=(r,s)=>s==='Full body'||r.system===s||s==='Endocrine'&&['Pancreas','Ovaries','Testes'].includes(r.name)||s==='Respiratory'&&['Diaphragm','Pharynx'].includes(r.name);
const learned=new Set(read('learned',[]));
let pool=[],pos=0,system='Full body',current=rows[0],view,session=null,pending,clock;
const mode=()=>$('mode').value;
const sceneName={female:'Adult female reference',body:'Adult male reference',pelvic:'Female pelvic detail',bowel:'Intestinal detail'};
function opts(a){return a.map(x=>'<option>'+esc(x)+'</option>').join('')}
function stats(){$('learned').textContent=rows.filter(t=>learned.has(t.id)).length+' / '+rows.length+' studied'}
function updatePool(keep,challenge=false){
 stop();
 const q=norm($('search').value);
 pool=rows.filter(r=>belongs(r,system)&&($('region').value==='All regions'||r.region===$('region').value)&&(!q||r.search.includes(q)));
 pos=Math.max(0,pool.indexOf(keep));
 $('structure').innerHTML=pool.map((r,i)=>'<option value="'+i+'">'+esc(r.name)+'</option>').join('');
 $('systems').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===system));
 if(challenge&&pool.length){
  stats();$('browse').hidden=true;
  $('count').textContent=pool.length+' structures · '+system;
  session={deck:shuffle(pool),history:read('sequence',[]),skipped:0,blank:true};
  blankRound();
 }else render();
}
function go(r){
 if(!pool.includes(r)){system='Full body';$('region').selectedIndex=0;$('search').value='';updatePool(r)}
 else{pos=pool.indexOf(r);render()}
}
function near(r){
 const dist=b=>b.center.reduce((sum,n,i)=>sum+(n-r.center[i])**2,0);
 return rows.filter(b=>b.scene===r.scene&&b!==r&&b.name!=='Skin').sort((a,b)=>dist(a)-dist(b)).slice(0,5);
}
function render(){
 stop();stats();$('browse').hidden=mode()!=='study';
 $('count').textContent=pool.length?(mode()==='study'?(pos+1)+' / ':'')+pool.length+' structures · '+system:'No matches. Try another name or clear the filters.';
 $('structure').value=pos;
 for(const k of ['random','next','prev'])$(k).disabled=pool.length<2;
 if(!pool.length){$('card').innerHTML='<div class="sheet"><button id="clear">Show full body</button></div>';$('clear').onclick=()=>selectSystem('Full body');return}
 current=pool[pos];
 if(mode()==='study')profile(current);else setup();
}
function selectSystem(s){
 system=s;$('region').selectedIndex=0;$('search').value='';updatePool();
}
const diagrams=`<div class="atlas" id="atlas">
 <div class="stamp"><span id="direction">Anterior</span><span id="scene"></span></div>
 <canvas id="model" tabindex="0" aria-label="3D anatomy. Drag to rotate. Arrow keys rotate. Plus and minus zoom."></canvas>
 <div class="bar"><button data-view="front">Front</button><button data-view="back">Back</button><button data-view="side">Side</button>
 <button data-view="minus" aria-label="Zoom out">−</button><button data-view="plus" aria-label="Zoom in">+</button>
 <button data-view="pan" aria-pressed="false">Pan</button><button data-view="reset">Reset</button><button data-view="expand">Enlarge</button></div></div>
 <div class="keyline" id="layers"></div>`;
function fact(h,t){return '<section><h3 class="paw">'+h+'</h3><p>'+esc(t)+'</p></section>'}
function profile(r){
 const peers=near(r);
 const references={Heart:'19-1-heart-anatomy',Brain:'13-2-the-central-nervous-system','Spinal cord':'13-2-the-central-nervous-system'};
 if(r.system==='Skeletal'&&!r.id.startsWith('group-')){
  references[r.name]=({'Head & neck':'7-2-the-skull',Back:'7-3-the-vertebral-column',Chest:'7-4-the-thoracic-cage',Hand:'8-2-bones-of-the-upper-limb',Foot:'8-4-bones-of-the-lower-limb','Upper limb':/clavicle|scapula/i.test(r.name)?'8-1-the-pectoral-girdle':'8-2-bones-of-the-upper-limb','Lower limb':r.name.includes('hip bone')?'8-3-the-pelvic-girdle-and-pelvis':'8-4-bones-of-the-lower-limb'})[r.region];
 }
 const chapter=r.system==='Skeletal'?(r.region==='Upper limb'||r.region==='Hand'?'8-2-bones-of-the-upper-limb':r.region==='Foot'||r.region==='Lower limb'?'8-4-bones-of-the-lower-limb':r.region==='Pelvis'?'8-3-the-pelvic-girdle-and-pelvis':r.region==='Chest'?'7-4-the-thoracic-cage':r.name.includes('spine')?'7-3-the-vertebral-column':'7-2-the-skull'):r.system==='Muscular'?('Head & neck'===r.region?'11-3-axial-muscles-of-the-head-neck-and-back':['Lower limb','Foot'].includes(r.region)?'11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs':['Upper limb','Hand'].includes(r.region)?'11-5-muscles-of-the-pectoral-girdle-and-upper-limbs':'11-4-axial-muscles-of-the-abdominal-wall-and-thorax'):'1-2-structural-organization-of-the-human-body';
 $('card').innerHTML=`<div class="sheet">
 <div class="section-head"><div><div class="eyebrow">${systems.slice(1).filter(s=>belongs(r,s)).join(' · ')} / ${r.region}</div><h2>${esc(r.name)}</h2></div><button id="mark"></button></div>
 ${diagrams}<div class="keyline" id="subparts" hidden></div><p class="muted" id="help"></p>
 <div class="facts">${fact(r.origin?'Action':'Main function',r.role)}${fact(r.origin?'Attachment path':'How to recognize it',r.tip)}
 ${r.origin?fact('Origin',r.origin)+fact('Insertion',r.insertion)+fact('Motor supply',r.nerve):''}
 ${fact('Orientation',r.orientation)}
 <section><h3 class="paw">Nearby in this model</h3><div class="actions">${peers.map(p=>`<button data-peer="${p.idx}">${esc(p.name)}</button>`).join('')}</div><small>By center distance in this view. Proximity does not imply contact.</small></section>
 <section><h3 class="paw">Recall</h3><details><summary>What does this structure do?</summary><p>${esc(r.role)}</p></details>
 <button id="practice">Practice this system</button></section></div>
 <div class="footlinks"><a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/${references[r.name]||chapter}" target="_blank" rel="noopener">Anatomy reference</a>
 <a href="${r.scene==='female'?'https://github.com/MervinR07/open-anatomy-3d':r.scene==='body'?'https://github.com/authorOd/3d-anatomy-atlas/tree/main/packages/data/releases/1.2.0':'https://humanatlas.io/3d-reference-library'}" target="_blank" rel="noopener">Model source</a>
 <img src="<!--FOOTER_CAT-->" width="112" height="112" alt=""></div></div>`;
 const marked=()=>{$('mark').textContent=learned.has(r.id)?'✓ Studied':'Mark studied';stats()};
 marked();$('mark').onclick=()=>{if(learned.has(r.id))learned.delete(r.id);else learned.add(r.id);save('learned',[...learned]);if(learned.has(r.id))window.PolymathTree?.earn('body:'+r.id);marked()};
 $('card').querySelectorAll('[data-peer]').forEach(b=>b.onclick=()=>go(all[b.dataset.peer]));
 $('practice').onclick=()=>{$('mode').value='label';selectSystem(r.system)};
 window.PolymathTree?.profile('body:'+r.id,$('card').querySelector('.section-head'),true);
 mount(r,'profile');
}
// Project the requested structure alone, then remove only layers hiding it.
// All remaining objects compete in the same depth buffer during the exercise.
function peelForPick(active,focus,r){
 const shade=()=>0xffffff,W=176,H=224;
 const single=paint(W,H,[r],focus,{},shade).hit;
 const pixels=[];single.forEach((id,i)=>{if(id===r.idx)pixels.push(i)});
 for(let iteration=0;iteration<14&&active.length>2;iteration++){
  const stack=paint(W,H,active,focus,{},shade).hit,counts=new Map();
  for(const i of pixels)counts.set(stack[i],(counts.get(stack[i])||0)+1);
  if((counts.get(r.idx)||0)>=Math.min(pixels.length*.4,120))break;
  counts.delete(r.idx);
  const top=[...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a))[0];
  if(top===undefined)break;
  active=active.filter(x=>x.idx!==top);
 }
 return active;
}
function mount(r,kind,onPick){
 const canvas=$('model'),ctx=canvas.getContext('2d');
 const same=rows.filter(t=>t.scene===r.scene);
 const female=r.scene==='female';
 const details=female?[]:all.filter(t=>t.parent===r.name);
 let part=null,free=false,freeFrame,savedProfile;
 const overview=kind==='profile'&&r.name==='Heart';
 const group=t=>t.system==='Skeletal'?'Bones':t.system==='Muscular'?'Muscles':t.system==='Integumentary'?'Surface':'Organs';
 let scope=kind==='shape'?'Isolated':kind==='find'?'System':(overview||female&&kind==='profile'&&r.name==='Skin')?'Full':'Regional',labels=kind==='profile',pan=false;
 let selected=new Set([group(r)]);
 if(overview)selected.add('Muscles');
 if(female&&group(r)!=='Surface'){selected.add('Bones');if(group(r)!=='Muscles')selected.add('Organs')}
 if(group(r)==='Surface')selected.add('Organs');
 if(group(r)!=='Bones'&&r.scene==='body')selected.add('Bones');
 let pose={},hidden=[],hit,w,h,active=[],focus,drag,queued,hover=-1;
 const views=['Regional','Full','Isolated','System'];
 function reset(){
  pose={yaw:0,pitch:0,zoom:1,x:0,y:0};pan=false;hidden=[];
  if(kind==='shape'&&session?.rotate)pose.yaw=session.angle;
  $('atlas').querySelector('[data-view=pan]').setAttribute('aria-pressed','false');
 }
 function refresh(){
  const solo=scope==='Isolated';
  active=solo?[r]:same.filter(t=>!hidden.includes(t)&&(scope==='System'?t.system===r.system:selected.has(group(t))));
  if(kind!=='profile'&&!active.includes(r))active.push(r);
  if(!female && !solo && active.some(t=>t.system==='Skeletal'))active.push(cartilage);
  if(part)active=details;
  // An opaque surface masks deeper layers, including their labels and hit targets.
  const skin=kind==='profile'&&active.find(t=>group(t)==='Surface');
  if(skin)active=!free&&r!==skin&&active.includes(r)?[skin,r]:[skin];
  if(kind==='find'){
   // Limit the exercise to the region, removing overlying structures when necessary.
   active=active.filter(t=>t.region===r.region&&t!==cartilage);
   if(active.length<2)active=same.filter(t=>t.system===r.system&&t!==cartilage);
   if(active.length<2)active=same.filter(t=>t.region===r.region&&t!==cartilage);
   if(active.length<2)active=[r,...same.filter(t=>t.system==='Skeletal')];
   focus=frame(active);
   // Keep broad regions navigable while giving tiny bones a usable hit area.
   const targetSize=Math.max(...frame([r]).span);
   if(Math.max(...focus.span)>targetSize*10){
    const len=Math.max(targetSize*6,.045);
    focus={center:r.center.map((x,i)=>x+(focus.center[i]-x)*Math.min(.25,len*.16/(Math.abs(focus.center[i]-x)||1))),span:[len,len,len]};
   }
   active=peelForPick(active,focus,r);
  }else if(free)focus=freeFrame;
  else if(scope==='System'||scope==='Full')focus=frame(scope==='Full'?same:active);
  else{
   focus=frame([r]);
   if(!solo){
    const len=Math.max(...focus.span),size=Math.max(.028,len*1.85);
    focus.span=[size,size,size];
   }
  }
  if(kind==='find'){
   $('layers').innerHTML='<button id="peel">Hide outer layer</button><small id="peel-note"></small>';
   $('peel').onclick=()=>{
    const sizes=new Map();
    for(const id of hit)if(id>=0&&id!==r.idx)sizes.set(id,(sizes.get(id)||0)+1);
    const id=[...sizes.keys()].sort((a,b)=>sizes.get(b)-sizes.get(a))[0];
    if(id===undefined||active.length<=2){$('peel-note').textContent='Try another angle.';return}
    active=active.filter(t=>t.idx!==id);draw();
    $('peel-note').textContent='Hidden · '+all[id].name;
   };
  }
  if(kind==='shape'||kind==='blank'||kind==='label'){
   $('layers').innerHTML='<button id="context">'+(scope==='Full'?'Close-up':'Show location')+'</button>';
   $('context').onclick=()=>{scope=scope==='Full'?(kind==='shape'?'Isolated':'Regional'):'Full';reset();pose.yaw=0;refresh()};
  }
  if(kind==='profile'){
   $('layers').innerHTML=`<button id="free-explore" aria-pressed="${free}">${free?'Back to profile':'Free Explore'}</button>`+
   (free?'<button data-fit>Fit body</button>':'')+(free?[]:views).map(v=>`<button data-scope="${v}" aria-pressed="${v===scope}">${v==='Full'&&!female&&r.scene!=='body'?'All in view':v}</button>`).join('')+
    `<button data-label aria-pressed="${labels}">Labels</button>`+
   ((female||r.scene==='body')&&!solo&&scope!=='System'?'<fieldset class="layer-box"><legend>Anatomical layers</legend>'+['Organs','Bones','Muscles','Surface'].map(v=>`<button data-layer="${v}" aria-pressed="${selected.has(v)&&(v==='Surface'||!skin)}">${v==='Bones'?'Skeleton':v}</button>`).join('')+'</fieldset>':'');
   $('layers').onclick=e=>{
    const b=e.target;
    if(b.id==='free-explore'){
     if(free){
      free=false;hover=-1;drag=null;
      ({scope,part,labels,pan,pose,hidden,selected}=savedProfile);
      $('count').textContent=savedProfile.count;
      $('structure').selectedIndex=savedProfile.index;
      $('card').querySelector('h2').textContent=r.name;
      for(const [el,wasHidden] of savedProfile.visibility)el.hidden=wasHidden;
      $('atlas').querySelector('[data-view=pan]').setAttribute('aria-pressed',String(pan));
      savedProfile=null;
      refresh();return;
     }
     const visibility=Array.from($('card').querySelectorAll('.eyebrow,#mark,.facts,#subparts'),el=>[el,el.hidden]);
     savedProfile={scope,part,labels,pan,pose:{...pose},hidden:[...hidden],selected:new Set(selected),
      count:$('count').textContent,index:$('structure').selectedIndex,visibility};
     free=true;freeFrame=focus;part=null;hover=-1;scope='Free';
     $('structure').selectedIndex=-1;
     $('count').textContent='Free Explore · '+sceneName[r.scene];
     $('card').querySelector('h2').textContent='Free Explore';
     for(const [el] of visibility)el.hidden=true;
    }
    else if(b.hasAttribute('data-fit')){freeFrame=frame(same);reset()}
    else if(b.dataset.scope){part=null;scope=b.dataset.scope;reset()}
    else if(b.dataset.layer){
     const k=b.dataset.layer;
     if(k!=='Surface'&&selected.has('Surface')){selected.clear();selected.add(k)}
     else if(selected.has(k))selected.delete(k);
     else selected.add(k);
    }
    else if(b.hasAttribute('data-label'))labels=!labels;else return;
    refresh();
   };
   $('help').textContent=!active.length?'All layers hidden. Select a layer to show it.':skin&&!solo&&scope!=='System'?'Choose an internal layer to see inside, or turn off Surface to restore the previous layers.':free?'Drag to rotate. Tap a structure to see its name. Choose a profile above to study it.':(solo?'Isolated model. ':!active.includes(r)?`Turn on ${group(r)} to see ${r.name}. `:'Teal overlay shows the selected structure through surrounding tissue. ')+ 'Drag to rotate, tap a structure to open it. Left and right refer to the person shown.';
  }
  if(kind==='profile'&&!free&&details.length){
   $('subparts').hidden=false;
   $('subparts').innerHTML='<strong>Explore parts</strong> '+[r,...details].map(t=>'<button data-part="'+t.idx+'" aria-pressed="'+((part||r)===t)+'">'+(t===r?'Whole':esc(t.name))+'</button>').join('')+(part?'<div class="part-note">'+esc(part.role)+'</div>':'');
   $('subparts').onclick=e=>{if(!e.target.dataset.part)return;const t=all[e.target.dataset.part];part=t===r?null:t;scope='Isolated';reset();refresh()};
  }
  draw()
 }
 function draw(){
  if(!canvas.isConnected)return;
  const ratio=Math.min(devicePixelRatio||1,1.6);
  w=canvas.width=Math.round(canvas.clientWidth*ratio);h=canvas.height=Math.round(canvas.clientHeight*ratio);
  if(!w||!h)return;
  const isolated=scope==='Isolated'&&!part;
  const highlight=!isolated&&!free&&(kind!=='find'||session?.answered),target=part||r;
  const result=paint(w,h,active,focus,pose,t=>t===target&&highlight?0x36d6cb:!isolated&&t.idx===hover&&kind==='profile'?0xf3bc73:kind==='find'?palette[t.system]:t===cartilage?0x68899c:t.system==='Detail'?0xbb8582:t.system==='Skeletal'?0x989b9d:t.system==='Muscular'?0xb86861:palette[t.system],highlight&&active.includes(target)?target:null);
  hit=result.hit;ctx.putImageData(new ImageData(result.out,w,h),0,0);
  const deg=Math.round((pose.yaw*180/Math.PI%360+360)%360);
  $('direction').textContent=(deg===0?'Anterior':deg===180?'Posterior':deg===90?'Right side':deg===270?'Left side':deg+'°')+(Math.abs(pose.pitch)>.01?' · tilted':'');
  $('scene').textContent=sceneName[r.scene];
  if(kind==='find'&&!highlight&&!hit.includes(r.idx))$('peel-note').textContent='Target obscured. Rotate or hide a layer.';
  else if(kind==='find'&&$('peel-note').textContent.startsWith('Target obscured'))$('peel-note').textContent='';
  if(labels)drawLabels(ctx,w,h,hit,ratio,free?-1:r.idx,hover);
 }
 function schedule(){if(!queued)queued=requestAnimationFrame(()=>{queued=null;draw()})}
 function command(k){
  if(k==='reset'){if(free)freeFrame=frame(same);else if(kind==='profile')selected.add(group(r));reset();refresh();return}
  if(k==='pan'){pan=!pan;$('atlas').querySelector('[data-view=pan]').setAttribute('aria-pressed',pan)}
  if(['front','back','side'].includes(k)){pose.yaw={front:0,back:Math.PI,side:Math.PI/2}[k];pose.pitch=pose.x=pose.y=0}
  if(k==='plus'||k==='minus')pose.zoom=Math.max(.3,Math.min(50,pose.zoom*(k==='plus'?1.4:1/1.4)));
  if(k==='expand'){
   if(document.fullscreenElement)document.exitFullscreen();
   else if($('atlas').requestFullscreen)$('atlas').requestFullscreen().catch(()=>canvas.classList.toggle('large'));
   else canvas.classList.toggle('large');
  }
  schedule()
 }
 $('atlas').querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>command(b.dataset.view));
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'].includes(e.key))return;
  e.preventDefault();
  if(e.key.startsWith('Arrow')){pose.yaw+=(e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0);pose.pitch+=e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0;schedule()}
  else command(e.key==='-'?'minus':'plus');
 };
 const pick=e=>{const a=canvas.getBoundingClientRect();return hit?.[Math.floor((e.clientY-a.top)*h/a.height)*w+Math.floor((e.clientX-a.left)*w/a.width)]??-1};
 canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,p:{...pose},moved:false};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{
  if(!drag){if(kind==='profile'&&e.pointerType==='mouse'&&hover!==pick(e)){hover=pick(e);schedule()}return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.abs(dx)+Math.abs(dy)>5)drag.moved=true;
  if(!drag.moved)return;
  if(pan||e.shiftKey){pose.x=drag.p.x+dx/canvas.clientWidth;pose.y=drag.p.y+dy/canvas.clientHeight}
  else{pose.yaw=drag.p.yaw+dx*.012;pose.pitch=drag.p.pitch+dy*.012}
  schedule();
 };
 canvas.onpointerleave=()=>{if(hover!==-1){hover=-1;schedule()}};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
  const t=all[pick(e)],tap=drag&&!drag.moved;drag=null;
  if(!tap)return;
  if(free){$('help').textContent=t?t.name:'Drag to rotate. Tap a structure to see its name.';return}
  if(!t)return;
  if(t===cartilage)return;
  if(t.parent){part=t;refresh();return}
  if(kind==='profile'&&t!==r){if(document.fullscreenElement)document.exitFullscreen();go(t)}
  else if(kind==='find')onPick(t);
 };
 reset();refresh();
 view={draw,schedule,canvas,refresh,get hit(){return hit}};
}
window.addEventListener('resize',()=>view?.schedule());
document.addEventListener('fullscreenchange',()=>view?.schedule());

function drawLabels(ctx,w,h,hit,dpr,selected,hover){
 // Choose a point that actually belongs to a visible triangle, near the centroid.
 const totals=new Map();
 for(let k=0;k<hit.length;k+=2){
  const id=hit[k];if(id<0)continue;
  if(!totals.has(id))totals.set(id,{id,n:0,x:0,y:0,d:Infinity});
  const a=totals.get(id);a.n++;a.x+=k%w;a.y+=Math.floor(k/w);
 }
 const chosen=[...totals.values()].sort((a,b)=>(b.id===selected)-(a.id===selected)||(b.id===hover)-(a.id===hover)||b.n-a.n).slice(0,w/dpr<510?3:7);
 for(const a of chosen){a.x/=a.n;a.y/=a.n}
 const targets=new Map(chosen.map(a=>[a.id,a]));
 for(let k=0;k<hit.length;k+=2){
  const a=targets.get(hit[k]);if(!a)continue;
  const x=k%w,y=Math.floor(k/w),d=(x-a.x)**2+(y-a.y)**2;
  if(d<a.d){a.d=d;a.px=x;a.py=y}
 }
 ctx.font='600 '+(w/dpr<510?11:13)*dpr+'px Literata, Georgia, serif';
 const placed=[];
 for(const a of chosen){
  const text=all[a.id].name,tw=Math.min(ctx.measureText(text).width+16*dpr,w*.46),th=26*dpr;
  const left=a.px<w/2,x=left?9*dpr:w-tw-9*dpr;
  let y=Math.max(th,Math.min(h-th,a.py));
  if(Math.abs(a.px-(x+tw/2))<tw/2+12*dpr)y+=a.py<h/2?th*2:-th*2;
  for(let i=0;i<12&&placed.some(t=>Math.abs(t[1]-y)<th+4*dpr&&t[0]===left);i++)y+=a.py<h/2?th+6*dpr:-th-6*dpr;
  if(y<th/2||y>h-th/2)continue;
  placed.push([left,y]);
  const col=a.id===selected?'#8df8e6':'#f1e8d2';
  ctx.strokeStyle=col;ctx.lineWidth=dpr;ctx.beginPath();ctx.moveTo(a.px,a.py);ctx.lineTo(left?x+tw:x,y);ctx.stroke();
  ctx.beginPath();ctx.arc(a.px,a.py,3*dpr,0,7);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='#123';ctx.stroke();
  ctx.fillStyle='#141b20ed';ctx.beginPath();ctx.roundRect(x,y-th/2,tw,th,5*dpr);ctx.fill();
  ctx.fillStyle=col;ctx.textBaseline='middle';ctx.fillText(text,x+8*dpr,y,tw-16*dpr);
 }
}
let answerStart=null,answerInterval;
const names={label:'Diagram → name',shape:'Isolated shape',role:'Function → structure',function:'Structure → function',system:'Body system',neighbor:'Nearby structures',action:'Muscle action',attachment:'Muscle attachments',nerve:'Motor nerve',find:'Locate on body',mixed:'Gauntlet'};
const muscles=['action','nerve','attachment'];
const eligible=(t,k)=>k==='action'?t.system==='Muscular':!muscles.includes(k)||!!t.origin;
function setup(){
 const k=mode(),title=names[k];
 const valid=pool.filter(t=>eligible(t,k));
 $('card').innerHTML=`<div class="sheet quiz-start"><h2>Quiz: ${title} ${k==='mixed'?'<img alt="" src="'+goldPaw+'">':''}</h2>
 <p>${valid.length} eligible structures · ${system}</p>
 ${k==='mixed'?'<fieldset id="mix"><legend>Choose quizzes</legend>'+Object.keys(names).filter(m=>!['mixed','find'].includes(m)&&!$('mode').querySelector(`[value="${m}"]`).disabled).map(m=>'<label><input type="checkbox" value="'+m+'" checked> '+names[m]+'</label>').join('')+'</fieldset>':''}
 ${k==='find'?'<p>Tap the named structure in a 3D system view. Rotate, pan or zoom for a better angle.</p>':`<label class="field">Quiz format<select id="format"><option value="choice">Multiple choice</option>${['function','neighbor','attachment','mixed'].includes(k)?'':'<option value="typed">Written answer</option>'}</select></label>`}
 ${['shape','mixed'].includes(k)?'<label><input type="checkbox" id="rotate"> Randomly rotate isolated shapes</label>':''}
 <p class="muted">${!valid.length?'Choose a region with muscles.':'Three lives · 25 base points · +10% every five correct answers, up to +200%. Choices appear after 3 seconds.'}</p>
 <button class="accent" id="begin" ${valid.length?'':'disabled'}>Start quiz</button>
 <img class="quiz-start-cat" src="${defaultCatIcon}" alt=""></div>`;
 $('begin').onclick=()=>{
  const types=k==='mixed'?[...$('mix').querySelectorAll(':checked')].map(i=>i.value):[k];
  const deck=shuffle(valid.filter(t=>types.some(m=>eligible(t,m))));
  if(!deck.length){$('notice').textContent='Choose at least one quiz with eligible structures.';return}
  $('notice').textContent='';
  session={types,deck,n:0,correct:0,typed:$('format')?.value==='typed',rotate:$('rotate')?.checked};
  quizStrikes=quizStreak=0;quizPointTenths=0n;resetEarthLives();updateQuizScore();
  $('quiz-strikes').setAttribute('aria-label','3 lives left');
  $('quiz-scoreboard').hidden=false;
  round();
 };
}
function stop(){
 clearTimeout(pending);clearInterval(clock);resetAnswerTimer();session=null;view=null;
 $('quiz-scoreboard').hidden=true;$('notice').textContent='';
}
$('end-quiz').onclick=()=>summary(false);
function summary(lost){
 if(!session)return;
 const score=formatPoints(quizPointTenths),count=session.correct;
 const best=Math.max(Number(read('best',0)),Number(quizPointTenths)/10);save('best',best);
 stop();$('card').innerHTML=`<div class="sheet quiz-start"><h2>${lost?'Game over':'Quiz summary'}</h2><p>${count} correct · ${score} points</p><p>Best score · ${best.toLocaleString()}</p><button id="again">Quiz setup</button> <button id="study">Back to profiles</button></div>`;
 $('again').onclick=render;$('study').onclick=()=>{$('mode').value='study';render()};
}
function showQuizLoss(){
 clearTimeout(pending);
 pending=setTimeout(()=>summary(true),earthBlastDuration+100);
}
function answerForm(){return '<form id="entry"><input id="answer" aria-label="Your answer" placeholder="Your answer" required autocomplete="off"><button>Check</button></form>'}
function sameAnswer(r,input,expected){
 const n=norm(input);
 if(!n)return false;
 if(r.name===expected&&/ (arteries|glands|nerves|tubes|membranes|vesicles|nodes|tonsils)$|^(Eyes|Ureters|Ovaries)$/.test(r.name)&&norm(r.name.replace(/ies$/,'y').replace(/s$/,''))===n)return true;
 if(expected===r.name&&r.name.match(/^[CTL]\d+ · /)&&norm(r.name.split(' · ')[1])===n&&['atlas','axis'].includes(n))return true;
 if(['role','action'].includes(session?.kind)&&rows.some(t=>t.role===r.role&&norm(t.name)===n))return true;
 return [expected,...(expected===r.name?[r.alias,r.name.split(' · ')[0].match(/^[CTL]\d+$/)?.[0]]:[])].filter(Boolean).some(x=>norm(x)===n);
}
function round(){
 if(session.n>=session.deck.length){summary(false);return}
 const r=session.deck[session.n++];
 const k=sample(session.types.filter(m=>eligible(r,m)));
 session.kind=k;session.angle=Math.random()*Math.PI*2;session.answered=false;
 resetAnswerTimer();quizAttemptScored=false;scoreboardCat.src=defaultCatIcon;
 const prompt={label:'Which structure is highlighted?',shape:'Identify this isolated structure.',role:r.role,action:r.role,function:'What does the '+r.name+' do?',system:'Which system includes '+r.name+'?',nerve:'Which motor supply serves '+r.name+'?',attachment:'Which attachment path belongs to '+r.name+'?',neighbor:'Which structure is near '+r.name+' in this model?',find:'Locate '+r.name};
 const neighbors=near(r);
 const answer=k==='function'?r.role:k==='nerve'?r.nerve:k==='attachment'?r.tip:k==='system'?r.system:k==='neighbor'?neighbors[0].name:r.name;
 const diagram=['shape','label','find'].includes(k);
 let choices=rows.filter(t=>t!==r&&t.role!==r.role).map(t=>t.name);
 if(diagram)choices=shuffle(rows.filter(t=>t!==r&&t.system===r.system).map(t=>t.name)).concat(shuffle(rows.map(t=>t.name)));
 else if(k==='function')choices=rows.filter(t=>t.system!==r.system).map(t=>t.role);
 else if(k==='system')choices=systems.slice(1).filter(s=>!belongs(r,s));
 else if(k==='neighbor')choices=rows.filter(t=>t.region!==r.region&&!neighbors.includes(t)&&t!==r).map(t=>t.name);
 else if(k==='nerve')choices=all.filter(t=>t.nerve&&t.nerve!==r.nerve).map(t=>t.nerve);
 else if(k==='attachment')choices=all.filter(t=>t.origin&&t.id!==r.id).map(t=>t.tip);
 if(!diagram)choices=shuffle(choices);
 const options=shuffle([answer,...[...new Set(choices.filter(n=>n!==answer))].slice(0,3)]);
 $('card').innerHTML=`<div class="sheet"><div class="eyebrow">${names[k]} · ${session.n} / ${session.deck.length}</div><h2>${esc(prompt[k])}</h2>
 ${diagram?diagrams:''}${k==='find'?'<p>Drag to rotate. Tap the visible surface to answer.</p>':session.typed?answerForm():'<p id="wait" role="status">Choices appear in 3 seconds…</p><div id="choices" hidden>'+options.map((x,i)=>'<button>'+String.fromCharCode(65+i)+'. '+esc(x)+'</button>').join('')+'</div>'}
 <div role="status" id="feedback"></div><div class="actions"><button id="show">Reveal</button><button id="advance">Skip</button></div></div>`;
 function finish(value,reveal=false){
  if(!session||session.answered)return;
  session.answered=true;clearTimeout(pending);
  const ok=!reveal&&sameAnswer(r,value,answer);
  if(reveal)resetAnswerTimer();else scoreQuizAnswer(ok);
  if(ok){session.correct++;window.PolymathTree?.earn('body:'+r.id,'recall')}
  if($('wait'))$('wait').hidden=true;
  if($('entry'))$('entry').hidden=true;
  if($('choices')){
   $('choices').hidden=false;
   [...$('choices').children].forEach((b,i)=>{b.disabled=true;b.className=options[i]===answer?'good':options[i]===value?'bad':''});
  }
  if(k==='find'){view.draw();$('layers').hidden=true;if(document.fullscreenElement)document.exitFullscreen()}
  $('feedback').innerHTML=`<strong>${reveal?'Revealed':ok?'Correct!':'Not quite'} · ${esc(answer)}</strong><p>${esc(r.name)} · ${esc(r.tip)}</p>`;
  $('advance').textContent='Next →';$('advance').className='accent';
  $('show').textContent='Full profile';$('show').onclick=()=>{$('mode').value='study';go(r)};
  if(quizStrikes===3){$('advance').disabled=true;$('show').disabled=true}
 }
 if(diagram)mount(r,k,t=>finish(t.name));
 if($('choices')){
  [...$('choices').children].forEach((b,i)=>b.onclick=()=>finish(options[i]));
  pending=setTimeout(()=>{$('wait').hidden=true;$('choices').hidden=false;startAnswerTimer()},3000)
 }else if($('entry'))$('entry').onsubmit=e=>{e.preventDefault();finish($('answer').value)};
 $('show').onclick=()=>finish('',true);$('advance').onclick=()=>{clearTimeout(pending);round()};
}

function blankRound(){
 const s=session,done=new Set(s.history.map(x=>x.id)),remaining=s.deck.filter(r=>!done.has(r.id));
 const r=remaining[s.skipped%remaining.length];
 const records=s.history.filter(x=>s.deck.some(t=>t.id===x.id));
 $('card').innerHTML=`<div class="sheet"><div class="section-head"><h2>Blank anatomy</h2><button id="leave">End challenge</button></div>
 <div class="section-head"><span>${records.length} / ${s.deck.length} identified · ${records.filter(t=>t.reveal).length} revealed</span><button id="sequence">Sequence</button></div>
 ${r?'<h3>Name the teal structure · <span id="elapsed"></span></h3>'+diagrams+answerForm()+'<div id="feedback" role="status"></div><div class="actions"><button id="skip">Skip</button><button id="reveal">Reveal</button></div>':'<p>All structures in this selection are complete.</p>'}
 <button style="margin-top:20px" id="restart">Restart this selection</button>
 <dialog id="blank-history"><button id="close">Close</button><h2>Answer sequence</h2><p>Timer paused</p><ol>${records.map(x=>'<li>'+esc(x.name)+' · '+(x.reveal?'Revealed':'Recalled')+' · '+(x.ms/1000).toFixed(1)+'s</li>').join('')}</ol></dialog></div>`;
 $('leave').onclick=render;
 $('restart').onclick=()=>{if(confirm('Clear progress for this selection?')){s.history=s.history.filter(x=>!s.deck.some(t=>t.id===x.id));save('sequence',s.history);blankRound()}};
 const dialog=$('blank-history');
 s.times??={};let since=performance.now(),finished=!r;
 const spent=()=>r?(s.times[r.id]||0)+(since===null?0:performance.now()-since):0;
 function pause(){if(!finished&&since!==null){s.times[r.id]=spent();since=null;$('elapsed').textContent=(spent()/1000).toFixed(1)+'s'}}
 function resume(){if(!finished&&since===null&&!document.hidden&&!dialog.open)since=performance.now()}
 s.sync=()=>document.hidden?pause():resume();
 $('sequence').onclick=()=>{pause();dialog.showModal()};
 $('close').onclick=()=>dialog.close();dialog.onclose=resume;
 clearInterval(clock);
 if(!r)return;
 mount(r,'blank');
 $('elapsed').textContent=(spent()/1000).toFixed(1)+'s';
 clock=setInterval(()=>{$('elapsed').textContent=(spent()/1000).toFixed(1)+'s'},100);
 function complete(reveal){
  if(finished)return;
  pause();finished=true;clearInterval(clock);
  if(!reveal)window.PolymathTree?.earn('body:'+r.id,'recall');
  s.history.push({id:r.id,name:r.name,ms:s.times[r.id],reveal});save('sequence',s.history);
  $('entry').hidden=$('reveal').hidden=true;$('skip').textContent='Next →';
  $('feedback').innerHTML='<strong>'+(reveal?'Revealed':'Correct!')+' · '+esc(r.name)+'</strong><p>'+esc(r.role)+'</p>';
 }
 $('entry').onsubmit=e=>{e.preventDefault();if(sameAnswer(r,$('answer').value,r.name))complete(false);else $('feedback').textContent='Try again. '+r.region+' · '+r.system};
 $('reveal').onclick=()=>complete(true);
 $('skip').onclick=()=>{if(!finished){pause();s.skipped++}blankRound()};
}
document.addEventListener('visibilitychange',()=>session?.sync?.());
function init(){
 const attach=(meshes,scene)=>meshes.map(m=>({...rows.find(t=>t.id===m.id),...m,scene}));
 const female=attach(adultMeshes,'female');
 rows.push(...female);
 unpack(rows,Uint8Array.from(atob(meshData),c=>c.charCodeAt(0)).buffer);
 all=rows.slice();cartilage=all.find(r=>r.system==='Support');
 rows.splice(rows.indexOf(cartilage));
 const library=rows.slice();
 for(const r of [...library,...female]){
  const side=r.name.match(/^(Left|Right) (.+)$/);
  r.alias=side&&common[side[2]]?side[1]+' '+common[side[2]]:aliases[r.id];
  r.search=norm([r.name,r.system,r.region,r.alias,...r.keys.map(x=>x.split('.').pop().replaceAll('_',' '))].join(' '));
  r.orientation=(r.alias?'Also called '+r.alias+'. ':'')+(side?'The '+side[1].toLowerCase()+' side of the body appears on your '+(side[1]==='Left'?'right':'left')+' in the front view.':r.scene==='pelvic'?'This female pelvic view is separate from the male reference.':r.scene==='bowel'?'This view shows the intestinal tract in its own reference frame.':r.origin&&r.name!=='Diaphragm'?'Both sides are shown together. Rotate the model to check the attachment path.':'In the front view the subject’s right is on your left.');
 }
 function switchModel(){
 const model=$('reference').value,isFemale=model==='female';
 const subset=isFemale?female:model==='male'?library.filter(t=>t.scene!=='pelvic'):library;
 rows.splice(0,rows.length,...subset);
 $('coverage').textContent=isFemale?`${female.length} structures and groups · Adapted teaching model. Some bones and muscles are grouped. Choose Surface for the outer view.`:model==='male'?'Adult male model with separate intestinal detail.':'Browse all structures or choose a model to focus your practice.';
 $('search').placeholder=isFemale?'Heart, uterus, quadriceps…':'Heart, femur, C1…';
 for(const b of $('shortcuts').querySelectorAll('[data-quick]'))b.hidden=!rows.some(t=>belongs(t,b.dataset.quick));
 $('region').innerHTML=opts(['All regions',...new Set(rows.map(r=>r.region))]);
 $('systems').innerHTML=systems.filter(s=>rows.some(t=>belongs(t,s))).map(s=>`<button data-s="${s}">${s}<small>${rows.filter(t=>belongs(t,s)).length}</small></button>`).join('');
 system='Full body';$('search').value='';
 updatePool(isFemale?female.find(t=>t.id==='heart'):rows.find(t=>t.id===current?.id));
 }
 $('reference').onchange=switchModel;
 $('systems').onclick=e=>{const b=e.target.closest('button');if(b)selectSystem(b.dataset.s)};
 $('structure').onchange=e=>{pos=Number(e.target.value);render()};
 $('prev').onclick=()=>{pos=(pos+pool.length-1)%pool.length;render()};
 $('next').onclick=()=>{pos=(pos+1)%pool.length;render()};
 $('random').onclick=()=>go(sample(pool.filter(t=>t!==current)));
 $('shortcuts').onclick=e=>{
  const s=e.target.dataset.quick;
  if(!s)return;
  system=s;$('region').selectedIndex=0;$('search').value='';updatePool(null,true);$('card').scrollIntoView({block:'start'});
 };
 $('mode').onchange=render;$('region').onchange=()=>updatePool();
 $('search').oninput=()=>updatePool();
 switchModel();
}
init();
