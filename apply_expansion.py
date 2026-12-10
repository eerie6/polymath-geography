from pathlib import Path
import json
R=Path.cwd();p=R/'geography-expansion-content.json';out=json.loads(p.read_text(encoding='utf-8'))
updates={'TZA':'https://oagmis.oag.go.tz/portal/acts/52','MMR':'https://ungegn.un.org/dashboard/cities/details?id=104','PLW':'https://data.un.org/legacy/en/iso/pw.html','SSD':'https://data.un.org/legacy/en/iso/ss.html'}
for iso,url in updates.items():out[iso]['expansion_sources']=[(label,url if label=='Capital reference' else old) for label,old in out[iso]['expansion_sources']]
for v in out.values():v['expansion_sources'].append(('Season conventions: NOAA','https://www.ncei.noaa.gov/news/meteorological-versus-astronomical-seasons'))
p.write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
p=R/'build_geography.py';s=p.read_text(encoding='utf-8')
if 'EXPANSION=' not in s:
 s=s.replace('LANG_GUIDES=',"EXPANSION=json.loads((ROOT/'geography-expansion-content.json').read_text(encoding='utf-8')) if (ROOT/'geography-expansion-content.json').exists() else {}\nLANG_GUIDES=",1)
 s=s.replace('        rows.append(row)',"        if iso in EXPANSION:\n            row.update(EXPANSION[iso]);row['sources']+=row['expansion_sources']\n        rows.append(row)")
 s=s.replace("        vals[6]+=r.get('language_guide_html','')", "        vals[1]+='<span class=\"capital\"> · Capital: '+html.escape(r.get('capital',''))+'</span>'\n        vals[7]+='<h2>5 · Why this place matters</h2><p>'+html.escape(r.get('why_matters',''))+'</p>'\n        vals[6]+=r.get('language_guide_html','')")
 s=s.replace('5 · Main language(s)','6 · Main language(s)')
 s=s.replace("        if r.get('currency'):","        vals[7]+='<h2>7 · Physical geography</h2><p>'+html.escape(r.get('physical_geography',''))+'</p><h2>8 · Climate and seasons</h2><p>'+html.escape(r.get('climate_seasons',''))+'</p>'\n        if r.get('currency'):",1)
 for old,new in [('6 · Currency used','9 · Currency used'),('7 · Estimated population','10 · Estimated population'),('8 · Founding / independence','11 · Founding / independence'),('9 · Total land area','12 · Total land area')]:s=s.replace(old,new)
 s=s.replace('def export_anki(rows):',"CSS+='\\n.card{background:#10191f;color:#e4edf0}.eyebrow,.note,.sources{color:#b5c7cc}h2,a{color:#7ed4df}.capital{font-size:17px;font-weight:normal;color:#b5c7cc}.language-example mark{background:#63551e;color:#fff3bf}\\n'\n\ndef export_anki(rows):")
 # Native generated maps use a dark canvas; preserve flag pixels and colored geography.
 a=s.index('def make_map(');b=s.index('def continent(',a);part=s[a:b].replace("'#fbfcf8'","'#10191f'").replace("color='#263f46'","color='#c6d9df'").replace("color='#596f74'","color='#a7bdc5'");s=s[:a]+part+s[b:]
 a=s.index('def make_locator(');b=s.index("\nCSS+='",a);part=s[a:b].replace("'#fbfcf8'","'#10191f'").replace("fill='#263f46'","fill='#c6d9df'").replace("fill='#526b71'","fill='#a7bdc5'");s=s[:a]+part+s[b:]
 p.write_text(s,encoding='utf-8')
p=R/'study-guide-template.html';s=p.read_text(encoding='utf-8')
s=s.replace('<html lang="en">','<html lang="en" data-theme="dark">')
s=s.replace('<h2>${esc(r.name)}</h2>','<h2>${esc(r.name)} <span class="capital">· Capital: ${esc(r.capital||"")}</span></h2>')
s=s.replace('<section class="language-section"><h3>5 · Main language(s)</h3>', '<section class="connection-section"><h3>5 · Why this place matters</h3><p>${esc(r.why_matters||"")}</p></section><section class="language-section"><h3>6 · Main language(s)</h3>')
s=s.replace('<section><h3>6 · Currency used</h3>','<section><h3>7 · Physical geography</h3><p>${esc(r.physical_geography||"")}</p></section><section><h3>8 · Climate and seasons</h3><p>${esc(r.climate_seasons||"")}</p></section><section><h3>9 · Currency used</h3>')
for a,b in [('7 · Estimated population','10 · Estimated population'),('8 · Founding / independence','11 · Founding / independence'),('9 · Total land area','12 · Total land area')]:s=s.replace(a,b)
s=s.replace('<main><noscript>','<main><button id="theme-toggle" type="button" aria-label="Switch to light mode">Light mode</button><noscript>')
css=''' .capital{font-size:17px;font-weight:400;color:var(--muted)}.connection-section{grid-column:1/-1}#theme-toggle{margin-bottom:18px}html[data-theme=dark]{color-scheme:dark;--paper:#10191f;--ink:#e4edf0;--muted:#b5c7cc;--teal:#7ed4df;--line:#3e5661}html[data-theme=dark] article,html[data-theme=dark] button,html[data-theme=dark] select,html[data-theme=dark] dialog,html[data-theme=dark] .map-tools{background:#192830;color:#e4edf0}html[data-theme=dark] button[aria-pressed=true],html[data-theme=dark] button.primary{background:#245763;color:#fff}html[data-theme=dark] .note{background:#303326;color:#e4edf0}html[data-theme=dark] a{color:#7ed4df}html[data-theme=dark] .language-example mark{background:#63551e;color:#fff3bf}html[data-theme=dark] .language-guide{border-color:#3e5661}'''
if '#theme-toggle{margin-bottom' not in s:s=s.replace('</head>','<style>'+css+'</style></head>')
s=s.replace("const DATA=/*COUNTRY_DATA*/[];", """const DATA=/*COUNTRY_DATA*/[];
try{document.documentElement.dataset.theme=localStorage.getItem('polymath-theme')||'dark'}catch(e){}
function themeButton(){const dark=document.documentElement.dataset.theme==='dark';document.getElementById('theme-toggle').textContent=dark?'Light mode':'Dark mode';document.getElementById('theme-toggle').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')}
document.getElementById('theme-toggle').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('polymath-theme',t)}catch(e){}themeButton()};themeButton();""")
s=s.replace('Country-overview links are further reading.','Physical geography and climate use broad historical CIA reference descriptions, with separately sourced additions for Palestine and South Sudan. These are not current weather forecasts or recent climate normals. Why this place matters is an editorial learning connection grounded in those descriptions. Country-overview links are further reading.')
p.write_text(s,encoding='utf-8')
import build_geography as b
rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'))
for r in rows:
 r.update(out[r['iso']]);r['sources']=[x for x in r['sources'] if not x[0].startswith(('Physical geography:','Climate:','Capital reference','Season conventions:'))]+r['expansion_sources']
(b.OUT/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
(b.OUT/'Geography expansion sources.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
print('Updated templates, sections, dark theme and all country data.')
