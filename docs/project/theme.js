const root=document.documentElement;
try{if(localStorage.getItem('polymath-theme')==='light')root.dataset.theme='light'}catch{}
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.querySelector('#theme');
 const label=()=>button.textContent=root.dataset.theme==='light'?'Dark mode':'Light mode';
 label();
 button.onclick=()=>{
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.setItem('polymath-theme',root.dataset.theme)}catch{}
  label();
 };
 const copy=document.querySelector('#copy');
 if(copy)copy.onclick=async()=>{
  const citation=document.querySelector('blockquote'),result=document.querySelector('#result');
  try{await navigator.clipboard.writeText(citation.textContent);result.textContent='Citation copied.'}
  catch{const r=document.createRange();r.selectNodeContents(citation);getSelection().removeAllRanges();getSelection().addRange(r);result.textContent='Text selected. Use Copy on your device.'}
 };
});
