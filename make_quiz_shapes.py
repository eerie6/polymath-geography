"""Generate isolated, rotation-safe country silhouettes for map recall."""
import build_geography as b
from shapely.geometry import box
import json,math
out={}
for iso in b.COUNTRIES:
 _,bounds=b.panels(iso)[0]
 g=(b.WRAPPED if bounds[2]>180 else b.GEOMS)[iso].intersection(box(*bounds))
 w,s,e,n=g.bounds
 cosine=max(.16,math.cos(math.radians((s+n)/2)))
 extent=math.hypot((e-w)*cosine,n-s)
 scale=500/extent
 def xy(x,y):return (300+(x-(w+e)/2)*cosine*scale,300-(y-(s+n)/2)*scale)
 paths=[]
 for p in b.polygons(g.simplify(max(e-w,n-s)/2500,preserve_topology=True)):
  for ring in [p.exterior,*p.interiors]:
   coords=[xy(x,y) for x,y in ring.coords]
   assert all(math.hypot(x-300,y-300)<=251 for x,y in coords)
   paths.append('M'+'L'.join(f'{x:.2f},{y:.2f}' for x,y in coords)+'Z')
 assert paths,iso
 out[iso]=''.join(paths)
(b.ROOT/'quiz-shapes.json').write_text(json.dumps(out,separators=(',',':')),encoding='utf-8')
print('Generated 197 isolated silhouettes; all rotations fit the canvas.')
