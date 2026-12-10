from pathlib import Path
import json,shutil
import build_geography as b
R=Path.cwd(); rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'))
extra={'PSE':[('UN: State of Palestine status','https://www.un.org/en/about-us/non-member-states'),('UN: Palestinian flag and status','https://www.un.org/unispal/document/palestines-status-at-the-un-explained-news-item/')],'SYR':[('2025 constitutional flag specification (UNHCR Refworld)','https://www.refworld.org/sites/default/files/2026-06/sryia_constituional_declaration.pdf')]}
checks=[]
for r in rows:
    iso=r['iso']; assert r['name']==b.NAMES[iso]
    assert r['neighbors']==[b.NAMES[x] for x in sorted(b.BORDERS[iso],key=lambda k:b.NAMES[k])]
    assert b.GEOMS[iso].is_valid and not b.GEOMS[iso].is_empty
    for key,prefix,ext in [('flag','flag','svg'),('map','geo','png'),('locator','locator','png')]:assert r[key]==f'{prefix}_{iso.lower()}.{ext}'
    for field in ['currency','population','founding','land_area']:assert r[field]
    additions=extra.get(iso,[])+[('Map boundary policy (generalized; disputed areas)','https://www.naturalearthdata.com/about/disputed-boundaries-policy/')]
    for pair in additions:
        if pair[1] not in [x[1] for x in r['sources']]:r['sources'].append(pair)
    checks.append({'iso':iso,'name':r['name'],'media_assignment_matches_iso':True,'neighbor_order_matches_map_generator':True,'geometry_valid':True,'language_and_anchors_independently_verified':False})
assert next(r for r in rows if r['iso']=='PSE')['neighbors']==['Egypt','Israel','Jordan']
(b.OUT/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
# Keep additional evidence through future full rebuilds.
p=R/'build_geography.py';s=p.read_text(encoding='utf-8');needle='    return links\n'
if 'Map boundary policy (generalized' not in s:
    s=s.replace(needle,"    extras="+repr(extra)+"\n    links+=extras.get(iso,[])\n    links.append(('Map boundary policy (generalized; disputed areas)','https://www.naturalearthdata.com/about/disputed-boundaries-policy/'))\n"+needle)
p.write_text(s,encoding='utf-8')
b.export_anki(rows);b.export_html(rows);b.write_readme(rows)
shutil.copy2(b.OUT/'Polymath Geography.apkg',b.OUT/'Polymath Geography - reviewed.apkg')
report={'review_date':'2026-12-09','profiles':195,'palestine_included':True,'palestine_continent':'Asia','palestine_neighbors':['Egypt','Israel','Jordan'],'automated_checks':checks,'visual_spot_checks':['Palestine map: West Bank and Gaza highlighted; three neighbors numbered','Palestine SVG: black-white-green bands and red hoist triangle','Syria SVG: green-white-black bands and three red stars'], 'source_assessment':{'population':'UN WPP official download; medium projections, dated','land_area':'World Bank / FAO and Vatican government, dated','currency':'SIX ISO register plus usage sources','history':'CIA historical archive plus government/UN corrections; milestones not universal founding dates','maps':'Natural Earth generalized geometry with documented editorial corrections; not a legal boundary authority','flags':'Community-maintained vector assets; source provenance is not independent verification of every flag','language_and_memory_anchors':'Editorial summaries with general further-reading links; exhaustive claim-level verification outstanding'},'certification':'Structural consistency checked; NOT an independent factual certification of every country fact or every boundary.'}
(b.OUT/'Final source audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('195 identity/geometry/neighbor-order checks passed. Reviewed package saved; source limitations recorded.')
