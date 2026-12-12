const waterAnswers=(()=>{
  const aliases={
    'Pacific Ocean':['north pacific','south pacific'],'Atlantic Ocean':['north atlantic','south atlantic'],
    'Southern Ocean':['antarctic ocean'],'Gulf of Mexico':['gulf of america'],
    'Persian Gulf':['arabian gulf'],'Sea of Japan':['east sea'],'Laccadive Sea':['lakshadweep sea'],
    'Celebes Sea':['sulawesi sea'],'Lake Malawi':['lake nyasa'],'Lake Victoria':['nyanza'],
    'Yellow River':['huang he'],'Yangtze River':['chang jiang'],'Amazon River':['amazonas'],
    'Ganges River':['ganga'],'St. Lawrence River':['saint lawrence'],'Irrawaddy River':['ayeyarwady'],
    'Ceram Sea':['seram'],'Molucca Sea':['molukka'],'Sea of Marmara':['marmara sea'],
    'Seto Inland Sea':['seto naikai','inland sea'],'Bohol Sea':['mindanao sea'],
    'Bosporus':['bosphorus'],'Bab-el-Mandeb':['bab al mandab']
  };
  const normalize=s=>normalizeSearch(s).replace(/^saint /,'st ').replace(/^the /,'').replace(/^(sea|gulf|bay|strait) of |^(lake|river) | (ocean|sea|lake|river|gulf|bay|strait|channel)$/g,'').replace(/ /g,'');
  const answers=row=>[row.name,...(aliases[row.name]||[])].map(normalize);
  return {answers,normalize};
})();
;(()=>{
  const el=id=>$('water-'+id),panel=el('challenge'),svg=el('map'),scroll=el('scroll');
  const region=el('region'),kind=el('kind'),input=el('answer'),feedback=el('feedback');
  const solved=new Map(),world=WATER_TARGETS.World;
  const {answers,normalize}=waterAnswers;
  for(const name of Object.keys(WATER_TARGETS))region.add(new Option(name,name));
  for(const type of [...new Set(world.map(r=>r.kind))].sort())kind.add(new Option(type[0].toUpperCase()+type.slice(1)+'s',type));
  let rows=[],selected=null,last='',zoom=1,scale=1,layout,undo=null;
  // Aim for a readable area around small targets, without cropping entire oceans.
  let preferredZoom=null;
  function focusTarget(){
    if(!selected){zoom=1;return}
    if(!el('auto').checked)return;
    if(preferredZoom){zoom=preferredZoom;return}
    const coords=selected.path.match(/-?[0-9.]+,-?[0-9.]+/g);
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    for(const pair of coords){
      const [x,y]=pair.split(',').map(Number);
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    const extent=Math.max((right-left)/layout.width,(bottom-top)/layout.layoutHeight);
    zoom=Math.max(1,Math.min(scroll.clientWidth<500?8:5,.62/extent));
  }
  const sequence=createAnswerSequence({
    panel,button:el('sequence'),title:'Bodies of water',total:world.length,
    current:()=>selected?.name,ids:()=>rows.map(r=>r.name),
    entry:name=>({name,kind:world.find(r=>r.name===name).kind})
  });
  function pin(){
    el('pin').hidden=!last||!el('last').checked;
    el('pin').textContent=last;
  }
  function draw(){
    if(!panel.open||!layout||!scroll.clientWidth)return;
    const green=el('colors').value==='green',highlight=green?'#ff4c54':'#fff';
    scale=zoom*Math.min((scroll.clientWidth-4)/layout.width,(scroll.clientHeight-4)/layout.layoutHeight);
    const w=layout.width*scale,h=layout.layoutHeight*scale;
    const padX=el('auto').checked&&zoom>1?scroll.clientWidth/2:Math.max(0,(scroll.clientWidth-w)/2);
    const padY=el('auto').checked&&zoom>1?scroll.clientHeight/2:Math.max(0,(scroll.clientHeight-h)/2);
    svg.setAttribute('width',w+2*padX);
    svg.setAttribute('height',h+2*padY);
    const shape=(r,color,active)=>`<path d="${r.path}" fill="${r.kind==='river'?'none':color}" fill-rule="evenodd" fill-opacity="${active?.45:.18}" stroke="${color}" stroke-width="${r.kind==='river'?(active?3:1.6):1}" vector-effect="non-scaling-stroke"/>`;
    const land=layout.features.map(f=>`<path d="${f.path}" fill="${green?'#477e61':challengePalette[challengePrimary[f.iso]]||'#66767b'}" fill-rule="evenodd" stroke="#11212b" stroke-width=".65" vector-effect="non-scaling-stroke"/>`).join('');
    const sx=x=>padX+(x-layout.left)*scale,sy=y=>padY+(y-layout.top)*scale;
    const colors=r=>r===selected?highlight:solved.has(r.name)?solved.get(r.name)?'#62efae':'#ffd062':'#6bd8fa';
    // Mask marine areas with the coastline, keeping inland waters above land.
    const visible=rows.filter(r=>solved.has(r.name));
    if(selected)visible.push(selected);
    const paths=inland=>visible.filter(r=>['river','lake'].includes(r.kind)===inland)
      .map(r=>shape(r,colors(r),r===selected)).join('');
    const labels=[],occupied=[];
    const markers=rows.map(r=>({x:sx(r.x),y:sy(r.y),radius:r===selected?15:5}));
    function label(x,y,name){
      const length=name.length*8+8;
      if(length>w+2*padX-6||y<14)return;
      const left=Math.max(3,Math.min(w+2*padX-length,x-length/2));
      if(markers.some(m=>m.x+m.radius>left&&m.x-m.radius<left+length&&m.y+m.radius>y-13&&m.y-m.radius<y+3))return;
      if(occupied.some(b=>Math.abs(y-b.y)<16&&left<b.right&&left+length>b.left))return;
      occupied.push({left,right:left+length,y});
      labels.push(`<text x="${left}" y="${y}">${esc(name)}</text>`);
    }
    for(const r of rows)if(solved.has(r.name))label(sx(r.x),sy(r.y)-12,r.name);
    if(el('countries').checked)for(const f of layout.features)if(f.label&&challengeNames[f.iso])label(sx(f.x),sy(f.y),challengeNames[f.iso]);
    const points=rows.map((r,i)=>{
      const name=solved.has(r.name)?r.name:'Unidentified '+r.kind;
      const ring=r===selected?`<circle r="12" fill="none" stroke="#102435" stroke-width="4"/><circle r="12" fill="none" stroke="${highlight}" stroke-width="2"/>`:'';
      return `<g class="water-point" data-point="${i}" tabindex="0" role="button" aria-label="${esc(name)}" transform="translate(${sx(r.x)} ${sy(r.y)})"><title>${esc(name)}</title>
      ${ring}<circle r="7" fill="transparent"/><circle r="${r===selected?6:3.6}" fill="${colors(r)}" stroke="#102435" stroke-width="1.4"/></g>`;
    });
    if(selected)points.push(points.splice(rows.indexOf(selected),1)[0]);
    svg.innerHTML=`<g transform="translate(${sx(0)} ${sy(0)}) scale(${scale})">${paths(false)}${land}${paths(true)}</g>${labels.join('')}${points.join('')}`;
    if(el('auto').checked&&selected&&zoom>1){
      scroll.scrollLeft=sx(selected.x)-scroll.clientWidth/2;
      scroll.scrollTop=sy(selected.y)-scroll.clientHeight/2;
    }else if(zoom===1||!selected){
      scroll.scrollLeft=(scroll.scrollWidth-scroll.clientWidth)/2;
      scroll.scrollTop=(scroll.scrollHeight-scroll.clientHeight)/2;
    }
  }
  function update(message){
    sequence.syncVisit();
    const found=rows.filter(r=>solved.has(r.name)),correct=found.filter(r=>solved.get(r.name)).length;
    el('score').textContent=`${found.length} / ${rows.length} identified · ${correct} recalled · ${found.length-correct} revealed`;
    el('found').innerHTML=found.map(r=>`<li>${esc(r.name)}${solved.get(r.name)?'':' (revealed)'}</li>`).join('');
    input.value='';
    for(const c of el('form').elements)c.disabled=!selected;
    el('all').disabled=!selected&&!undo;
    el('all').textContent=undo?'Undo reveal all':'Reveal all';
    feedback.textContent=(message||'')+(selected?'':rows.length?' Challenge complete!':' No matching water features in this region.');
    pin();focusTarget();draw();
  }
  function next(message){
    const available=rows.filter(r=>!solved.has(r.name));
    selected=shuffleQuiz(available.filter(r=>r!==selected))[0]||available[0]||null;
    update(message);
  }
  function load(){
    layout=CHALLENGE_MAPS[region.value];
    if(region.value==='World')layout={...layout,layoutHeight:layout.layoutHeight+20*1000/360,
      features:[...layout.features,{iso:'ATA',path:WATER_ANTARCTICA}]};
    rows=WATER_TARGETS[region.value].filter(r=>!kind.value||r.kind===kind.value);
    selected=null;undo=null;zoom=1;preferredZoom=null;
    next('Name the highlighted body of water.');
  }
  function select(e){
    const point=e.target.closest('[data-point]');
    if(!point)return;
    const row=rows[Number(point.dataset.point)];
    if(solved.has(row.name)){feedback.textContent=row.name;return}
    selected=row;update('Name this '+row.kind+'.');
  }
  svg.onclick=select;
  svg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(e)}};
  el('form').onsubmit=e=>{
    e.preventDefault();
    if(!selected)return;
    const guess=normalize(input.value);
    if(!guess){feedback.textContent='Enter a name first.';return}
    const correct=answers(selected).includes(guess);
    sequence.recordGuess(correct);
    if(correct){
      last=selected.name;solved.set(last,true);next('Correct — '+last+'!');
    }else{
      feedback.textContent='Not quite. Try again. ';
      if(guess.length>=4&&!world.some(r=>answers(r).includes(guess))&&answers(selected).some(a=>spellingDistance(a,guess)<=Math.min(3,Math.floor(a.length/4)))){
        const suggestion=document.createElement('button');
        suggestion.textContent='Use '+selected.name;
        suggestion.onclick=()=>{input.value=selected.name;el('form').requestSubmit()};
        feedback.append(suggestion);
      }
      input.select();
    }
  };
  el('skip').onclick=()=>next('Try this one.');
  el('reveal').onclick=()=>{solved.set(selected.name,false);next('Revealed — '+selected.name)};
  el('all').onclick=()=>{
    if(undo){
      for(const r of undo)solved.delete(r.name);
      undo=null;next('Reveal all undone.');return;
    }
    undo=rows.filter(r=>!solved.has(r.name));
    for(const r of undo)solved.set(r.name,false);
    zoom=1;next('Zoom in or tap a dot to read its name.');
    el('found').parentElement.open=true;
  };
  el('reset').onclick=()=>{
    sequence.clearRegionSequence();
    for(const r of rows)solved.delete(r.name);
    if(!solved.has(last))last='';
    load();
  };
  region.onchange=kind.onchange=load;
  for(const id of ['auto','countries','last','colors']){
    const control=el(id),prop=id==='colors'?'value':'checked';
    try{
      const saved=localStorage.getItem('water-'+id);
      if(saved!==null)control[prop]=JSON.parse(saved);
    }catch{}
    control.onchange=()=>{
      try{localStorage.setItem('water-'+id,JSON.stringify(control[prop]))}catch{}
      pin();if(id==="auto")focusTarget();draw();
    };
  }
  el('fit').onclick=()=>{preferredZoom=null;zoom=1;draw();scroll.scrollLeft=(scroll.scrollWidth-scroll.clientWidth)/2;scroll.scrollTop=(scroll.scrollHeight-scroll.clientHeight)/2};
  for(const [id,factor] of [['in',1.5],['out',1/1.5]])el(id).onclick=()=>{
    const x=(scroll.scrollLeft+scroll.clientWidth/2)/scroll.scrollWidth,y=(scroll.scrollTop+scroll.clientHeight/2)/scroll.scrollHeight;
    zoom=Math.max(1,Math.min(48,zoom*factor));preferredZoom=zoom;draw();
    if(!el('auto').checked||!selected){
      scroll.scrollLeft=x*scroll.scrollWidth-scroll.clientWidth/2;
      scroll.scrollTop=y*scroll.scrollHeight-scroll.clientHeight/2;
    }
  };
  panel.addEventListener('toggle',()=>{focusTarget();draw()});
  new ResizeObserver(draw).observe(scroll);
  const key='polymath-water-progress-v1';
  const saved=readProgress(key);
  const restored=Array.isArray(saved?.solved)&&Object.hasOwn(WATER_TARGETS,saved.region);
  if(restored){
    region.value=saved.region;
    kind.value=saved.kind;
    const names=new Set(world.map(r=>r.name));
    for(const [name,value] of saved.solved)if(names.has(name))solved.set(name,value);
    if(solved.has(saved.last))last=saved.last;
    sequence.restoreHistory(saved.history,names);
  }
  load();
  if(restored){
    selected=rows.find(r=>r.name===saved.selected&&!solved.has(r.name))||selected;
    undo=saved.undo?rows.filter(r=>saved.undo.includes(r.name)):null;
    preferredZoom=saved.preferredZoom;
    update('Progress restored.');
  }
  progressSaver(panel,el('sequence'),key,()=>({
    region:region.value,kind:kind.value,solved:[...solved],last,preferredZoom,
    selected:selected?.name,undo:undo?.map(r=>r.name),history:sequence.saveHistory()
  }));
})();
