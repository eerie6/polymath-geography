"""Project city coordinates into the regional panels drawn by build_geography.make_map.
Input tuples are name, latitude, longitude and GeoNames ID or alternate source URL.
"""
import json
import math
import re
import build_geography as b

cities = json.loads((b.ROOT / 'capital-locations.json').read_text(encoding='utf8'))
assert cities.keys() == b.COUNTRIES.keys()
markers = {}
for iso, points in cities.items():
    panels = b.panels(iso)
    west, south, east, north = panels[0][1]
    multi = len(panels) > 1
    height = 1395 if multi else 1170
    cosine = max(.16, math.cos(math.radians((south+north)/2)))
    scale = min(.93*1500/((east-west)*cosine), (.50 if multi else .70)*height/(north-south))
    markers[iso] = []
    for name, lat, lon, source in points:
        assert west < lon < east and south < lat < north, iso
        x = 750 + (lon-(west+east)/2)*cosine*scale
        y = height*(.33 if multi else .42) - (lat-(south+north)/2)*scale
        markers[iso].append([name, round(x/15, 5), round(y*100/height, 5), source])

line = 'const capitalMarkers=' + json.dumps(markers, ensure_ascii=False, separators=(',', ':')) + ';'
for filename in ['study-guide-template.html', 'docs/index.html', 'docs/downloads/Geography Study Guide.html',
                 'Geography Study Kit/Geography Study Guide.html']:
    path = b.ROOT / filename
    text, count = re.subn(r'^const capitalMarkers=.*$', lambda _: line, path.read_text(encoding='utf8'), flags=re.M)
    assert count == 1
    path.write_text(text, encoding='utf8')
