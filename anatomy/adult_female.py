"""Run after node anatomy/unpack-female.cjs. Adapt the fitted female reference for the teaching viewer."""
from mesh import D,A,np,combine,reduce
import json,struct
parts=json.loads((D/'open-parts.json').read_text())
profiles={r['id']:r for r in json.loads((A/'profiles.json').read_text(encoding='utf8')) if not r.get('parent')}
rows=[]
data=bytearray()
used=set()
# Artistic correction for flattened posterior contours in the fitted teaching
# model. Sample the actual posterior skin triangles, not a symmetric template.
def positions(name):
 t,s,size=parts[name]
 return (np.fromfile(D/(name+'.xyz'),'<i2').reshape(-1,4)[:,:3]/32767*s+t,
         np.fromfile(D/(name+'.tri'),'<u'+str(size)).reshape(-1,3))
skin,faces=positions('skin')
tri=skin[faces]
tri=tri[(tri[:,:,2].min(1)<0)&(tri[:,:,1].max(1)>.72)&(tri[:,:,1].min(1)<1.4)]
def refine_gluteal(v,f):
 # Only refine the broad superficial component spanning sacrum to upper thigh.
 v,idx=np.unique(v,axis=0,return_inverse=True)
 f=idx.ravel()[f]
 p=np.arange(len(v))
 for _ in range(32):
  np.minimum.at(p,f,p[f].min(1)[:,None])
  p=p[p]
 roots=[i for i in np.unique(p) if np.ptp(v[p==i,0])>.12 and v[p==i,2].min()<-.1]
 assert len(roots)==1
 mask=p[f[:,0]]==roots[0]
 patch=f[mask]
 for _ in range(2):
  a,b,c=patch.T
  edges=np.stack([patch[:,[0,1]],patch[:,[1,2]],patch[:,[2,0]]])
  pairs,ids=np.unique(np.sort(edges.reshape(-1,2),axis=1),axis=0,return_inverse=True)
  d,e,g=ids.reshape(3,-1)+len(v)
  v=np.vstack([v,v[pairs].mean(1)])
  patch=np.vstack([np.stack(t,axis=1) for t in [(a,d,g),(d,b,e),(g,e,c),(d,e,g)]])
 return v,np.vstack([f[~mask],patch]),patch
def contour(name,v,patch):
 x,y,z=v.T
 def ramp(t):
  t=np.clip(t,0,1)
  return t*t*(3-2*t)
 if name.startswith('gluteal_'):
  # Fade out at the sacrum, outer hip and lower insertion.
  w=ramp((abs(x)-.005)/.036)*ramp((.145-abs(x))/.04)*ramp((y-.74)/.045)*ramp((.98-y)/.075)*ramp((-z-.035)/.028)*np.isin(np.arange(len(v)),patch)
  margin,gain=.016,.91
 elif name.startswith(('trapezius_','back_muscles_')):
  w=ramp((abs(x)-.008)/.044)*ramp((.15-abs(x))/.06)*ramp((y-1.14)/.10)*ramp((1.38-y)/.10)*ramp((-z-.05)/.035)
  margin,gain=.015,.45
 else:return
 # Ray cast along Z. Weight increases toward the superficial muscle fibres.
 ids=np.flatnonzero(w>0)
 for start in range(0,len(ids),128):
  i=ids[start:start+128]
  q=tri[(tri[:,:,1].max(1)>=y[i].min())&(tri[:,:,1].min(1)<=y[i].max())]
  a=q[:,0];b=q[:,1]-a;c=q[:,2]-a
  dx=x[i,None]-a[:,0];dy=y[i,None]-a[:,1]
  det=b[:,0]*c[:,1]-b[:,1]*c[:,0]
  det[abs(det)<1e-14]=np.nan
  u=(dx*c[:,1]-dy*c[:,0])/det
  h=(dy*b[:,0]-dx*b[:,1])/det
  outer=np.where((u>=0)&(h>=0)&(u+h<=1),a[:,2]+u*b[:,2]+h*c[:,2],np.inf).min(1)
  z[i]-=gain*w[i]*np.maximum(0,z[i]-outer-margin)
 if patch is not None:
  a,b=np.vstack([patch[:,[0,1]],patch[:,[1,2]],patch[:,[2,0]]]).T
  degree=np.maximum(1,np.bincount(a,minlength=len(v)))
  for _ in range(5):
   z+=.55*w*(np.bincount(a,weights=z[b],minlength=len(v))/degree-z)
def add(key,names=None,label=None,system=None,region=None,role=None,tip=None):
 meshes=[]
 for name in (names or key.replace('-','_')).split():
  assert name not in used,name
  used.add(name)
  v,f=positions(name)
  patch=None
  if name.startswith('gluteal_'):v,f,patch=refine_gluteal(v,f)
  contour(name,v,patch)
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
  v,f=reduce(v,f,12000 if key in ('group-gluteal','trapezius','group-back-muscles','brain','skull','pelvis','ribs') else 4800)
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
