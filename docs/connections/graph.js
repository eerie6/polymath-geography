// One record per saved topic. Named connections and contextual groupings
// share the display but only explicit reading requirements can lock a topic.
window.createKnowledgeGraph = (catalog,source) => {
  const {nodes,links,modules}=source;
  const hubs={
    geo:{x:-393,y:-25,r:245,label:'Geography',color:'#48e879'},
    body:{x:343,y:-6,r:311,label:'Anatomy',color:'#ff5252'},
    mind:{x:-72,y:242,r:172,label:'Reasoning',color:'#ffdc38'},
    systems:{x:-46,y:-264,r:178,label:'Systems',color:'#55a6ff'},
    link:{x:-50,y:-10,r:126,label:'Connections',color:'#ffffff'}
  };
  const topics=new Map(), edges=new Map(), clusters=new Map();
  function topic(id,name,category,region){
    const group=id.split(':')[0];
    const cluster=[group,category,...(['Skeletal','Muscular'].includes(category)?[region]:[])].join('/');
    const item={id,name,group,category,region,cluster,adj:new Map(),out:new Set(),paths:new Set(),color:hubs[group].color};
    topics.set(id,item);
    if(!clusters.has(cluster))clusters.set(cluster,[]);
    clusters.get(cluster).push(item);
  }
  for(const [id,[name,category,info]] of Object.entries(catalog))
    topic(id,name,category,Array.isArray(info)?'':info);
  for(const [id,n] of Object.entries(nodes))topic(id,n.name,'Connections','');
  const join=(a,b,kind,label)=>{
    const key=[a.id,b.id].sort().join('|');
    if(a===b)return;
    if(!edges.has(key)){
      const edge={a,b,kind,labels:new Set()};
      edges.set(key,edge);a.adj.set(b.id,edge);b.adj.set(a.id,edge);
    }
    const edge=edges.get(key);
    if(edge.kind===kind)edge.labels.add(label);
  };
  for(const [from,to,label] of source.relations){
    const a=topics.get(from),b=topics.get(to);
    a.out.add(to);
    join(a,b,'bridge',label);
  }
  for(const [from,to,paths] of links){
    const a=topics.get(from),b=topics.get(to);
    a.out.add(to);
    for(const slug of paths){
      a.paths.add(slug);b.paths.add(slug);
      join(a,b,'path',modules[slug]);
    }
  }
  for(const [id,node] of Object.entries(nodes))for(const req of node.requires){
    const parent=topics.get(req);
    parent.out.add(id);
    join(parent,topics.get(id),'requirement','Foundation');
  }
  for(const [id,[,,borders]] of Object.entries(catalog)){
    if(!Array.isArray(borders))continue;
    for(const other of borders)join(topics.get(id),topics.get(other),'border','Land neighbors');
  }
  // Stable, organic group layout independent of learning history. A fixed seed
  // keeps a student's mental map consistent across browsers and reloads.
  let seed=5839;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const points=[...topics.values()];
  const spiral=2.399963;
  for(const [key,h] of Object.entries(hubs)){
    const groups=[...clusters.values()].filter(g=>g[0].group===key).sort((a,b)=>b.length-a.length);
    const total=groups.reduce((n,g)=>n+g.length,0);
    let pos=0;
    groups.forEach((g,i)=>{
      const angle=(key==='geo'?2.2:.85)+i*spiral;
      const radial=groups.length===1?0:Math.sqrt((pos+g.length*.35)/total)*h.r*.91;
      const radius=Math.sqrt(g.length/total)*h.r*.85;
      const cx=h.x+radial*Math.cos(angle),cy=h.y+radial*Math.sin(angle);
      pos+=g.length;
      g.forEach((t,j)=>{
        const a=spiral*j+random()*.78,dist=radius*Math.sqrt((j+.45)/g.length);
        const pull=t.paths.size && key!=='link'?.36:0;
        t.x=t.tx=(cx+dist*Math.cos(a))*(1-pull);
        t.y=t.ty=(cy+dist*Math.sin(a))*(1-pull);
      });
    });
  }
  // Resolve overlaps in local buckets. Leave room for the subject emblems.
  const cells=new Map(), pitch=32;
  for(let pass=0;pass<60;pass++){
    cells.clear();
    for(const a of points){
      a.x+=(a.tx-a.x)*.026;a.y+=(a.ty-a.y)*.026;
      const col=Math.floor(a.x/pitch),row=Math.floor(a.y/pitch);
      for(let x=col-1;x<=col+1;x++)for(let y=row-1;y<=row+1;y++){
        const neighbors=cells.get(x+':'+y);
        if(!neighbors)continue;
        for(const b of neighbors){
          const dx=b.x-a.x,dy=b.y-a.y;
          const min=a.group==='link'||b.group==='link'?32:23;
          if(dx*dx+dy*dy>=min*min)continue;
          const push=(min/Math.max(.01,Math.hypot(dx,dy))-1)*.44;
          b.x+=dx*push;b.y+=dy*push;a.x-=dx*push;a.y-=dy*push;
        }
      }
      for(const h of Object.values(hubs)){
        const dx=a.x-h.x,dy=a.y-h.y,d=Math.hypot(dx,dy);
        if(d<51){a.x=h.x+dx*51/d;a.y=h.y+dy*51/d}
      }
      const k=col+':'+row;
      if(!cells.has(k))cells.set(k,[]);
      cells.get(k).push(a);
    }
  }
  const distance=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
  // A minimum spanning tree keeps each category connected. Short secondary
  // ties show other members of the same category, not new prerequisites.
  const stems=[];
  for(const members of clusters.values()){
    const hub=hubs[members[0].group];
    const sortNear=a=>(b,c)=>distance(a,b)-distance(a,c);
    const sorted=members.slice().sort(sortNear(hub));
    const category=members[0].cluster.split('/').slice(1).join(' · ');
    const reason=members[0].group==='link'?'Interdisciplinary readings':category;
    const stem=sorted[0];
    stems.push({a:hub,b:stem,kind:'hub'});
    const pending=new Set(sorted.slice(1));
    let tail=stem;
    while(pending.size){
      let next;
      for(const t of pending){
        const d=distance(t,tail);
        if(d<(t.cost??Infinity)){t.cost=d;t.parent=tail}
        if(!next || t.cost<next.cost)next=t;
      }
      join(next.parent,next,'category',reason);
      pending.delete(next);tail=next;
    }
    for(const a of sorted){
      const nearest=sorted.filter(b=>b!==a).sort(sortNear(a));
      for(const b of nearest.slice(0,a.group==='link'?1:3)){
        if(distance(a,b)<10000)join(a,b,'category',reason);
      }
    }
  }
  // Pairing and actual study destinations are meaningful across clusters.
  for(const [id,card] of Object.entries(nodes))
    join(topics.get(id),topics.get(card.study),'profile','Study profile');
  for(const [id,t] of topics)for(const other of source.equivalents(id))
    if(other!==id)join(t,topics.get(other),'profile','Paired structures');
  // Contextual exercises are navigable on focus without drawing hundreds of
  // extra spokes in the overview. Keep the original relationship if one exists.
  for(const [id,item] of Object.entries(source.exercises)){
    const a=topics.get(id),b=topics.get(item.target);
    if(a.adj.has(b.id))continue;
    const edge={a,b,kind:'exercise',labels:new Set(['Practice question'])};
    a.adj.set(b.id,edge);b.adj.set(a.id,edge);
  }
  return {topics,points,edges:[...edges.values(),...stems],hubs};
};
