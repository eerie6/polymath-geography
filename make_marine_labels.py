"""Build water-only label placements from Natural Earth's public-domain marine polygons.
Source: https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-physical-labels/
Downloaded 2026-12-10; marine-source.geojson is the reproducible source snapshot.
Labels describe named water areas, not authoritative maritime boundaries.
"""
import json,math
import build_geography as b
from shapely.geometry import shape,box,Point
from shapely import maximum_inscribed_circle
from shapely.ops import unary_union,polylabel
from shapely.affinity import translate,affine_transform
from PIL import ImageFont
regions={'World':(-180,-70,180,85),'Africa':(-26,-36,64,39),'Asia':(25,-12,180,82),'Europe':(-26,33,70,82),'North America':(-170,5,-45,84),'South America':(-84,-57,-32,14),'Oceania':(110,-50,245,30)}
source=json.loads((b.ROOT/'marine-source.geojson').read_text(encoding='utf-8'))
font=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',100)
land=unary_union([g.simplify(.03,preserve_topology=True) for g in b.GEOMS.values()])
seas=[]
for f in source['features']:
 p=f['properties'];kind=p['featurecla'];rank=p['scalerank']
 if kind not in ['ocean','sea','gulf','bay'] or rank>3:continue
 name=p.get('name_en') or p['name'].title()
 if name=='Caspian Sea':name+=' (inland lake)'
 g=shape(f['geometry']).buffer(0).simplify(.025,preserve_topology=True)
 seas.append((name,kind,rank,g))
out={}
for region,(w,s,e,n) in regions.items():
 scale=1000/(e-w);view=box(w,s,e,n)
 local_land=unary_union([translate(land,xoff=shift).intersection(view) for shift in [-360,0,360]])
 entries=[]
 for name,kind,rank,g in seas:
  clipped=unary_union([translate(g,xoff=shift).intersection(view) for shift in [-360,0,360]]).buffer(0)
  if clipped.is_empty:continue
  water=clipped.difference(local_land.buffer(0)).buffer(0)
  if water.is_empty:continue
  # Keep each date-line component when it has enough room for a useful ocean label.
  parts=sorted(b.polygons(water),key=lambda p:p.area,reverse=True)
  for part in parts[:2 if kind=='ocean' else 1]:
   projected=affine_transform(part,[scale,0,0,-scale,-w*scale,n*scale])
   if projected.area<1:continue
   point=Point(maximum_inscribed_circle(projected,tolerance=.3).coords[0])
   words=name.split();variants=[[' '.join(words)]]
   for cut in range(1,len(words)):variants.append([' '.join(words[:cut]),' '.join(words[cut:])])
   best=None
   for lines in variants:
    unitw=max(font.getlength(line)/100 for line in lines)+.7;unith=len(lines)*1.2+.6
    lo,hi=0,35
    for _ in range(14):
     size=(lo+hi)/2;rect=box(point.x-unitw*size/2,point.y-unith*size/2,point.x+unitw*size/2,point.y+unith*size/2)
     if projected.contains(rect):lo=size
     else:hi=size
    if best is None or lo>best[0]:best=(lo,lines,unitw,unith)
   size,lines,unitw,unith=best
   if size<.6:continue
   assert projected.contains(box(point.x-unitw*size/2,point.y-unith*size/2,point.x+unitw*size/2,point.y+unith*size/2))
   entries.append(dict(name=name,kind=kind,rank=rank,x=round(point.x,4),y=round(point.y,4),maxSize=round(size*.97,4),lines=lines,width=round(unitw,4),height=unith))
 out[region]=sorted(entries,key=lambda r:(r['kind']!='ocean',r['rank'],-r['maxSize']))
 print(region,len(entries),'water-validated labels',flush=True)
(b.ROOT/'marine-labels.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
