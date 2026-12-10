from pathlib import Path
import json,sqlite3,zipfile,tempfile,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parent
KIT=ROOT/'Geography Study Kit'
rows=json.loads((KIT/'countries.json').read_text(encoding='utf-8'))
assert len(rows)==195 and len({r['iso'] for r in rows})==195
assert all(r['language'] and len(r['anchors'])>=2 for r in rows)
assert all(r.get('currency') and r.get('currency_codes') for r in rows)
assert all((KIT/'media'/r[k]).is_file() for r in rows for k in ['map','flag','locator'])
for r in rows:ET.fromstring((KIT/'media'/r['flag']).read_text(encoding='utf-8'))
report=json.loads((KIT/'map-validation.json').read_text())
assert len(report)==195
assert not {k:v['missing'] for k,v in report.items() if v['missing']}
counts={c:sum(r['continent']==c for r in rows) for c in sorted({r['continent'] for r in rows})}
assert counts=={'Africa':54,'Asia':48,'Europe':44,'North America':23,'Oceania':14,'South America':12},counts
with zipfile.ZipFile(KIT/'Polymath Geography.apkg') as z:
    assert z.testzip() is None
    media=json.loads(z.read('media'))
    assert len(media)==585 and len(set(media.values()))==585
    expected={r[k] for r in rows for k in ['map','flag','locator']}
    assert set(media.values())==expected
    for n,filename in media.items():assert z.read(n)==(KIT/'media'/filename).read_bytes()
    dbpath=KIT/'validation-collection.anki2';dbpath.write_bytes(z.read('collection.anki2'))
    con=sqlite3.connect(dbpath)
    nc=con.execute('select count(*) from notes').fetchone()[0]
    cc=con.execute('select count(*) from cards').fetchone()[0]
    assert (nc,cc)==(195,780),(nc,cc)
    fields=[row[0].split('\x1f') for row in con.execute('select flds from notes')]
    assert all(len(f)==11 for f in fields)
    assert all(f[7].count('6 · Currency used')==1 for f in fields)
    references=[]
    for f in fields:
        for index in [3,4,10]:
            refs=re.findall(r'<img\b[^>]*\bsrc="([^"]+)"',f[index])
            assert len(refs)==1,('Media must be a complete img reference in its note field',f[0],index)
            references.extend(refs)
    assert set(references)==expected and len(references)==585
    models=json.loads(con.execute('select models from col').fetchone()[0])
    model=next(iter(models.values()))
    assert len(model['tmpls'])==4
    assert all('src="{{' not in t[s] for t in model['tmpls'] for s in ['qfmt','afmt'])
    assert '{{Name}}' not in model['tmpls'][0]['qfmt'] and '{{Name}}' not in model['tmpls'][1]['qfmt']
    assert all(t['afmt'].count('Main language(s)')==1 for t in model['tmpls'])
    con.close();dbpath.unlink()
assert '#d32011' not in (KIT/'media/flag_afg.svg').read_text(encoding='utf-8')
result={'country_profiles':nc,'anki_cards':cc,'embedded_media_files':len(media),'continent_counts':counts,'all_listed_neighbors_shown_and_numbered':True,'all_svg_flags_parse':True,'apkg_zip_and_database_valid':True,'validation_date':'2026-12-08','limitations':'No on-device AnkiDroid import test; country summaries are editorial, not exhaustively fact-checked.'}
(KIT/'Validation report.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result,indent=2))
