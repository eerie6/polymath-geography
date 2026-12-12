"""Generate the female reference from HRA raw GLBs and metadata.yaml in .tools/anatomy."""
import json,re,struct
from mesh import A,D,extra,hra,combine,reduce,np
profiles={r['name']:r for r in json.loads((A/'profiles.json').read_text(encoding='utf8'))}
sources=set()
def add(name,model,keep=lambda n:True):
 sources.add(model)
 hra(name,model,keep)
for name in ['Skin','Heart','Brain','Liver','Trachea','Pancreas','Spleen','Spinal cord','Sternum','Urinary bladder','Uterus']:
 add(name,name.lower().replace(' ','-')+'-female')
for side in ['Left','Right']:
 s=side.lower()
 add(side+' kidney','kidney-female-'+s)
 add(side+' lung','lung-female',lambda n:s in n or n.endswith('_'+side[0]) or s=='left' and 'lingula' in n)
 add(side+' hip bone','pelvis-female',lambda n:n.endswith('_'+side[0]))
 add('Ovaries','ovary-female-'+s)
 add('Uterine tubes','fallopian-tube-female-'+s)
for name in ['Sacrum','Coccyx']:
 add(name,'pelvis-female',lambda n:n.endswith(name.lower()))
data=bytearray()
rows=[]
for name,parts in extra.items():
 r=profiles[name]
 v,f=combine(parts)
 # Rejoin coincident vertices at GLB face boundaries before simplification.
 v,indices=np.unique(v,axis=0,return_inverse=True)
 f=indices.ravel()[f]
 v,f=reduce(v,f,22000 if name in ('Skin','Brain') else 4200)
 assert len(v)<65536 and abs(v).max()<2 and f.max()<len(v)
 data.extend(struct.pack('<II',len(v),len(f)))
 data.extend(np.round(v*16000).astype('<i2').tobytes())
 data.extend(f.astype('<u2').tobytes())
 bounds=np.round(np.r_[v.min(0),v.max(0)].astype(float),5).tolist()
 print(name,np.round(bounds,2))
 rows.append(dict(id=r['id'],bounds=bounds))
credits=[]
for key in sorted(sources):
 t=(D/(key+'.yaml')).read_text(encoding='utf8')
 assert 'CC BY 4.0' in t,key
 names=re.findall('fullName: (.*)',t.split('creators:')[1].split('project_leads:')[0])
 doi=re.search('^doi: (.*)',t,re.M)[1]
 credits.append(key+' · '+', '.join(names)+' · '+doi)
(A/'female.bin').write_bytes(data)
(A/'female.json').write_text(json.dumps(rows,indent=1),encoding='utf8')
(A/'female.txt').write_text('Adult female reference · Human Reference Atlas · CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/\nSurfaces grouped, simplified and recolored.\n'+'\n'.join(credits)+'\n',encoding='utf8')
