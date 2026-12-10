from pathlib import Path
import json,shutil
R=Path.cwd();K=R/'Geography Study Kit';rows=json.loads((K/'countries.json').read_text(encoding='utf-8'));lines=(R/'country-connections.txt').read_text(encoding='utf-8-sig').splitlines();d=dict(x.split('|',1) for x in lines if x);assert len(lines)==len(d)==195 and set(d)=={r['iso'] for r in rows};assert len(set(d.values()))==195
h=json.loads((R/'founding-cia-extracted.json').read_text(encoding='utf-8'));out=json.loads((R/'geography-expansion-content.json').read_text(encoding='utf-8'))
special={'AFG':'https://documents1.worldbank.org/curated/en/302911468190767498/pdf/103421-SCD-P152891-SecM2016-0055-IDA-SecM2016-0041-IFC-SecM2016-0029-MIGA-SecM2016-0028-OUO-9.pdf','PSE':'https://www.un.org/unispal/document/palestines-status-at-the-un-explained-news-item/','SSD':'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099013026015514714','GNQ':out['GNQ']['expansion_sources'][2][1]}
for r in rows:
 iso=r['iso'];url=special.get(iso,'https://start.csail.mit.edu/mirror/cia.gov/library/publications/the-world-factbook/fields/2113.html#'+h.get(iso,{}).get('anchor',''))
 out[iso]['why_matters']=d[iso];out[iso]['connection_sources']=[('Connection: geographic background',url)]
 out[iso]['expansion_sources']=[x for x in out[iso]['expansion_sources'] if not x[0].startswith('Connection:')]+out[iso]['connection_sources']
 r.update(out[iso]);r['sources']=[x for x in r['sources'] if not x[0].startswith('Connection:')]+out[iso]['connection_sources']
for p,data in [(R/'geography-expansion-content.json',out),(K/'Geography expansion sources.json',out),(K/'countries.json',rows)]:p.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
p=R/'prepare_expansion.py';s=p.read_text(encoding='utf-8');needle="(R/'geography-expansion-content.json').write_text"
if 'country-connections.txt' not in s:s=s.replace(needle,"revised=dict(line.split('|',1) for line in (R/'country-connections.txt').read_text(encoding='utf-8-sig').splitlines() if line)\nfor iso,value in revised.items():out[iso]['why_matters']=value\n"+needle)
p.write_text(s,encoding='utf-8')
import build_geography as b
b.export_anki(rows);b.export_html(rows)
shutil.copy2(K/'Polymath Geography.apkg',K/'Polymath Geography - country connections.apkg')
(K/'Country connections revision.json').write_text(json.dumps({'profiles_rewritten':195,'unique_entries':195,'source_policy':'Country-specific physical facts checked against terrain and geographic-note references; explanatory connections are editorial synthesis. Historical rankings, population percentages and dated political assertions were not reused. Existing limitations in other sections remain.','word_counts':{k:len(v.split()) for k,v in d.items()}},indent=2),encoding='utf-8')
print('Rebuilt both files with 195 distinct country connections.')
