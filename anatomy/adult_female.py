"""Run after node anatomy/unpack-female.cjs. Preserve the source's fitted coordinates."""
from mesh import D,A,np,combine,reduce
import json,struct
parts=json.loads((D/'open-parts.json').read_text())
profiles={r['id']:r for r in json.loads((A/'profiles.json').read_text(encoding='utf8')) if not r.get('parent')}
rows=[]
data=bytearray()
used=set()
def add(key,names=None,label=None,system=None,region=None,role=None,tip=None):
 meshes=[]
 for name in (names or key.replace('-','_')).split():
  assert name not in used,name
  used.add(name)
  t,s,size=parts[name]
  v=np.fromfile(D/(name+'.xyz'),'<i2').reshape(-1,4)[:,:3]/32767*s+t
  f=np.fromfile(D/(name+'.tri'),'<u'+str(size)).reshape(-1,3)
  meshes.append((v,f))
 v,f=combine(meshes)
 if key!='skin':
  v,idx=np.unique(v,axis=0,return_inverse=True)
  f=idx.ravel()[f]
  v,f=reduce(v,f,12000 if key in ('brain','skull','pelvis','ribs') else 4800)
 assert len(v)<65536 and abs(v).max()<2 and f.max()<len(v)
 data.extend(struct.pack('<II',len(v),len(f)))
 data.extend(np.round(v*16000).astype('<i2').tobytes())
 data.extend(f.astype('<u2').tobytes())
 r=dict(id=key,bounds=np.round(np.r_[v.min(0),v.max(0)].astype(float),5).tolist())
 if label:r.update(name=label,system=system,region=region,role=role,tip=tip,keys=names.split())
 else:assert key in profiles,key
 rows.append(r)
def pair(k):return k+'_l '+k+'_r'
for key in 'skin heart aorta appendix trachea spinal-cord liver larynx tongue pharynx esophagus stomach pancreas spleen gallbladder small-intestine thymus uterus sternum mandible diaphragm'.split():add(key)
for key,name in {'brain':'brain cerebellum brainstem','main-bronchi':'bronchi','common-carotid-arteries':pair('carotid'),'superior-vena-cava':'vena_cava_superior','inferior-vena-cava':'vena_cava_inferior','urinary-bladder':'bladder','uterine-tubes':'fallopian_tubes','ovaries':pair('ovary'),'pituitary-gland':'pituitary','adrenal-glands':pair('adrenal'),'eyes':pair('eye'),'ureters':pair('ureter'),'deltoid':pair('deltoid'),'trapezius':pair('trapezius')}.items():add(key,name)
for side in ['left','right']:
 for name in 'lung kidney femur scapula patella clavicle humerus'.split():
  add(side+'-'+name,name+'_'+side[0])
for line in (A/'model-groups.txt').read_text(encoding='utf-8-sig').splitlines():
 if not line:continue
 if line.startswith('#'):system=line[1:];continue
 key,label,region,role,tip=line.split('|')
 names=pair(key) if key+'_l' in parts else key
 add('group-'+key.replace('_','-'),names,label,system,region,role,tip)
assert used==set(parts),set(parts)-used
print(len(rows),len(data))
(A/'adult-female.bin').write_bytes(data)
(A/'adult-female.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1),encoding='utf8')
