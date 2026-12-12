"""Build the GitHub Pages version using only Python's standard library.
The self-contained offline HTML remains a separate download.
"""
from pathlib import Path
from continent_membership import annotate
import base64
import json
import shutil

ROOT = Path(__file__).resolve().parent
KIT = ROOT / 'Geography Study Kit'
DEST = ROOT / 'docs'
DEST.mkdir(exist_ok=True)
rows = json.loads((KIT / 'countries.json').read_text(encoding='utf-8'))
rows = annotate(rows)
for row in rows:
    # Flags must remain available to the popup even if connectivity drops mid-game.
    flag = (KIT / 'media' / Path(row['flag']).name).read_bytes()
    row['flag'] = 'data:image/svg+xml;base64,' + base64.b64encode(flag).decode('ascii')
    for field in ('map', 'locator'):
        row[field] = 'media/' + Path(row[field]).name
page = (ROOT / 'study-guide-template.html').read_text(encoding='utf-8')
page = page.replace('/*COUNTRY_DATA*/[]', json.dumps(rows, ensure_ascii=False).replace('</', '<\\/'))
page = page.replace('/*CHALLENGE_DATA*/{}', (ROOT / 'challenge-data.json').read_text(encoding='utf-8'))
page = page.replace('/*QUIZ_SHAPES*/{}', (ROOT / 'quiz-shapes.json').read_text(encoding='utf-8'))
page = page.replace('/*MARINE_LABELS*/{}', (ROOT / 'marine-labels.json').read_text(encoding='utf-8'))
links = '<p class="downloads"><a href="../Geography%20Study%20Kit/Geography%20Study%20Guide.html" download>Download offline guide</a> · <a href="../Geography%20Study%20Kit/Polymath%20Geography.apkg" download>Download Anki deck</a></p>'
# Downloads are placed inside the Pages publishing folder, so links also work at a project URL.
links = links.replace('../Geography%20Study%20Kit/', 'downloads/')
page = page.replace('</header>', links + '</header>', 1)
page = page.replace('</head>', '<style>header .downloads a{color:#fff;text-decoration:underline}</style></head>', 1)
from endorsement_header import hosted
from project_pages import build as build_project_pages
build_project_pages()
page = hosted(page)
(DEST / 'index.html').write_text(page, encoding='utf-8')
(DEST / '.nojekyll').write_text('', encoding='utf-8')
shutil.copytree(KIT / 'media', DEST / 'media', dirs_exist_ok=True)
(DEST / 'downloads').mkdir(exist_ok=True)
for name in ['Geography Study Guide.html', 'Polymath Geography.apkg']:
    shutil.copy2(KIT / name, DEST / 'downloads' / name)
for name in ['START HERE.txt', 'ODbL-LICENSE.txt']:
    shutil.copy2(KIT / name, DEST / name)
assert '/*COUNTRY_DATA*/' not in page and '/*CHALLENGE_DATA*/' not in page
print(f'Built {DEST}: {len(rows)} countries; flags embedded, maps loaded individually.')

from anatomy.build import build as build_anatomy
build_anatomy()
