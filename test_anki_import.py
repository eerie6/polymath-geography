from pathlib import Path
import sys,json,zipfile,sqlite3,re,tempfile
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'.anki-check-deps'))
from anki.collection import Collection
from anki.import_export_pb2 import ImportAnkiPackageOptions

kit=ROOT/'Geography Study Kit'
package=kit/'Polymath Geography - image fix.apkg'
expansion_test='--expansion' in sys.argv
language_test='--languages' in sys.argv or expansion_test
land_test='--land-area' in sys.argv or language_test
history_test='--population-history' in sys.argv or land_test
currency_test='--currency' in sys.argv or history_test
if currency_test:package=kit/'Polymath Geography - with currencies.apkg'
if history_test:package=kit/'Polymath Geography - population and history.apkg'
if land_test:package=kit/'Polymath Geography - with land area.apkg'
if language_test:package=kit/'Polymath Geography - language recognition.apkg'
if expansion_test:package=kit/'Polymath Geography - expanded dark edition.apkg'
work=Path(tempfile.mkdtemp(prefix='anki-media-import-',dir=ROOT))
# Reconstruct the previously delivered media-field format for an upgrade test.
with zipfile.ZipFile(package) as z:
    dbpath=work/'legacy.anki2';dbpath.write_bytes(z.read('collection.anki2'))
    db=sqlite3.connect(dbpath)
    for nid,flds in db.execute('select id,flds from notes').fetchall():
        f=flds.split('\x1f')
        for i in [3,4,10]:f[i]=re.search('src="([^"]+)"',f[i])[1]
        db.execute('update notes set flds=?,mod=mod-3600 where id=?',('\x1f'.join(f),nid))
    models=json.loads(db.execute('select models from col').fetchone()[0])
    for model in models.values():
        model['mod']-=3600
        for t in model['tmpls']:
            for side in ['qfmt','afmt']:
                for name,cls in [('Flag','flag'),('Map','map'),('Locator','locator')]:
                    t[side]=t[side].replace('{{'+name+'}}','<img class="'+cls+'" src="{{'+name+'}}">')
    db.execute('update col set models=?',(json.dumps(models),));db.commit();db.close()
    with zipfile.ZipFile(work/'legacy.apkg','w',zipfile.ZIP_DEFLATED) as legacy:
        for name in z.namelist():legacy.writestr(name,dbpath.read_bytes() if name=='collection.anki2' else z.read(name))

col=Collection(str(work/'collection.anki2'))
options=col._backend.get_import_anki_package_presets()
baseline=kit/'Polymath Geography - image fix.apkg' if currency_test else work/'legacy.apkg'
if history_test:baseline=kit/'Polymath Geography - with currencies.apkg'
if land_test:baseline=kit/'Polymath Geography - population and history.apkg'
if language_test:baseline=kit/'Polymath Geography - reviewed.apkg'
if expansion_test:baseline=kit/'Polymath Geography - reordered.apkg'
col._backend.import_anki_package(package_path=str(baseline),options=options)
legacy_media=col._backend.check_media()
cid=col.db.scalar('select id from cards limit 1')
col.db.execute('update cards set type=2,queue=2,ivl=10,reps=3,due=42 where id=?',cid)
before=col.db.all('select id,nid,ord,type,queue,ivl,reps,due from cards order by id')
col._backend.import_anki_package(package_path=str(package),options=options)
after=col.db.all('select id,nid,ord,type,queue,ivl,reps,due from cards order by id')
assert before==after,'Existing card identities and scheduling must survive update'
assert col.db.scalar('select count(*) from notes')==195
assert col.db.scalar('select count(*) from cards')==780
check=col._backend.check_media()
assert not check.missing,list(check.missing)
if expansion_test:
    assert len(check.unused)==390 and all(x.startswith(('geo_','locator_')) for x in check.unused)
else:assert not check.unused,list(check.unused)
expected_land=json.loads((ROOT/'land-area-content.json').read_text(encoding='utf-8'))
rendered_images=0
for cid in col.db.list('select id from cards'):
    card=col.get_card(cid)
    if currency_test:assert card.answer().count(('9' if expansion_test else '6')+' · Currency used')==1
    if expansion_test:
        answer=card.answer()
        heads=['4 · Known for','5 · Why this place matters','6 · Main language(s)','7 · Physical geography','8 · Climate and seasons','9 · Currency used','10 · Estimated population','11 · Founding / independence','12 · Total land area']
        positions=[answer.index(h) for h in heads];assert positions==sorted(positions)
        assert 'Capital:' in answer
        for field,prefix,ext in [('Map','geo','png'),('Locator','locator','png'),('Flag','flag','svg')]:
            src=re.search('src="([^"]+)"',card.note()[field])[1]
            assert (Path(col.media.dir())/src).read_bytes()==(kit/'media'/f"{prefix}_{card.note()['ISO'].lower()}.{ext}").read_bytes()
    if language_test:
        assert 'LOOK FOR:' in card.answer()
        assert 'LOOKALIKE WARNING:' in card.answer()
        assert '10 · Identify' not in card.answer()
    if land_test:
        assert card.answer().count(('12' if expansion_test else '9')+' · Total land area')==1
        assert card.note()['ISO'] in expected_land
        assert expected_land[card.note()['ISO']]['land_area'] in card.answer()
    if history_test:
        assert card.answer().count(('10' if expansion_test else '7')+' · Estimated population')==1
        assert card.answer().count(('11' if expansion_test else '8')+' · Founding / independence')==1
        assert '1 July 2026' in card.answer()
    for content in [card.question(),card.answer()]:
        for src in re.findall('<img\\b[^>]*src="([^"]+)"',content):
            assert (Path(col.media.dir())/src).is_file(),src
            rendered_images+=1
assert rendered_images==2925,rendered_images
sample=col.db.scalar("select cards.id from cards join notes on notes.id=cards.nid where notes.flds like 'DZA'+char(31)+'%' and cards.ord=0")
# Locate Algeria without relying on SQL string concatenation conventions.
sample=next(cid for cid in col.db.list('select id from cards where ord=0') if col.get_card(cid).note()['ISO']=='DZA')
card=col.get_card(sample)
from urllib.parse import quote
base=Path(col.media.dir()).as_uri()+'/'
(work/'imported-algeria.html').write_text('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><base href="'+base+'"><body class="card nightMode" style="background:#000">'+card.question(),encoding='utf-8')
report={'engine':'Anki 26.9.5','legacy_unused_images':len(legacy_media.unused),'corrected_missing_images':len(check.missing),'corrected_unused_images':len(check.unused),'rendered_image_references_checked':rendered_images,'upgrade_preserves_existing_card_ids_and_review_scheduling':before==after,'notes':195,'cards':780,'sample':str(work/'imported-algeria.html'),'limitation':'Desktop Anki engine tested; Android-device verification still needed.'}
col.close()
if land_test:report['all_780_answers_include_correct_land_area']=True
if currency_test:report['all_780_answers_include_currency']=True
(kit/('Expanded edition validation.json' if expansion_test else 'Language update validation.json' if language_test else 'Land area validation.json' if land_test else 'Population history validation.json' if history_test else 'Currency update validation.json' if currency_test else 'Image fix validation.json')).write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report,indent=2))
