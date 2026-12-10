from pathlib import Path
p=Path('study-guide-template.html')
s=p.read_text(encoding='utf-8')
s=s.replace('</head>', '<style>dialog{width:94vw;height:92vh;max-width:1600px;max-height:96vh;padding:12px;border:1px solid #b5c7c7;border-radius:8px;overflow:auto}dialog::backdrop{background:#173b42bb}dialog img{display:block;width:1500px;max-width:none}#closemap{position:sticky;top:0;left:0;z-index:2;background:#173b42;color:white}.enlarge{margin:10px 0;font-size:14px}</style></head>')
s=s.replace('and numbered"></div>', 'and numbered"><button class="enlarge" data-enlarge>Enlarge map</button></div>')
s=s.replace('alt="Identify the country highlighted in blue"><p', 'alt="Identify the country highlighted in blue"><button class="enlarge" data-enlarge>Enlarge map</button><p')
s=s.replace('</main><script>', '<dialog id="mapdialog" aria-label="Enlarged country map"><button id="closemap">Close map</button><img id="largemap" alt="Enlarged country and neighbor map"></dialog></main><script>')
s=s.replace("chooseRegion(region);", "chooseRegion(region);$('card').addEventListener('click',e=>{if(e.target.closest('[data-enlarge]')){$('largemap').src=items[index].map;$('mapdialog').showModal()}});$('closemap').onclick=()=>$('mapdialog').close();")
p.write_text(s,encoding='utf-8')
