'use strict';
(() => {
  const tree=window.PolymathTree, catalog=window.treeCatalog, source=window.treePaths;
  const graph=window.createKnowledgeGraph(catalog,source);
  const {points,topics,hubs}=graph;
  const {nodes,modules,notes}=source;
  const $=id=>document.getElementById(id);
  const subjects=Object.fromEntries(Object.entries(hubs).map(([key,h])=>[key,h.label]));
  const routes={geo:'../index.html',body:'../anatomy.html',mind:'../philosophy-and-reasoning.html',systems:'../systems.html',link:'tree.html'};
  const kinds={study:'Studied',assisted:'With help',recall:'Recalled',applied:'Applied'};
  const ids=new Set(topics.keys());
  const group=id=>topics.get(id).group;
  const name=id=>topics.get(id).name;
  const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const date=ms=>new Date(ms).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
  const button=(id,body,cls='entry')=>'<button class="'+cls+' '+group(id)+'" data-id="'+id+'">'+body+'</button>';
  const padlock='<svg width="15" height="17" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="8" width="14" height="10" rx="2"/><path d="M5 8V5a4 4 0 0 1 8 0v3M9 12v3"/></svg>';
  function dialog(title,html){
    $('dialogTitle').textContent=title;
    $('contents').innerHTML=html;
    if(!$('dialog').open)$('dialog').showModal();
    $('dialog').scrollTop=0;
  }
  let facts={}, selected=null,reading=null;
  const recent=()=>Object.keys(facts).filter(k=>ids.has(k)).sort((a,b)=>facts[b].at-facts[a].at);
  const missing=id=>source.unmet(id,facts);
  const lock=id=>missing(id).length?padlock:'';
  const status=id=>facts[id]?kinds[facts[id].kind]:lock(id)?'Locked':'Ready to study';
  const pathEdge=e=>['path','requirement','bridge'].includes(e.kind);
  const field=id=>[...topics.get(id).paths].map(slug=>modules[slug]).join(' · ')||topics.get(id).category;
  function related(id){
    const t=topics.get(id);
    const rank=other=>(t.adj.get(other).kind==='exercise'?20:pathEdge(t.adj.get(other))?0:10)+(t.out.has(other)?0:3)+(facts[other]?2:lock(other)?1:0);
    return [...t.adj.keys()].sort((a,b)=>rank(a)-rank(b));
  }
  const neighbors=id=>related(id).map(other=>[other,[...topics.get(id).adj.get(other).labels].join(' · ')]);
  function address(id){
    const subject=group(id);
    const slug=encodeURIComponent(id.split(':')[1]);
    const query=new URLSearchParams();
    if(subject==='systems')return 'tree.html#'+id;
    if(subject!=='mind')query.set('study',slug);
    return routes[subject]+(query.size?'?'+query:'')+(subject==='mind'?'#'+slug:'');
  }
  // Follow authored links before offering a related topic. If an upcoming
  // reading is locked, follow its prerequisites to a reachable first step.
  function suggestion(){
    const learned=recent();
    const available=id=>missing(id).length?available(missing(id)[0]):id;
    if(!learned.length)return 'geo:NPL';
    for(const id of learned){
      for(const key of source.equivalents(id)){
        for(const other of topics.get(key).out)if(!facts[other])return available(other);
      }
    }
    for(const id of learned){
      const other=related(id).find(other=>!facts[other]);
      if(other)return available(other);
    }
    const next=points.find(t=>!facts[t.id]);
    return next&&available(next.id);
  }
  function entry(id,why){
    return button(id,'<span>'+esc(name(id))+'<small>'+esc(why)+'</small></span>'+(facts[id]?'<b>✓</b>':lock(id)||'→'));
  }
  function citations(keys){
    if(!keys?.length)return '';
    return '<details class="citations"><summary>Sources · '+keys.length+'</summary>'+keys.map(k=>{
      const [title,url]=source.references[k];
      return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
    }).join('')+'</details>';
  }
  const relatedButton=(id,reason)=>button(id,'<span>'+esc(name(id))+'<small>'+esc(reason)+'</small></span>');
  function lessonContent(id){
    const item=source.lessons[id],card=nodes[id];
    if(item){
      return '<article class="lesson">'+(facts[id]?'':'<small>'+esc(item.branch)+'</small>')+'<p>'+esc(item.definition)+'</p>'+
        '<h3>Illustrative example</h3><p>'+esc(item.example)+'</p>'+
        '<h3>Common pitfall</h3><p>'+esc(item.misconception)+'</p>'+
        '<h3>Try it</h3><p>'+esc(item.application)+'</p>'+
        '<details><summary>Recall prompt</summary><p>'+esc(item.recall)+'</p></details>'+
        citations(item.sources)+'</article>';
    }
    const meanings={
      Established:'The sources document the event or mechanism described. This does not establish every proposed consequence.',
      Supported:'Evidence supports this interpretation within the setting studied. Other explanations may also contribute.',
      Contested:'The famine is documented. The debate concerns how much different causes contributed.',
      Hypothesis:'The proposed causal link remains unproven. Consider what evidence would distinguish competing explanations.',
      Analogy:'This comparison illustrates a pattern. It does not imply the two systems have identical causes.'
    };
    return '<section id="tree-reading">'+(card.evidence?'<small>Evidence · '+esc(card.evidence)+'</small>':'')+
      '<p>'+esc(card.text)+'</p>'+(card.limit?'<h3>Interpret with care</h3><p>'+esc(card.limit)+'</p>':'')+
      (meanings[card.evidence]?'<details><summary>What this label means</summary><p>'+meanings[card.evidence]+'</p></details>':'')+
      citations(card.sources)+'</section>';
  }
  function inspect(id){
    const t=topics.get(id),card=nodes[id],lesson=source.lessons[id],done=!!facts[id];
    const gates=done?[]:missing(id);
    const local=!!(card||lesson),show=done||reading===id;
    const title='Learn about '+t.name;
    const caption=done?(card?field(id):[t.category,t.region].filter(Boolean).join(' · ')):'';
    let content='';
    if(gates.length){
      content='<p>Study these topics first</p>'+gates.map(parent=>button(parent,esc(name(parent))+' →','gate')).join('');
    }else if(local){
      if(!show)content='<button class="action" id="learn-topic">'+esc(title)+' →</button>';
      else{
        content=lessonContent(id)+(done?'':'<button class="action" id="mark-reading">Mark studied</button>');
        if(card)content+=button(card.study,'Explore '+esc(name(card.study))+' →','gate');
      }
    }else{
      if(done){
        const description=Object.values(notes[id]||{});
        if(!description.length&&catalog[id][3])description.push((t.group==='geo'?'Capital · ':'')+catalog[id][3]);
        content+=description.map(note=>'<p>'+esc(note)+'</p>').join('');
      }
      content+='<a class="action" href="'+esc(address(id))+'">'+esc(done?'Revisit '+t.name:title)+' →</a>';
    }
    if(lesson&&show){
      const context=nodes[lesson.case];
      content+='<h3>Explore the evidence</h3>'+
        relatedButton(lesson.case,'Case study · '+context.evidence+(lock(lesson.case)?' · Requires '+name(context.study):''))+
        relatedButton(lesson.model,'Reasoning tool');
      content+='<details class="practice"><summary>Case connections</summary><p>Explore these topics alongside '+esc(context.name)+'.</p>'+
        context.related.map(target=>relatedButton(target,subjects[group(target)])).join('')+'</details>';
    }
    const practice=source.exercises[id];
    if(done&&practice){
      content+='<details class="practice"><summary>Apply it to Systems</summary><p>'+esc(practice.prompt)+'</p>'+
        relatedButton(practice.target,'Practice question')+citations(practice.sources)+'</details>';
    }
    $('detail').className=t.group;
    $('detail').innerHTML='<div class="row"><span class="eyebrow">'+subjects[t.group]+'</span><span class="badge">'+status(id)+'</span></div>'+
      '<div class="profile">'+(done&&t.group==='geo'?'<img class="flag" alt="" src="../media/flag_'+id.slice(4).toLowerCase()+'.svg">':'')+
      '<div><h2>'+esc(t.name)+'</h2><small>'+esc(caption)+'</small></div></div>'+content;
    if($('learn-topic'))$('learn-topic').onclick=()=>{
      reading=id;inspect(id);$('inspect').scrollTop=0;
      $('detail').tabIndex=-1;$('detail').focus({preventScroll:true});
    };
    if($('mark-reading'))$('mark-reading').onclick=()=>{
      tree.earn(id);$('inspect').scrollTop=0;
    };
    const groups=[[],[],[]];
    for(const [other,reason] of neighbors(id)){
      const edge=t.adj.get(other);
      groups[edge.kind==='exercise'?2:pathEdge(edge)?0:1].push(entry(other,
        show?reason:subjects[group(other)]+' · '+status(other)));
    }
    $('branches').innerHTML=groups.map((items,i)=>{
      if(!items.length)return '';
      const label=['Learning links','Related topics','Practice links'][i]+' · '+items.length;
      if(i===2)return '<details class="practice"><summary>'+label+'</summary>'+items.join('')+'</details>';
      return '<section><h3>'+label+'</h3>'+items.join('')+'</section>';
    }).join('');
  }
  // Keep contextual neighbors in the list when a curated route is available.
  // This keeps shared categories from obscuring the actual study sequence.
  function focusLinks(id){
    const all=related(id);
    const learning=all.filter(other=>pathEdge(topics.get(id).adj.get(other)));
    const exercise=source.exercises[id];
    if(exercise&&!learning.includes(exercise.target))learning.push(exercise.target);
    return learning.length?learning:all;
  }
  const network=window.mountNetwork(graph,open,focusLinks,lock);
  function render(reset=false){
    facts=tree.read().facts;
    const studied=recent().length;
    $('total').textContent=studied+' of '+ids.size+' studied';
    document.querySelector('.meter i').style.width=100*studied/ids.size+'%';
    $('saving').textContent=tree.mode();
    $('counts').innerHTML=Object.entries(subjects).map(([sub,title])=>{
      const members=points.filter(t=>t.group===sub);
      const n=members.filter(t=>facts[t.id]).length;
      return '<a class="'+sub+'" href="'+routes[sub]+'">'+title+' <strong>'+n+'/'+members.length+'</strong></a>';
    }).join('');
    const next=suggestion();
    $('suggest').hidden=!!selected||!next;
    if(next)$('suggest').querySelector('strong').textContent=name(next);
    $('suggest').onclick=()=>open(next);
    $('inspect').hidden=!selected;
    $('back-map').hidden=!selected;
    $('title').hidden=!!selected;
    if(selected)inspect(selected);
    network(facts,selected,reset);
  }
  function open(id){
    reading=null;
    selected=ids.has(id)?id:null;
    if($('dialog').open)$('dialog').close();
    closeSearch();
    $('find').value='';
    $('find').blur();
    history.replaceState(null,'',location.pathname+(selected?'#'+selected:''));
    render(true);
    $('inspect').scrollTop=0;
  }
  function overview(){
    const learned=recent();
    if(!learned.length){
      dialog('My tree','<p>Study your first topic to grow a personal branch. Each new topic brings related concepts into view.</p>'+
        ['geo:NPL','body:left-lung','mind:feedback-loops','systems:scarcity'].map(id=>button(id,esc(name(id))+' · '+subjects[group(id)]+' →')).join(''));
      return;
    }
    const subjectsSeen=[...new Set(learned.map(group))];
    const groups=subjectsSeen.map(sub=>{
      const entries=learned.filter(id=>group(id)===sub);
      const sections=new Map();
      for(const id of entries){
        const section=catalog[id]?.[1]||field(id);
        if(!sections.has(section))sections.set(section,[]);
        sections.get(section).push(id);
      }
      let body='';
      for(const [category,items] of sections){
        const leaves=items.map(id=>{
          const nearby=neighbors(id);
          const buds=nearby.map(([target,reason])=>button(target,
            '<span>'+esc(name(target))+'<small>'+esc(facts[target]?reason:subjects[group(target)])+'</small></span>'+(facts[target]?'✓':lock(target)||'→'),
            'bud'+(facts[target]?' earned':''))).join('');
          return '<details class="twig" '+(id===learned[0]?'open':'')+'><summary>'+esc(name(id))+'<small>'+kinds[facts[id].kind]+' · '+date(facts[id].at)+'</small></summary>'+
            button(id,'Open path →','plain')+'<div class="buds">'+buds+'</div></details>';
        }).join('');
        body+='<details class="limb" '+(items.includes(learned[0])||sections.size===1?'open':'')+'><summary>'+esc(category)+' · '+items.length+'</summary>'+leaves+'</details>';
      }
      return '<section class="trunk '+sub+'"><h3>'+subjects[sub]+' · '+entries.length+'</h3>'+body+'</section>';
    });
    dialog('My tree','<p>Expand a topic to see where it leads. Checkmarks show earlier learning. Locks show readings that need earlier topics.</p><div class="forest">'+groups.join('')+'</div>');
  }
  $('overview').onclick=overview;
  const input=$('find');
  let mine=false,index=-1;
  const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').replace(/[’']/g,'').toLowerCase().trim();
  const search=points.map(t=>({
    id:t.id,label:normalize(t.name),capital:t.group==='geo'?normalize(catalog[t.id][3]):null,
    keywords:normalize([t.id,subjects[t.group],t.category,t.region,field(t.id),...(catalog[t.id]?.slice(3)||[]),nodes[t.id]?.text,...Object.values(notes[t.id]||{})].join(' '))
  }));
  function highlight(n){
    const items=$('items').children;
    if(!items.length)return;
    if(index>=0)items[index].classList.remove('highlight');
    index=(n+items.length)%items.length;
    const row=items[index];
    row.classList.add('highlight');
    input.setAttribute('aria-activedescendant',row.id);
    row.scrollIntoView({block:'nearest'});
  }
  function showSearch(){
    const term=normalize(input.value);
    const rank=r=>r.label===term?0:facts[r.id]&&r.capital===term?1:r.label.startsWith(term)?2:r.label.includes(term)?3:4;
    const matches=search.filter(r=>(!mine||facts[r.id])&&term.split(/\s+/).every(part=>
      r.label.includes(part)||normalize(subjects[group(r.id)]).includes(part)||(facts[r.id]&&r.keywords.includes(part))));
    matches.sort((a,b)=>rank(a)-rank(b)||(facts[b.id]?.at||0)-(facts[a.id]?.at||0)||a.label.localeCompare(b.label));
    $('results').hidden=false;
    input.setAttribute('aria-expanded',true);
    input.removeAttribute('aria-activedescendant');
    $('mine').setAttribute('aria-pressed',mine);
    $('all').setAttribute('aria-pressed',!mine);
    $('size').textContent=matches.length?matches.length+' found':'No matches';
    $('items').innerHTML=matches.map(({id},i)=>entry(id,subjects[group(id)]+' · '+(facts[id]&&group(id)==='geo'?catalog[id][3]+' · ':'')+status(id))
      .replace('<button','<button role="option" tabindex="-1" id="match-'+i+'"')).join('');
    $('items').scrollTop=0;index=-1;
    if(term)highlight(0);
  }
  function closeSearch(){
    $('results').hidden=true;
    input.setAttribute('aria-expanded',false);
    input.removeAttribute('aria-activedescendant');
  }
  input.onfocus=input.oninput=showSearch;
  input.onclick=()=>{if($('results').hidden)showSearch()};
  $('mine').onclick=()=>{mine=true;input.focus();showSearch()};
  $('all').onclick=()=>{mine=false;input.focus();showSearch()};
  input.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();closeSearch();input.blur();return}
    if(!['Enter','ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    if($('results').hidden)showSearch();
    if(e.key==='Enter')$('items').children[Math.max(0,index)]?.click();
    else highlight(index+(e.key==='ArrowDown'?1:-1));
  };
  document.addEventListener('keydown',e=>{
    if($('dialog').open||e.target===input)return;
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();input.focus()}
    if(e.key==='Escape'){
      if(!$('results').hidden)closeSearch();
      else if(selected)open(null);
    }
  });
  document.addEventListener('click',e=>{
    const target=e.target.closest('[data-id]');
    if(target)open(target.dataset.id);
    else if(!e.target.closest('#searchbox'))closeSearch();
  });
  $('close').onclick=()=>$('dialog').close();
  $('dismiss').onclick=$('fit').onclick=$('back-map').onclick=()=>open(null);
  $('help').onclick=()=>dialog('How the tree works',
    '<p>Search for a topic or choose a dot. Select a subject symbol to zoom in. Drag to move, pinch or scroll to zoom, and use the four corners to fit the network.</p>'+
    '<p>Learning links connect ideas across subjects. Fainter lines also group related topics, such as neighboring countries and structures in the same body system.</p>'+
    '<p>Choose Learn about to open a lesson. Refresher notes appear after study. Mark a profile or reading studied to light up its dot and subject symbol. A line lights up when you’ve studied both topics it connects. Select a locked reading to see its prerequisites.</p>'+
    '<p>My tree lists what you’ve learned. Save &amp; transfer lets you keep progress after closing this tab.</p>');
  function start(){
    const hash=location.hash.slice(1);
    const path=new URLSearchParams(location.search).get('path');
    const first=path&&source.links.find(([,,paths])=>paths.includes(path));
    open(ids.has(hash)?hash:first?.[0]);
  }
  tree.ui={dialog,ids,start,esc,saveRequested:location.hash==='#save'};
  start();
  addEventListener('hashchange',start);
  addEventListener('polymath-progress',()=>render());
  addEventListener('pageshow',e=>{if(e.persisted)render()});
})();
