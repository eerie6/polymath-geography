"""Optional geometry rebuild only. Verify archives before using the decoder."""
import hashlib,json
from pathlib import Path
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor
d=Path('.tools/anatomy')
d.mkdir(parents=True,exist_ok=True)
def fetch(item):
 name,spec=item
 p=d/name
 if p.exists() and hashlib.sha256(p.read_bytes()).hexdigest()==spec['sha256']:return
 with urlopen(spec['url'],timeout=120) as resp: data=resp.read()
 if hashlib.sha256(data).hexdigest()!=spec['sha256']:raise ValueError('Checksum mismatch: '+name)
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_bytes(data)
files=json.loads(Path('anatomy/sources.json').read_bytes())
base=files['manifest.json']['url'].rsplit('/',1)[0]
with ThreadPoolExecutor(4) as pool:
 list(pool.map(fetch,files.items()))
 chunks=json.loads((d/'manifest.json').read_bytes())['chunks']
 assets=[c['files']['standard'] for c in chunks if c['system'] not in ('insertions','joints')]
 list(pool.map(fetch,[(x['path'],dict(url=base+'/'+x['path'],sha256=x['sha256'])) for x in assets]))
