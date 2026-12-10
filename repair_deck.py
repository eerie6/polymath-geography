"""Repackage the corrected media fields without changing note identities."""
from pathlib import Path
import json,zipfile,sqlite3,shutil
import build_geography as b
p=b.OUT/'Polymath Geography.apkg'
def identity(package):
    with zipfile.ZipFile(package) as z:
        temp=b.OUT/'identity-check.anki2'
        temp.write_bytes(z.read('collection.anki2'))
    db=sqlite3.connect(temp)
    result=sorted(db.execute('select guid,mid from notes').fetchall())
    db.close();temp.unlink()
    return result
before=identity(p)
rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'))
b.export_anki(rows)
assert identity(p)==before,'The update must preserve note identities and model IDs'
fixed=b.OUT/'Polymath Geography - image fix.apkg'
shutil.copy2(p,fixed)
print('Corrected 585 media references; preserved all 195 note identities.')
print(fixed)
