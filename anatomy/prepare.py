"""Build the offline mesh library. Run from repository root after unpack.cjs."""
import sys, json, struct, re, gzip, base64
from pathlib import Path
from collections import defaultdict
D=Path('.tools/anatomy')
sys.path.insert(0,str(D/'deps'))
import numpy as np, pyfqmr
A=Path('anatomy')
def lines(file):
 for s in (A/file).read_text(encoding='utf-8-sig').splitlines():
  if s and not s.startswith('#'):yield s
manifest=json.loads((D/'manifest.json').read_bytes())
nodes={x['id']:x for x in manifest['structures']}
children=defaultdict(list)
for k,n in nodes.items():children[n['parent']].append(k)
def leaves(k):
 if k.startswith('hra.'):return [k]
 if nodes[k].get('meshes'):return [k]
 return [v for c in children[k] for v in leaves(c)]
def title(k):return k.replace('_',' ').capitalize()
rows=[]
def add(name,system,region,keys,role,tip,**kw):
 parts=list(dict.fromkeys(v for k in keys for v in leaves(k)))
 if not parts:raise ValueError(name)
 rows.append(dict(name=name,system=system,region=region,keys=keys,parts=parts,role=role,tip=tip,**kw))
for l in lines('organs.txt'):
 if l.startswith('@'):
  system,base,region=l[1:].split(' ',2);continue
 name,refs,role,tip,*reg=l.split('|')
 keys=[]
 for k in refs.split():
  if '.' not in k and k!='regions':k=base+'.'+k
  keys.extend([k[:-1]+s for s in ['_l','_r']] if k.endswith('*') else [k])
 add(name,system,reg[0] if reg else region,keys,role,tip)
for l in lines('muscles.txt'):
 key,role,origin,insertion,nerve=l.split('|')
 keys=[k for k in nodes if k.startswith('muscular.') and re.fullmatch(r'(?:(?:\w+_)?(?:head|part)_of_)?'+key+r'(?:_muscle)?(?:_[lr])?',k[9:]) and nodes[k].get('meshes')]
 reg='Head & neck' if len([r for r in rows if r['system']=='Muscular'])<6 else 'Back'
 add(title(key),'Muscular',reg,keys,role,origin+' → '+insertion,origin=origin,insertion=insertion,nerve=nerve)
bones={s.split('|')[0]:s.split('|')[1:] for s in lines('bones.txt')}
order='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()
region='Head & neck'
for k,(role,tip) in bones.items():
 if k=='sternum':region='Chest'
 if k=='sacrum':region='Back'
 if k=='clavicle':region='Upper limb'
 if k=='scaphoid_bone':region='Hand'
 if k=='hip_bone':region='Lower limb'
 if k=='talus':region='Foot'
 for side in (['left','right'] if 'skeletal.'+k+'_l' in nodes else ['']):
  keys=['skeletal.'+k+('_'+side[0] if side else '')] if k!='sternum' else ['skeletal.manubrium_of_sternum','skeletal.body_of_sternum','skeletal.xiphoid_process']
  add(title((side+' '+k).strip()),'Skeletal',region,keys,role,tip)
for k in nodes:
 if not k.startswith('skeletal.') or not nodes[k].get('meshes'):continue
 a=k[9:];side='Left' if a.endswith('_l') else 'Right'
 if re.match(r'^\w+_rib_[lr]$',a) and 'cartilage' not in a:
  i=order.index(a.split('_')[0])+1
  note='Connects to the sternum through its own costal cartilage.' if i<=7 else 'Connects indirectly to the sternum via the costal margin.' if i<=10 else 'Has no anterior connection to the sternum.'
  add(f'{side} rib {i}','Skeletal','Chest',[k],'Supports the chest wall and moves with breathing.',note+' Count ribs from the top down.')
 elif a.startswith(('vertebra_','atlas_','axis_')):
  code=a.split('_')[-1].upper();label,role,tip={'C':('Cervical','Supports the neck and permits head movement.','Look for openings in the transverse processes.'),'T':('Thoracic','Supports the rib cage at the back of the chest.','Look for facets where ribs articulate.'),'L':('Lumbar','Bears substantial weight in the lower back.','Recognize the large vertebral body.')}[code[0]]
  if code=='C1':label,role,tip='Atlas','Cradles the skull during nodding.','A ring without a typical vertebral body.'
  if code=='C2':label,role,tip='Axis','Provides the pivot for head rotation.','The dens points up inside the atlas.'
  add(code+' · '+label+(' vertebra' if label.endswith(('al','ar','ic')) else ''),'Skeletal','Back',[k],role,tip)
 elif re.match('^(first|second|third|fourth|fifth)_meta',a):
  i=order.index(a.split('_')[0])+1;hand='carpal' in a
  add(f'{side} '+('metacarpal' if hand else 'metatarsal')+f' {i}','Skeletal','Hand' if hand else 'Foot',[k],'Links the wrist to a finger.' if hand else 'Transfers load from the midfoot to a toe.',f'Ray {i}. Count from the '+('thumb.' if hand else 'big toe.'))
 elif 'phalanx_of_' in a:
  level,_,_,digit=a.split('_')[:4];i=order.index(digit);hand='hand' in a
  part=['thumb','index finger','middle finger','ring finger','little finger'][i] if hand else ['big toe','second toe','third toe','fourth toe','little toe'][i]
  add(f'{side} {part} · {level} phalanx','Skeletal','Hand' if hand else 'Foot',[k],'Supports fine positioning and grasp.' if hand else 'Supports toe motion during push-off.',{'proximal':'The first segment beyond the palm or midfoot.','middle':'The central segment, absent in the thumb and big toe.','distal':'The tip segment beneath the nail.'}[level])
print('systems',dict(__import__('collections').Counter(r['system'] for r in rows)))
assert sum(r['system']=='Skeletal' for r in rows)==206
assert len(set(r['name'] for r in rows))==len(rows)
# Additional teaching meshes are not counted as separate study profiles.
profile_count=len(rows)
add('Costal cartilages','Support','Chest',['skeletal.costal_cartilages'],'','',parent='support')
for line in lines('details.txt'):
 parent,base,key,label,role=line.split('|')
 k=base+'.'+key
 add(label,'Detail','Detail',[k] if k in nodes else [k+'_l',k+'_r'],role,'',parent=parent)
for side in ['Left','Right']:
 for key,label,note in [('renal_cortex','Renal cortex','Outer region containing renal corpuscles.'),('renal_pyramids','Renal pyramids','Conical medullary structures that direct urine toward the papillae.'),('renal_columns','Renal columns','Extensions of cortical tissue between pyramids.'),('renal_papillae','Renal papillae','Tips where urine drains into the minor calyces.')]:
  add(label,'Detail','Detail',['visceral.'+key+'_'+side[0].lower()],note,'',parent=side+' kidney')
for r in rows[:profile_count]:
 if r['system']=='Muscular' and len(r['keys'])>2:
  for k in r['keys']:
   if k.endswith('_l'):
    label=title(k[9:-2].split('_of_')[0])
    add(label,'Detail','Detail',[k,k[:-1]+'r'],label+' of '+r['name'].lower()+'.','',parent=r['name'])
# Resolve source meshes, retaining the original scene coordinates.
data={}
needed=set(i for r in rows for k in r['parts'] for i in nodes.get(k,{}).get('meshes',[]))
for c in manifest['chunks']:
 if not needed.intersection(range(c['meshStart'],c['meshStart']+c['meshCount'])):continue
 p=str(D/c['files']['standard']['path'])+'.'
 t,s,it=json.loads(Path(p+'json').read_bytes())
 pos=np.fromfile(p+'pos','<i2').reshape(-1,4)[:,:3]/32767*np.array(s)+np.array(t)
 ids=np.fromfile(p+'id','<u2')[::2]
 tri=np.fromfile(p+'ix','<u2' if it==5123 else '<u4').reshape(-1,3)
 assert len(ids)==len(pos),(p,len(ids),len(pos))
 tag=ids[tri[:,0]]
 for i in set(np.unique(tag))&needed:
  idx,faces=np.unique(tri[tag==i].flatten(),return_inverse=True)
  data[int(i)]=(pos[idx],faces.reshape(-1,3))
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
hra('hra.uterus','uterus-female')
for side in ['left','right']:
 hra('hra.ovary','ovary-female-'+side)
 hra('hra.tube','fallopian-tube-female-'+side)
hra('hra.small','small-intestine-male')
hra('hra.large','large-intestine-male',lambda n:'appendix' not in n)
hra('hra.appendix','large-intestine-male',lambda n:'appendix' in n)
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
binary=bytearray()
for i,r in enumerate(rows):
 ks=r.pop('parts');ids=[m for k in ks for m in nodes.get(k,{}).get('meshes',[])]
 v,f=combine([data[m] for m in ids]+extra[ks[0]])
 system=r['system'];name=r['name'];r['id']=re.sub('[^a-z0-9]+','-',name.lower()).strip('-')
 r['scene']='pelvic' if ks[0] in ['hra.uterus','hra.ovary','hra.tube'] else 'bowel' if ks[0].startswith('hra.') else 'body'
 if system=='Muscular':
  groups={6:'Head & neck',11:'Back',19:'Chest',20:'Back',37:'Upper limb',64:'Lower limb',66:'Upper limb',68:'Hand',70:'Foot'}
  idx=sum(x['system']=='Muscular' for x in rows[:i+1])
  r['region']=next(g for n,g in groups.items() if idx<=n)
  if idx in [16,17,18,19,38,39]:r['region']='Abdomen'
 if system!='Skeletal':print(name,len(f),np.round((v.max(0)+v.min(0))/2,3))
 goal=2200 if system=='Skeletal' else 3800 if system=='Muscular' else 7000
 if name in ['Skin','Brain','Small intestine','Large intestine']:goal=17000
 if 'phalanx' in name or 'rib ' in name or 'metacar' in name or 'metatar' in name:goal=720
 v,f=reduce(v,f,goal)
 assert len(v)<65536 and len(f)>0 and f.max()<len(v)
 if system=='Skeletal' and name.startswith('Left ') and v[:,0].mean()<0 or system=='Skeletal' and name.startswith('Right ') and v[:,0].mean()>0:print('SIDE?',name)
 binary.extend(np.array([len(v),len(f)],dtype='<u4').tobytes())
 binary.extend(np.round(v*16000).astype('<i2').tobytes());binary.extend(f.astype('<u2').tobytes())
 r['bounds']=np.round(np.r_[v.min(0),v.max(0)],5).tolist()
(D/'geometry.bin').write_bytes(binary)
(A/'profiles.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1),encoding='utf8')
import shutil
shutil.copy2(D/'geometry.bin',A/'geometry.bin')
print('bytes',len(binary))
