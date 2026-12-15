'use strict';
// A single camera projects every topic. At close range HTML labels take
// over from the canvas dots so titles are readable and keyboard accessible.
window.mountNetwork = (graph, select, sortedNeighbors, lock) => {
  const $=id=>document.getElementById(id);
  const view=$('viewport'), canvas=$('network'), labels=$('labels'), tip=$('tip');
  const recap=document.createElement('div');
  recap.id='node-recap';
  recap.setAttribute('role','status');
  recap.hidden=true;
  view.append(recap);
  function refresher(t){
    const card=window.treePaths.nodes[t.id];
    if(card){
      const needed=window.treePaths.unmet(t.id,facts);
      if(needed.length&&!facts[t.id])return 'Study first · '+needed.map(id=>topics.get(id).name).join(', ');
      if(card.text.length<=165)return card.text;
      return card.text.match(/^.{1,165}[.!?](?=\s|$)/)?.[0]||card.text;
    }
    const [,category,neighbors,summary]=window.treeCatalog[t.id];
    if(t.group!=='geo')return summary;
    const borders=neighbors.map(id=>topics.get(id)?.name).filter(Boolean);
    const neighborsText=borders.length>3?borders.length+' land neighbors':borders.join(', ')||'No land neighbors';
    return category+' · Capital '+summary+' · '+(borders.length&&borders.length<=3?'Borders ':'')+neighborsText;
  }
  const ctx=canvas.getContext('2d'),{points,topics,edges,hubs}=graph;
  const icons={
    geo:'<circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26M6 8q10 4 20 0M6 24q10-4 20 0"/>',
    body:'<path d="M16 28C-8 12 7-3 16 8 25-3 40 12 16 28Z"/><path d="M2 16h9l3-6 4 12 3-6h9"/>',
    mind:'<path d="M16 7a4 4 0 0 0-8-1q-5 1-4 7-4 4 0 9 0 4 5 4a4 4 0 0 0 7 0V7a4 4 0 0 1 8-1q5 1 4 7 4 4 0 9 0 4-5 4a4 4 0 0 1-7 0M4 13q5-1 5 4m19-4q-5-1-5 4M8 6q-1 4 4 4m12-4q1 4-4 4M9 26q-1-4 3-5m11 5q1-4-3-5"/>',
    link:'<circle cx="16" cy="16" r="4"/><circle cx="16" cy="4" r="3"/><circle cx="5" cy="23" r="3"/><circle cx="27" cy="23" r="3"/><path d="M16 7v5m4 6 5 3m-13-3-5 3M5 19q0-8 7-12m8 0q7 4 7 12M9 25q7 4 14 0"/>'
  };
  const limit=(min,x,max)=>Math.max(min,Math.min(x,max));
  let w,h,rotate,base=1,k=1,x=0,y=0,selected=null,lens=false,facts={},frame;
  const sx=t=>rotate?-t.y:t.x,sy=t=>rotate?t.x:t.y;
  function fit(){
    const xs=points.map(sx),ys=points.map(sy);
    const mid=arr=>(Math.min(...arr)+Math.max(...arr))/2;
    const range=arr=>Math.max(...arr)-Math.min(...arr);
    base=Math.max(.1,Math.min((w-(rotate?46:90))/range(xs),(h-(rotate?145:90))/range(ys)));
    k=base;
    x=w/2-mid(xs)*k;
    y=h/2-mid(ys)*k;
  }
  const schedule=()=>{
    tip.hidden=true;
    if(!frame)frame=requestAnimationFrame(draw);
  };
  function resize(){
    const ratio=Math.min(2,devicePixelRatio);
    w=view.clientWidth;h=view.clientHeight;rotate=w<h*.94;
    canvas.width=w*ratio;canvas.height=h*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    fit();
    if(lens)center(selected);
    schedule();
  }
  function center(t){
    k=Math.max(2.5,base*2.8);
    x=w/2-sx(t)*k;y=h/2-sy(t)*k;
  }
  function circle(a,b,r,color,stroke=0){
    ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);
    if(stroke){ctx.strokeStyle=color;ctx.lineWidth=stroke;ctx.stroke()}
    else{ctx.fillStyle=color;ctx.fill()}
  }
  function glow(a,b,r,color,alpha){
    const fill=ctx.createRadialGradient(a,b,0,a,b,r);
    fill.addColorStop(0,color+alpha);fill.addColorStop(1,color+'00');
    circle(a,b,r,fill);
  }
  function line(a,b,c,d,color,width,bend){
    const dx=c-a,dy=d-b;
    ctx.beginPath();ctx.moveTo(a,b);
    ctx.quadraticCurveTo(a+dx/2-dy*bend,b+dy/2+dx*bend,c,d);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  const onscreen=(t,m)=>t.u>-m&&t.u<w+m&&t.v>-m&&t.v<h+m;
  const litGroups=new Set();
  const grey='#89929b';
  function draw(){
    frame=null;
    ctx.clearRect(0,0,w,h);
    for(const t of [...points,...Object.values(hubs)]){
      t.u=sx(t)*k+x;t.v=sy(t)*k+y;
    }
    for(const [group,t] of Object.entries(hubs)){
      if(litGroups.has(group))glow(t.u,t.v,t.r*k*1.4,t.color,'18');
    }
    const scale=limit(.57,Math.sqrt(k),1.65);
    for(const {a,b,kind} of edges){
      const path=kind==='path'||kind==='requirement', earned=facts[a.id]&&facts[b.id];
      const tint=earned?'ef':path?'70':kind==='border'?'26':kind==='profile'?'38':'48';
      let color=(earned?a.color:grey)+tint;
      if(earned&&a.color!==b.color){
        color=ctx.createLinearGradient(a.u,a.v,b.u,b.v);
        color.addColorStop(0,a.color+tint);color.addColorStop(1,b.color+tint);
      }
      line(a.u,a.v,b.u,b.v,color,scale*(earned?2:path?1.36:.91),path?.13:.055);
    }
    const ordered=[];
    for(const t of points){
      if(!onscreen(t,30))continue;
      const marked=!!facts[t.id], major=t.paths.size>0;
      const r=scale*(marked?5.7:major?4.1:1.65+Math.min(t.adj.size,10)*.23);
      if(marked)glow(t.u,t.v,5*r,t.color,'cc');
      circle(t.u,t.v,r,marked?t.color:grey+(major?'ed':'ba'));
      if(marked)circle(t.u,t.v,r*.45,'#ffffffcb');
      if(major||marked)circle(t.u,t.v,r+3,marked?'white':grey+'91',marked?1.6:.85);
      if(k>base*1.3||marked)ordered.push(t);
    }
    const layer=document.createDocumentFragment();
    recap.hidden=!lens;
    if(lens){
      ctx.fillStyle='#060f19cb';ctx.fillRect(0,0,w,h);
      branches(layer);
    }else{
      const boxes=[];
      for(const [group,t] of Object.entries(hubs)){
        if(!onscreen(t,50))continue;
        const {u,v}=t,lit=litGroups.has(group),color=lit?t.color:grey;
        if(lit)glow(u,v,65,color,'66');
        circle(u,v,34,color+'76',1);
        circle(u,v,28,'#0b1b27');circle(u,v,28,color,1.8);
        const btn=placed(layer,u,v,'hub '+group+(lit?' earned':''));
        btn.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">'+icons[group]+'</svg><span>'+t.label+'</span>';
        btn.onclick=()=>{center(t);schedule()};
        boxes.push([u-55,v-38,u+55,v+62]);
      }
      if(!$('title').hidden)boxes.push([0,0,285,102]);
      boxes.push([w-71,h-205,w,h],[0,h-80,275,h]);
      ordered.sort((a,b)=>Number(!!facts[b.id])-Number(!!facts[a.id])||b.paths.size-a.paths.size||b.adj.size-a.adj.size);
      for(const t of ordered){
        const {u,v}=t;
        if(k<=base*1.3&&!facts[t.id])continue;
        const width=Math.min((t.name.length*8+53)/2,w<520?65:90);
        if(!onscreen(t,-18)||u<width||u>w-width||boxes.some(([l,top,r,btm])=>
          u+width+5>l&&u-width-5<r&&v+22>top&&v-22<btm))continue;
        boxes.push([u-width,v-17,u+width,v+17]);
        label(layer,t,u,v,width*2);
      }
    }
    labels.replaceChildren(layer);
    $('zoom-out').disabled=k<=base*1.001;
    $('zoom-in').disabled=k>=12;
  }
  function placed(layer,u,v,cls){
    const button=document.createElement('button');
    button.className=cls;
    button.style.left=u+'px';button.style.top=v+'px';
    layer.append(button);
    return button;
  }
  function label(layer,t,u,v,width,active=false){
    const studied=!!facts[t.id];
    const b=placed(layer,u,v,'node '+t.group+(studied?' earned':'')+(active?' sel':''));
    b.style.maxWidth=width+'px';b.title=t.name;
    b.dataset.node=t.id;
    if(active)b.setAttribute('aria-describedby',recap.id);
    b.innerHTML=studied?'✓':lock(t.id);
    const tag=document.createElement('span');
    tag.textContent=t.name;b.append(tag);
    b.onclick=()=>select(t.id);
  }
  function branches(layer){
    // Use the available space for an uncluttered detail view. The side
    // panel always lists the full neighborhood, even on small phones.
    const compact=w<580,cx=w/2;
    const text=refresher(selected);
    if(recap.textContent!==text)recap.textContent=text;
    recap.className=selected.group+(facts[selected.id]?' earned':'');
    const gap=recap.offsetHeight+12;
    const mid=Math.max(26,(h-60-gap)/2);
    const slots=Math.max(0,Math.floor((mid-30)/46));
    const padding=compact?Math.min(54,w*.15):65;
    const width=Math.min(215,(w-2*padding-14)/2);
    const ids=sortedNeighbors(selected.id).slice(0,slots*4);
    let earlier=ids.filter(id=>!selected.out.has(id));
    let later=ids.filter(id=>selected.out.has(id));
    // Incoming links above, recommendations below. Rebalance crowded
    // neighborhoods and groups with no prescribed order.
    if(Math.max(earlier.length,later.length)>slots*2||!selected.paths.size){
      const split=Math.ceil(ids.length/2);
      earlier=ids.slice(0,split);later=ids.slice(split);
    }
    const cy=mid+(earlier.length&&later.length?0:earlier.length?1:-1)*Math.min(65,mid*.28);
    const dist=Math.min(w*.26,w/2-width/2-padding);
    function row(items,direction){
      const count=Math.ceil(items.length/2);
      const room=(direction>0?2*mid-cy:cy)-23;
      const step=Math.min(count===1?155:112,room/count);
      items.forEach((id,i)=>{
        const side=i===items.length-1&&i%2===0?0:(i%2===0?-1:1);
        const u=cx+side*dist, v=cy+direction*(1+Math.floor(i/2))*step+(direction>0?gap:0);
        const t=topics.get(id),edge=t.adj.get(selected.id);
        const path=edge.kind==='path'||edge.kind==='requirement';
        const lit=facts[selected.id]&&facts[id];
        line(cx,cy,u,v,lit?t.color+'ed':grey+(path?'91':'66'),lit?2.4:path?1.6:1.2,side*direction*.17);
        if(facts[id])glow(u,v,60,t.color,'44');
        label(layer,t,u,v,side?width:Math.min(245,w-32));
      });
    }
    row(earlier,-1);row(later,1);
    if(facts[selected.id])glow(cx,cy,110,selected.color,'4d');
    label(layer,selected,cx,cy,Math.min(280,w-32),true);
    recap.style.top=(cy+30)+'px';
  }
  function zoom(factor,u=w/2,v=h/2){
    lens=false;
    const next=limit(base,k*factor,12);
    x=u-(u-x)*next/k;y=v-(v-y)*next/k;k=next;
    if(k<=base*1.001)fit();
    schedule();
  }
  function hit(u,v){
    let best,dist=12;
    if(!lens)for(const t of points){
      const d=Math.hypot(t.u-u,t.v-v);
      if(d<dist){best=t;dist=d}
    }
    return best;
  }
  const touches=new Map();
  let press;
  function local(e){
    const r=view.getBoundingClientRect();
    return {u:e.clientX-r.left,v:e.clientY-r.top};
  }
  const span=([a,b])=>Math.hypot(a.u-b.u,a.v-b.v);
  view.onpointerdown=e=>{
    if(e.button!==0||e.target.closest('button'))return;
    const p=local(e);
    touches.set(e.pointerId,p);
    view.setPointerCapture(e.pointerId);
    press=touches.size===1?p:null;
  };
  view.onpointermove=e=>{
    const p=local(e),last=touches.get(e.pointerId);
    if(!last){
      const t=e.target===view&&e.pointerType==='mouse'&&hit(p.u,p.v);
      tip.hidden=!t;
      view.style.cursor=t?'pointer':'';
      if(t){
        tip.textContent=t.name;
        tip.style.left=limit(0,p.u+12,w-tip.offsetWidth)+'px';
        tip.style.top=Math.max(0,p.v-tip.offsetHeight-8)+'px';
      }
      return;
    }
    const before=[...touches.values()];
    touches.set(e.pointerId,p);
    if(press&&span([press,p])<=5)return;
    press=null;
    if(touches.size===2){
      const [a,b]=touches.values();
      zoom(span([a,b])/Math.max(1,span(before)),(a.u+b.u)/2,(a.v+b.v)/2);
    }else{
      lens=false;x+=p.u-last.u;y+=p.v-last.v;schedule();
    }
  };
  view.onpointerleave=()=>{tip.hidden=true};
  view.onpointercancel=e=>{touches.delete(e.pointerId);press=null};
  view.onpointerup=e=>{
    if(!touches.delete(e.pointerId))return;
    const p=local(e);
    const t=press&&span([press,p])<6&&hit(p.u,p.v);
    press=null;
    if(t)select(t.id);
  };
  view.addEventListener('wheel',e=>{
    e.preventDefault();
    const {u,v}=local(e);
    zoom(Math.exp(-limit(-240,e.deltaY*(e.deltaMode?18:1),240)*.002),u,v);
  },{passive:false});
  $('zoom-in').onclick=()=>zoom(1.45);
  $('zoom-out').onclick=()=>zoom(1/1.45);
  view.onkeydown=e=>{
    if(['+','=','-','Home'].includes(e.key)){
      e.preventDefault();
      if(e.key==='Home')select(null);
      else zoom(e.key==='-'?1/1.45:1.45);
    }
  };
  new ResizeObserver(resize).observe(view);
  resize();
  return (data,id,reset)=>{
    facts=data;
    litGroups.clear();
    for(const t of points)if(facts[t.id])litGroups.add(t.group);
    selected=topics.get(id);
    if(reset){
      lens=!!selected;
      if(lens)center(selected);else fit();
    }
    schedule();
  };
};
