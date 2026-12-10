import build_geography as b,json,shutil
rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'))
for i,r in enumerate(rows):
 b.make_map(r['iso']);b.make_locator(r['iso'],b.COUNTRIES[r['iso']])
 if i%20==0:print(i+1,flush=True)
(b.OUT/'map-validation.json').write_text(json.dumps(b.REPORT,indent=2))
b.export_anki(rows);b.export_html(rows)
shutil.copy2(b.OUT/'Polymath Geography.apkg',b.OUT/'Polymath Geography - named maps.apkg')
print('Rebuilt all maps and both deliverables',flush=True)
