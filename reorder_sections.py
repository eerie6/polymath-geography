from pathlib import Path
import json,shutil,zipfile,sqlite3,tempfile
R=Path.cwd();p=R/'build_geography.py';s=p.read_text(encoding='utf-8')
s=s.replace('<h2>4 · Main language(s)</h2><p>{{Language}}</p><h2>5 · Known for</h2>{{Known}}','<h2>4 · Known for</h2>{{Known}}')
s=s.replace("        vals[6]+=r.get('language_guide_html','')", "        vals[6]+=r.get('language_guide_html','')\n        vals[7]+='<h2>5 · Main language(s)</h2><div>'+vals[6]+'</div>'")
s=s.replace("ANSWER=ANSWER.replace('<h2>4 · Main language(s)</h2>','<img class=\"locator\" src=\"{{Locator}}\"><h2>4 · Main language(s)</h2>')", "ANSWER=ANSWER.replace('<h2>4 · Known for</h2>','<img class=\"locator\" src=\"{{Locator}}\"><h2>4 · Known for</h2>')")
s=s.replace('main language(s); known-for anchors;', 'known-for anchors; main language(s);')
p.write_text(s,encoding='utf-8')
p=R/'study-guide-template.html';s=p.read_text(encoding='utf-8')
a='<section class="language-section"><h3>4 · Main language(s)</h3><p>${esc(r.language)}</p>${r.language_guide_html||""}</section>'
b='<section><h3>5 · Known for</h3><ul>${r.anchors.map(x=>`<li>${esc(x)}</li>`).join(\'\')}</ul></section>'
assert a+b in s
s=s.replace(a+b,b.replace('5 ·','4 ·')+a.replace('4 ·','5 ·'));p.write_text(s,encoding='utf-8')
import build_geography as g
rows=json.loads((g.OUT/'countries.json').read_text(encoding='utf-8'));g.export_anki(rows);g.export_html(rows);g.write_readme(rows)
shutil.copy2(g.OUT/'Polymath Geography.apkg',g.OUT/'Polymath Geography - reordered.apkg')
with zipfile.ZipFile(g.OUT/'Polymath Geography.apkg') as z:
 db=R/'order-check.anki2';db.write_bytes(z.read('collection.anki2'));c=sqlite3.connect(db)
 models=json.loads(c.execute('select models from col').fetchone()[0]);model=next(iter(models.values()))
 for f, in c.execute('select flds from notes'):
  fields=f.split('\x1f');answer=model['tmpls'][0]['afmt']
  for field,value in zip(model['flds'],fields):answer=answer.replace('{{'+field['name']+'}}',value)
  headings=['4 · Known for','5 · Main language(s)','6 · Currency used','7 · Estimated population','8 · Founding / independence','9 · Total land area']
  positions=[answer.index(h) for h in headings];assert positions==sorted(positions)
  assert all(answer.count(h)==1 for h in headings)
 c.close();db.unlink()
print('All 195 Anki profiles have sections 4–9 in the requested order, once each.')
