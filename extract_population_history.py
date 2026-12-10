from pathlib import Path
import json,re,html,gzip,csv,zipfile,io,unicodedata
ROOT=Path(__file__).resolve().parent
rows=json.loads((ROOT/'Geography Study Kit/countries.json').read_text(encoding='utf-8'))
wanted={r['iso'] for r in rows}
population={}
with gzip.open(ROOT/'population-un-wpp2024.csv.gz','rt',encoding='utf-8-sig',newline='') as f:
    for r in csv.DictReader(f):
        if r['ISO3_code'] in wanted and r['Time']=='2026':
            assert r['ISO3_code'] not in population
            population[r['ISO3_code']]=r
with zipfile.ZipFile(ROOT/'population-un-corrections.zip') as z:
    name='WPP2024_Demographic_Indicators_Medium_Update.csv'
    with z.open(name) as f:
        for r in csv.DictReader(io.TextIOWrapper(f,encoding='utf-8-sig',newline='')):
            if r['ISO3_code'] in wanted and r['Time']=='2026':
                r['correction_file']=name;population[r['ISO3_code']]=r
assert set(population)==wanted,sorted(wanted-set(population))
(ROOT/'population-2026-extracted.json').write_text(json.dumps(population,ensure_ascii=False,indent=2),encoding='utf-8')

raw=(ROOT/'founding-cia-mit-source.html').read_text(encoding='utf-8')
strip=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',s))).strip()
found={}
for m in re.finditer(r'<table\b[^>]*\bid="([a-z]{2})"[^>]*>(.*?)</table>',raw,re.S):
    name=re.search(r'class="fl_region"[^>]*>\s*<a[^>]*>(.*?)</a>',m[2],re.S)
    value=re.search(r'<td class="category_data"[^>]*>(.*?)</td>',m[2],re.S)
    if name and value:found[strip(name[1])]={'text':strip(value[1]),'anchor':m[1].upper()}
normalize=lambda s:re.sub('[^a-z]','',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode())
aliases={'BHS':'Bahamas, The','COD':'Congo, Democratic Republic of the','COG':'Congo, Republic of the','CIV':"Cote d'Ivoire",'CPV':'Cape Verde','CZE':'Czech Republic','FSM':'Micronesia, Federated States of','GMB':'Gambia, The','KOR':'Korea, South','PRK':'Korea, North','MKD':'Macedonia','MMR':'Burma','SWZ':'Swaziland','TUR':'Turkey','VAT':'Holy See (Vatican City)'}
lookup={normalize(k):v for k,v in found.items()}
out={}
for c in json.loads((ROOT/'countries-source.json').read_text(encoding='utf-8')):
    iso=c['cca3']
    if iso not in wanted:continue
    key=normalize(aliases.get(iso,c['name']['common']))
    if key in lookup:out[iso]=lookup[key]
(ROOT/'founding-cia-extracted.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
print('Population countries:',len(population),'Founding archive matches:',len(out),'Missing:',sorted(wanted-set(out)))
print('\n'.join(iso+' | '+v['text'] for iso,v in sorted(out.items())))
