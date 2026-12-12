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
  if name.startswith(('gluteal_','quadriceps_')):
   # The fitted source stretches lateral thigh vertices into the hands.
   # Smooth local outliers and taper inside the measured skin cross-sections.
   x=v[:,0]
   edges=np.vstack((f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]))
   a,b=np.vstack((edges,edges[:,::-1])).T
   degree=np.maximum(1,np.bincount(a,minlength=len(v)))
   weight=np.clip((abs(x)-.145)/.025,0,1)*np.clip((.13-abs(v[:,1]-.74))/.05,0,1)
   for _ in range(6):
    x+=.5*weight*(np.bincount(a,weights=x[b],minlength=len(v))/degree-x)
   limit=np.interp(v[:,1],[.60,.66,.72,.76,.80,.84,.88],[.167,.177,.182,.183,.180,.173,.162])-.009
   excess=np.maximum(0,abs(x)-limit+.018)
   x-=np.sign(x)*(excess-.018*np.tanh(excess/.018))*np.clip((.14-abs(v[:,1]-.74))/.04,0,1)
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
