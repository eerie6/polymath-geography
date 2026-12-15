// The public site shares one record across topics. No writes to a server.
(() => {
  const key = 'polymath-learning-v1';
  const kinds = ['study', 'assisted', 'recall', 'applied'];
  const blank = () => ({version:1, facts:{}, lesson:null, focus:''});
  let transient = blank(), unavailable = false;
  function read() {
    if (unavailable) return transient;
    try {
      const raw = localStorage.getItem(key) || sessionStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch { unavailable = true }
    return transient;
  }
  function persistent() {
    try { return !unavailable && localStorage.getItem(key)!==null }
    catch { return false }
  }
  function store(record, keep=persistent()) {
    transient = record;
    try {
      const dest=keep?localStorage:sessionStorage, other=keep?sessionStorage:localStorage;
      dest.setItem(key, JSON.stringify(record));
      other.removeItem(key);
      unavailable=false;
    } catch { unavailable=true }
    window.dispatchEvent(new Event('polymath-progress'));
    return !unavailable;
  }
  function mode(){
    return unavailable?'Storage unavailable · export before leaving':persistent()?'Saved on this device':'This tab only';
  }
  function earn(id, kind='study') {
    const data=read(), previous=data.facts[id];
    if (!/^(geo:[A-Z]{3}|(body|mind|link|systems):[a-z0-9-]+)$/.test(id) || !kinds.includes(kind)) return;
    const best=previous && kinds.indexOf(previous.kind)>kinds.indexOf(kind) ? previous.kind : kind;
    data.facts[id]={kind:best, at:Date.now()};
    data.focus=id;
    store(data);
  }
  function lesson(value){
    const data=read();
    data.lesson=value;
    store(data);
  }
  function combine(base,incoming){
    const out={...base,facts:{...base.facts}};
    for (const [id,item] of Object.entries(incoming.facts)){
      const prev=out.facts[id];
      out.facts[id]=!prev ? item : {
        at:Math.max(item.at,prev.at),
        kind:kinds[Math.max(kinds.indexOf(item.kind),kinds.indexOf(prev.kind))]
      };
    }
    if(!base.lesson || (incoming.lesson && incoming.lesson.reached>base.lesson.reached))
      out.lesson=incoming.lesson;
    if(!out.focus)out.focus=incoming.focus;
    return out;
  }
  // Reconstruct from an allowlist. Never import arbitrary browser storage or HTML.
  function requireValid(ok) {if (!ok) throw new Error('Invalid progress data')}
  function record(x) {return x!==null && typeof x==='object' && !Array.isArray(x)}
  function integer(x,max) {requireValid(Number.isSafeInteger(x)&&x>=0&&x<=max);return x}
  function flag(x) {requireValid(x===undefined||typeof x==='boolean');return !!x}
  function checkLesson(l){
    if(l===null)return null;
    requireValid(record(l) && Array.isArray(l.gaps) && l.gaps.length===4 && record(l.answers));
    const reached=integer(l.reached,4);
    requireValid(Array.isArray(l.views)&&l.views.length<=3);
    const result={reached,page:integer(l.page,reached),view:integer(l.view,2),
      height:integer(l.height,2),views:l.views.map(i=>integer(i,2)),room:flag(l.room),
      gap:integer(l.gap,3),test:integer(l.test,2),answers:{},preview:flag(l.preview),delayed:flag(l.delayed),
      gaps:l.gaps.map(g=>{
        requireValid(record(g));
        return {tries:integer(g.tries??0,1000000),solved:flag(g.solved),hint:flag(g.hint),
          revealed:flag(g.revealed),revisited:flag(g.revisited)};
      })};
    for (const [i,answer] of Object.entries(l.answers)){
      requireValid(/^[0-4]$/.test(i));
      result.answers[i]=integer(answer,2);
    }
    if(l.completed!==undefined)result.completed=integer(l.completed,8640000000000000-86400000);
    requireValid(reached!==4 || !!result.completed);
    return result;
  }
  function validate(raw,allowed){
    requireValid(record(raw)&&raw.format==='Polymath Learning'&&raw.version===1&&record(raw.facts));
    const data=blank();
    for(const [id,item] of Object.entries(raw.facts)){
      requireValid(allowed.has(id)&&record(item)&&kinds.includes(item.kind));
      data.facts[id]={kind:item.kind,at:integer(item.at,8640000000000000)};
    }
    data.lesson=checkLesson(raw.lesson);
    requireValid(raw.focus===''||allowed.has(raw.focus));
    data.focus=raw.focus;
    return data;
  }
  addEventListener('storage',e=>{if(e.key===key||!e.key)window.dispatchEvent(new Event('polymath-progress'))});
  window.PolymathTree={read,persistent,store,mode,earn,lesson,combine,validate,blank,checkLesson};
})();
