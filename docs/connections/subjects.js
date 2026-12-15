(() => {
  const tree=window.PolymathTree;
  if(!tree)return;
  const byId=id=>document.getElementById(id);
  const route='connections/tree.html';
  const topic=new URLSearchParams(location.search).get('topic');
  function reading(id,container){
    const graph=window.treePaths;
    const card=graph?.nodes[topic];
    byId('tree-reading')?.remove();
    if(!card||card.study!==id)return;
    const section=document.createElement('section');
    section.id='tree-reading';
    const title=document.createElement('h3');
    title.textContent=card.name;
    const text=document.createElement('p');
    text.textContent=card.text;
    const credit=document.createElement('button');
    credit.type='button';
    credit.id='mark-reading';
    const back=document.createElement('a');
    back.href=route+'#'+topic;
    back.textContent='View on tree →';
    section.append(title,text,credit,back);
    const target=byId('card')?.querySelector('.section-head,.top')||container.querySelector('aside');
    if(target)target.after(section);
    else container.append(section);
    const available=()=>{
      const facts=tree.read().facts;
      const done=!!facts[topic];
      const missing=graph.unmet(topic,facts).length>0;
      credit.disabled=done||missing;
      credit.textContent=done?'✓ Studied':missing?'Complete earlier topics first':'Mark studied';
    };
    credit.onclick=()=>{tree.earn(topic);available()};
    section.refresh=available;
    available();
  }
  function draw(id,container,anatomy=false){
    if(!container)return;
    byId('study-credit')?.remove();
    const area=document.createElement('div');
    area.id='study-credit';
    const mark=document.createElement('button'),visit=document.createElement('a');
    mark.type='button';mark.id='mark-tree';
    visit.href=route+'#'+id;
    const refresh=()=>{
      const known=!!tree.read().facts[id];
      mark.textContent=known?'✓ Studied':anatomy?'Add to tree':'Mark studied';
      mark.disabled=known;
      visit.textContent=known?'View on tree →':'Knowledge tree →';
    };
    mark.onclick=()=>{tree.earn(id);refresh()};
    if(anatomy && byId('mark').textContent.includes('Studied') && !tree.read().facts[id]){
      area.append(mark);
      mark.textContent='Add to tree';
    }else if(!anatomy)area.append(mark);
    area.append(visit);
    container.append(area);
    refresh();
    area.refresh=refresh;
    reading(id,container);
  }
  tree.profile=draw;
  const refresh=()=>{
    byId('study-credit')?.refresh();
    byId('tree-reading')?.refresh();
    const badge=byId('tree-total');
    if(badge)badge.textContent=Object.keys(tree.read().facts).length;
  };
  addEventListener('polymath-progress',refresh);
  addEventListener('pageshow',refresh);
  addEventListener('DOMContentLoaded',()=>{
    const bar=document.querySelector('.topic-bar,.wrap.top');
    if(bar){
      const links=document.createElement('div');
      links.className='learning-links';
      links.innerHTML='<a href="'+route+'">Knowledge tree <span id="tree-total"></span></a>';
      bar.insertBefore(links,bar.children[1]||null);
    }
    refresh();
    const id=new URLSearchParams(location.search).get('study');
    if(!id){
      if(byId('tree-reading'))byId('tree-reading').scrollIntoView({block:'center'});
      return;
    }
    if(byId('country') && [...byId('country').options].some(o=>o.value===id)){
      byId('country').value=id;
      byId('country').dispatchEvent(new Event('change'));
    }else if(byId('structure')){
      if(!rows.some(r=>r.id===id)&&all.some(r=>r.id===id&&r.scene==='female')){
        byId('reference').value='female';
        byId('reference').dispatchEvent(new Event('change'));
      }
      const item=rows.find(r=>r.id===id);
      if(!item)return;
      go(item);
    }else return;
    (byId('tree-reading')||byId('card')).scrollIntoView({block:byId('tree-reading')?'center':'start'});
  });
})();
