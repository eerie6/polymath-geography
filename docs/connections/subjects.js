(() => {
  const tree=window.PolymathTree;
  if(!tree)return;
  const byId=id=>document.getElementById(id);
  const route='connections/tree.html?v=systems1';
  const topic=new URLSearchParams(location.search).get('topic');
  if(topic?.startsWith('link:')){
    location.replace(route+'#'+encodeURI(topic));
    return;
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
  }
  tree.profile=draw;
  const refresh=()=>{
    byId('study-credit')?.refresh();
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
    byId('card').scrollIntoView({block:'start'});
  });
})();
