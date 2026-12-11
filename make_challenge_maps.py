import build_geography as b
import json,math
from make_focus_bounds import focus_bounds
from shapely.affinity import affine_transform
from shapely.ops import unary_union,nearest_points
from shapely.prepared import prep
from shapely.geometry import LineString
import build_geography as b
from shapely.geometry import box, Point
from PIL import ImageFont
font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf",12)
from shapely.ops import transform
regions={'World':(-180,-70,180,85),'Africa':(-26,-36,64,39),'Asia':(25,-12,180,82),'Europe':(-26,33,70,82),'North America':(-170,5,-45,84),'South America':(-84,-57,-32,14),'Oceania':(110,-50,245,30)}
rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'));out={}
for region,(w,s,e,n) in regions.items():
 scale=1000/(e-w);height=(n-s)*scale
 features=[];land_parts=[]
 for r in rows:
  g=b.GEOMS[r['iso']]
  if region=='Europe' and r['iso']=='DNK':g=g.intersection(box(7,54,16,58))
  if region=='Oceania':g=b.WRAPPED[r['iso']]
  g=g.intersection(box(w,s,e,n)).simplify(.025,preserve_topology=True)
  if g.is_empty:continue
  land_parts.append(affine_transform(g,[scale,0,0,-scale,-w*scale,n*scale]))
  parts=b.polygons(g)
  if not parts:continue
  paths=[]
  for p in parts:
   for ring in [p.exterior,*p.interiors]:
    pts=[((x-w)*scale,(n-y)*scale) for x,y in ring.coords]
    paths.append('M'+'L'.join(f'{x:.2f},{y:.2f}' for x,y in pts)+'Z')
  pt=max(parts,key=lambda p:p.area).representative_point()
  label_width=font.getlength(r['name'])+16
  label=None
  # Only place text internally when its entire padded rectangle fits the country.
  largest=max(parts,key=lambda p:p.area)
  candidates=[pt,largest.centroid]
  a,c,d,f=largest.bounds
  candidates += [Point(a+(d-a)*i/12,c+(f-c)*j/12) for i in range(1,12) for j in range(1,12)]
  for candidate in sorted(candidates,key=lambda q:q.distance(pt)):
   if largest.contains(box(candidate.x-label_width/scale/2,candidate.y-11/scale,candidate.x+label_width/scale/2,candidate.y+11/scale)):
    label={'x':round((candidate.x-w)*scale,2),'y':round((n-candidate.y)*scale,2),'inside':True,'width':label_width};break
  if region=='World':
   label=None
   words=r['name'].split()
   variants=[[r['name']]]
   for cut in range(1,len(words)):variants.append([' '.join(words[:cut]),' '.join(words[cut:])])
   if len(words)>2:variants.append(words)
   grid=[pt,largest.centroid]+[Point(a+(d-a)*i/24,c+(f-c)*j/24) for i in range(1,24) for j in range(1,24)]
   grid=sorted(grid,key=lambda q:q.distance(pt))
   metric=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',48)
   for size in [12,10,9,8,7,6,5,4,3,2.5,2,1.5,1,.75,.5]:
    if label:break
    for lines in variants:
     width=max(metric.getlength(line)*size/48 for line in lines)+size*1.5
     label_height=size*(1.3*len(lines)+1.5)
     for candidate in grid:
      if largest.contains(box(candidate.x-width/scale/2,candidate.y-label_height/scale/2,candidate.x+width/scale/2,candidate.y+label_height/scale/2)):
       label={'x':round((candidate.x-w)*scale,3),'y':round((n-candidate.y)*scale,3),'inside':True,'width':width,'fontSize':size,'lines':lines};break
     if label:break
  features.append(dict(focus=focus_bounds(r['iso'],region,w,n,scale),label=label,iso=r['iso'],path=''.join(paths),x=round((pt.x-w)*scale,2),y=round((n-pt.y)*scale,2),tiny=g.area*scale*scale<100,target=region=='World' or region in r.get('continents',[r['continent']])))
 expected={r['iso'] for r in rows if region=='World' or region in r.get('continents',[r['continent']])}
 assert expected=={f['iso'] for f in features if f['target']},(region,expected-{f['iso'] for f in features})
 outside=[f for f in features if f['target'] and f['label'] is None]
 if region=='World':
  out[region]={'height':height,'top':-15,'left':-20,'width':1040,'layoutHeight':height+30,'features':features}
  continue
 land_geometry=unary_union(land_parts)
 land=prep(land_geometry)
 occupied=[];leaders=[]
 for f in features:
  if f['target'] and f['label']:
   l=f['label'];occupied.append(box(l['x']-l['width']/2,l['y']-11,l['x']+l['width']/2,l['y']+11))
 names={r['iso']:r['name'] for r in rows}
 for f in sorted(outside,key=lambda f:(Point(f['x'],f['y']).distance(land_geometry.boundary),f['y'])):
  width=font.getlength(names[f['iso']])+16;point=Point(f['x'],f['y']);best=None
  for radius in range(20,701,15):
   for angle in range(0,360,15):
    x=f['x']+radius*math.cos(math.radians(angle));y=f['y']+radius*math.sin(math.radians(angle))
    rect=box(x-width/2,y-11,x+width/2,y+11)
    if rect.bounds[0]<-310 or rect.bounds[2]>1310 or y < -100 or y>height+100:continue
    if land.intersects(rect) or any(rect.intersects(r) for r in occupied):continue
    end=nearest_points(point,rect)[1];line=LineString([point,end])
    label_crossings=sum(line.intersects(r) for r in occupied)+sum(rect.intersects(l) for l in leaders)
    crossings=sum(line.crosses(l) for l in leaders)
    cost=line.length+crossings*2+label_crossings*5
    if best is None or cost<best[0]:best=(cost,x,y,rect,line,end)
   if best and radius>best[0]+width:break
  assert best is not None,(region,f['iso'])
  _,x,y,rect,line,end=best
  f['label']={'x':x,'y':y,'inside':False,'anchor':'middle','endX':end.x,'endY':end.y,'width':width}
  occupied.append(rect);leaders.append(line)
 top=min(-15,min((r.bounds[1]-10 for r in occupied),default=0))
 bottom=max(height+15,max((r.bounds[3]+10 for r in occupied),default=height))
 out[region]={'height':height,'top':top,'left':-320,'width':1640,'layoutHeight':bottom-top,'features':features}
(b.ROOT/'challenge-data.json').write_text(json.dumps(out,separators=(',',':')),encoding='utf-8')






