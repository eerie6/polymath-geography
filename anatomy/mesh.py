import sys, json, struct, re, gzip, base64
from pathlib import Path
from collections import defaultdict
D=Path('.tools/anatomy')
sys.path.insert(0,str(D/'deps'))
import numpy as np, pyfqmr
A=Path('anatomy')
def hra(key,model,keep=lambda n:True):
 b=(D/(model+'.glb')).read_bytes();size=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:20+size])
 def read(i):
  a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n=3 if a['type']=='VEC3' else 1
  return np.frombuffer(b,{5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']],a['count']*n,28+size+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,3)
 for nd in g['nodes']:
  assert not set(nd)&{'translation','rotation','scale','matrix'}
  if 'mesh' in nd and keep(nd['name']):
   for m in g['meshes'][nd['mesh']]['primitives']:
    extra[key].append((read(m['attributes']['POSITION']),read(m['indices'])))
extra=defaultdict(list)
def combine(parts):
 vs=[];fs=[];n=0
 for v,f in parts:
  vs.append(v);fs.append(f.astype(np.int32)+n);n+=len(v)
 return np.concatenate(vs),np.concatenate(fs)
def reduce(v,f,goal):
 if len(f)<goal*1.12:return v,f
 dec=pyfqmr.Simplify();dec.setMesh(v.astype(float),f.astype(np.int32))
 dec.simplify_mesh(target_count=goal,aggressiveness=6,verbose=False,preserve_border=False)
 v,f,_=dec.getMesh()
 return v,f
