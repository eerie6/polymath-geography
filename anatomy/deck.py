"""Run after node anatomy/cards.cjs. Uses genanki and Pillow for packaging."""
import sys,json,html,zipfile,sqlite3,io
from pathlib import Path
sys.path.insert(0,'.tools/anatomy/deps')
import genanki
from PIL import Image
D=Path('.tools/anatomy/cards')
def read(f):return (Path('anatomy')/f).read_text(encoding='utf-8-sig')
rows=[r for r in json.loads(read('profiles.json')) if not r.get('parent')]
deck=genanki.Deck(1740285632,'Polymath Anatomy')
model=genanki.Model(1740285633,'Polymath Anatomy • Recognition',fields=[{'name':k} for k in ['Key','Region','Diagram','Answer','Role','Tip','Sources']],templates=[dict(name='Identify',qfmt='<small>{{Region}} · ANTERIOR</small><p>Name the teal structure</p>{{Diagram}}',afmt='{{FrontSide}}<hr id="answer"><h2>{{Answer}}</h2><p>{{Role}}</p><p>{{Tip}}</p>{{Sources}}')],css='.card{background:#171b1e;color:#fafafa;font:18px/1.5 Georgia,serif;text-align:center}img{max-width:100%;width:480px}small,summary{color:#a9bac3}h2{color:#84e9dc}details{font:12px/1.5 sans-serif;text-align:left;overflow-wrap:anywhere;white-space:pre-wrap}')
files=[]
credit='<details><summary>Model credits</summary>'+html.escape(read('hra.txt')+'\n'+read('ATTRIBUTION.md'))+'</details>'
for r in rows:
 im=Image.frombytes('RGBA',(480,480),(D/(r['id']+'.rgba')).read_bytes())
 name='polymath_anatomy_'+r['id']+'.png'
 im.save(D/name)
 files.append(str(D/name))
 tip=r['tip']+(' · Motor supply: '+r['nerve'] if 'nerve' in r else '')
 deck.add_note(genanki.Note(model=model,guid=genanki.guid_for('polymath-anatomy',r['id']),fields=[r['id'],r['region'],'<img src="'+name+'">',html.escape(r['name']),html.escape(r['role']),html.escape(tip),credit],tags=[r['system']]))
out='docs/downloads/Polymath Anatomy.apkg'
genanki.Package(deck,media_files=files).write_to_file(out)
with zipfile.ZipFile(out) as z:
 assert len(json.loads(z.read('media')))==len(rows)
 conn=sqlite3.connect(':memory:');conn.deserialize(z.read('collection.anki2'))
 assert conn.execute('select count(distinct guid) from notes').fetchone()[0]==len(rows)
 print('Verified',len(rows),'notes and images')
