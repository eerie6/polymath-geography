from pathlib import Path
import json,shutil
R=Path(__file__).resolve().parent
raw=json.loads((R/'land-area-worldbank.json').read_text(encoding='utf-8-sig'))
assert raw[0]['pages']==1
rows=json.loads((R/'Geography Study Kit/countries.json').read_text(encoding='utf-8'))
latest={}
for d in raw[1]:
    if d['value'] is not None and (d['countryiso3code'] not in latest or d['date']>latest[d['countryiso3code']]['date']):latest[d['countryiso3code']]=d
out={}
for r in rows:
    iso=r['iso']
    if iso=='VAT':
        value=0.44;year=None;source='https://www.vaticanstate.va/en/state-and-government/general-informations/geography.html'
        label='Land area: Vatican City government';note='Official territory figure (44 hectares); source does not specify a reference year.'
    else:
        d=latest[iso];value=d['value'];year=int(d['date']);source='https://data.worldbank.org/indicator/AG.LND.TOTL.K2?locations='+d['country']['id']
        label='Land area: World Bank / FAO';note=f'{year} · World Bank / FAO. Excludes inland water; geographic coverage follows the source, not combined overseas realms.'
        if iso=='PSE':note+=' Source area: West Bank and Gaza.'
    assert value>0
    display=f'{value:,.3f}'.rstrip('0').rstrip('.')+' km²'
    out[iso]={'land_area':display,'land_area_km2':value,'land_area_year':year,'land_area_note':note,'land_area_source':source,'land_area_sources':[(label,source)],'land_area_checked':'2026-12-09'}
assert len(out)==195
(R/'land-area-content.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
p=R/'build_geography.py';s=p.read_text(encoding='utf-8')
if 'LAND_AREA=' not in s:
    s=s.replace('POP_HISTORY=',"LAND_AREA=json.loads((ROOT/'land-area-content.json').read_text(encoding='utf-8')) if (ROOT/'land-area-content.json').exists() else {}\nPOP_HISTORY=",1)
    s=s.replace('        rows.append(row)',"        if iso in LAND_AREA:\n            row.update(LAND_AREA[iso]);row['sources']+=row['land_area_sources']\n        rows.append(row)")
    s=s.replace("        for index,key,cls in [(3,'flag','flag')",'''        if r.get('land_area'):
            vals[7]+='<h2>9 · Total land area</h2><p>'+html.escape(r['land_area'])+'</p><p class="note">'+html.escape(r['land_area_note'])+'</p>'
        for index,key,cls in [(3,'flag','flag')''')
    s=s.replace('8. founding / independence milestone(s).','8. founding / independence milestone(s); 9. total land area in km².')
    s=s.replace('SCOPE AND INTERPRETATION\n','SCOPE AND INTERPRETATION\nLand area: latest non-null World Bank / FAO AG.LND.TOTL.K2 observation per country,\nwith the year displayed; excludes inland water, continental shelf claims and EEZs.\nGeographic coverage follows the source, not combined overseas realms. Vatican City\nuses its government figure of 0.44 km². Checked 9 December 2026.\nWorld Bank data: CC BY 4.0; source audit: Land area sources.json.\n\n')
    p.write_text(s,encoding='utf-8')
p=R/'study-guide-template.html';s=p.read_text(encoding='utf-8')
if '9 · Total land area' not in s:
    s=s.replace('<section class="neighbors"><h3>Land neighbors</h3>','<section><h3>9 · Total land area</h3><p>${esc(r.land_area)}</p><p class="note">${esc(r.land_area_note)}</p></section><section class="neighbors"><h3>Land neighbors</h3>')
    s=s.replace('memory anchors and currencies','memory anchors, currencies, population, history and land area')
    p.write_text(s,encoding='utf-8')
import build_geography as b
for r in rows:
    r.update(out[r['iso']]);r['sources']=[x for x in r['sources'] if not x[0].startswith('Land area:')]+r['land_area_sources']
(b.OUT/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
(b.OUT/'Land area sources.json').write_text(json.dumps({'checked':'2026-12-09','indicator':'AG.LND.TOTL.K2','attribution':'World Bank, World Development Indicators; underlying source FAOSTAT, Food and Agriculture Organization of the United Nations. CC BY 4.0. Vatican City: official government geography page.','api_metadata':raw[0],'definition':'Land only: excludes inland water, continental shelf claims and exclusive economic zones. Source geographic coverage applies.','countries':out},ensure_ascii=False,indent=2),encoding='utf-8')
b.export_anki(rows);b.export_html(rows);b.write_readme(rows)
shutil.copy2(b.OUT/'Polymath Geography.apkg',b.OUT/'Polymath Geography - with land area.apkg')
print('Updated all 195 profiles. Earlier-year entries:',[(k,v['land_area_year']) for k,v in out.items() if v['land_area_year']!=2024])
