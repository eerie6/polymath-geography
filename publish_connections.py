"""Update profile summaries while preserving the existing data and Anki field names."""
import json
from pathlib import Path
import build_geography as build

root = Path(__file__).resolve().parent
kit = root / 'Geography Study Kit'
rows = json.loads((kit / 'countries.json').read_text(encoding='utf8'))
lines = (root / 'country-connections.txt').read_text(encoding='utf-8-sig').splitlines()
profiles = dict(line.split('|', 1) for line in lines)
assert len(lines) == len(set(profiles.values())) == len(rows) == 197
assert set(profiles) == {r['iso'] for r in rows}
expansion = json.loads((root / 'geography-expansion-content.json').read_text(encoding='utf8'))
for row in rows:
    iso = row['iso']
    extra = []
    if iso == 'BGD':
        extra = [['About Bangladesh · history', 'https://www.britannica.com/place/Bangladesh/History'],
                 ['About Bangladesh · economy', 'https://www.britannica.com/place/Bangladesh/Economy']]
    for record in (row, expansion[iso]):
        record['why_matters'] = profiles[iso]
        record['connection_sources'] = extra
        for field in ('sources', 'expansion_sources'):
            if field in record:
                record[field] = [item for item in record[field]
                                 if not item[0].startswith(('Connection:', 'About Bangladesh ·'))] + extra

for path, data in [(root / 'geography-expansion-content.json', expansion),
                   (kit / 'Geography expansion sources.json', expansion),
                   (kit / 'countries.json', rows)]:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf8')
build.export_anki(rows)
build.export_html(rows)
