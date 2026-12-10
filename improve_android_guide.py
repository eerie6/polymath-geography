from pathlib import Path
p=Path('study-guide-template.html');s=p.read_text(encoding='utf-8')
s=s.replace('</head>','''<style>
/* Small Android screens: keep controls and long country names inside the viewport. */
button,select{min-height:48px;touch-action:manipulation}select{font-size:16px}
.top>div{min-width:0}.top>div:first-child{flex-shrink:0}h2{overflow-wrap:anywhere}
.controls label{max-width:100%}.details section{min-width:0}.details .note{margin:10px 0 0}
.navigation button{flex:1;min-width:0;padding:10px 6px}.sources a{overflow-wrap:anywhere}
@media(max-width:380px){main{padding:10px}.top{gap:12px;padding:16px 12px}.top .flag{width:70px}.controls label{width:100%}select{width:100%}}
dialog[open]{overscroll-behavior:contain}dialog.fallback{display:block;position:fixed;inset:2vh 3vw;margin:0;z-index:1000;background:white;box-shadow:0 0 0 100vmax #173b42bb}
</style></head>''',1)
s=s.replace('<main><nav','<main><noscript><p>This guide needs JavaScript. Open the downloaded HTML file in a browser such as Chrome, rather than a file preview.</p></noscript><nav',1)
s=s.replace("$('mapdialog').showModal()", "openMapDialog()")
s=s.replace("$('closemap').onclick=()=>$('mapdialog').close();", """$('closemap').onclick=()=>{const d=$('mapdialog');if(typeof d.close==='function')d.close();else d.removeAttribute('open');d.classList.remove('fallback');$('largemap').removeAttribute('src')};
function openMapDialog(){const d=$('mapdialog');if(typeof d.showModal==='function')d.showModal();else{d.setAttribute('open','');d.classList.add('fallback')}}""")
p.write_text(s,encoding='utf-8')
import build_geography as b,json
b.export_html(json.loads((b.OUT/'countries.json').read_text(encoding='utf-8')))
