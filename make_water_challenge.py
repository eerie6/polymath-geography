"""Generate projected water targets from Natural Earth 1:10m public domain layers."""
import json, sys, urllib.request
from pathlib import Path
from collections import defaultdict
from shapely.geometry import shape, box, Point
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely import maximum_inscribed_circle

root = Path(__file__).parent
views={'World':(-180,-90,180,85),'Africa':(-26,-36,64,39),'Asia':(25,-12,180,82),'Europe':(-26,33,70,82),'North America':(-170,5,-45,84),'South America':(-84,-57,-32,14),'Oceania':(110,-50,245,30)}
def layer(name):
    if len(sys.argv)>1:
        return json.loads((Path(sys.argv[1])/(name+'.json')).read_bytes())['features']
    url='https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_'+name+'.geojson'
    return json.load(urllib.request.urlopen(url))['features']

groups=defaultdict(list)
labels=json.loads((root/'marine-labels.json').read_bytes())
def clean(name):
    return name.replace(' (inland lake)','')
marine={clean(row['name']) for rows in labels.values() for row in rows}
passages={'Mozambique Channel','English Channel','Davis Strait','Drake Passage','Hudson Strait','Strait of Malacca','Taiwan Strait','Strait of Gibraltar','Bass Strait','Torres Strait','Cook Strait','Strait of Magellan','Denmark Strait','Korea Strait','Luzon Strait','Singapore Strait','Bab-el-Mandeb','Bosporus','Dardanelles'}
for f in json.loads((root/'marine-source.geojson').read_bytes())['features']:
    p=f['properties']
    name=p['name_en'] or (p['name'] or '').title()
    if name in marine or name in passages or p['featurecla']=='sea':
        kind='lake' if name=='Caspian Sea' else p['featurecla']
        groups[kind,name].append(shape(f['geometry']).buffer(0))
for f in layer('lakes'):
    p=f['properties']
    name=p['name_en']
    if p['scalerank']>1 or not name or name in ['McLeod Bay','Lagoa Mirim','Eyre North']:continue
    name={'Nyanza':'Victoria','South Aral Sea':'Aral Sea','North Aral Sea':'Aral Sea'}.get(name,name)
    name=name+' Lake' if name in ['Great Salt','Great Bear','Great Slave'] else name if name=='Aral Sea' else 'Lake '+name
    groups['lake',name].append(shape(f['geometry']).buffer(0))
rivers=set('Amazonas Nile Yangtze Mississippi Missouri Niger Zambezi Congo Ganges Indus Mekong Danube Volga Ob Lena Amur Murray Darling Paraná Orinoco Mackenzie Yukon Columbia Brahmaputra Euphrates Rhine Thames Seine Tigris Colorado Irrawaddy Yellow'.split())|{'Blue Nile','White Nile','St. Lawrence'}
# These marine label polygons collapse to slivers along the coast.
# Use representative points in the channels instead of drawing false boundaries.
channels={'Luzon Strait':(121.5,20.5),'Drake Passage':(-64,-59),
          'Strait of Gibraltar':(-5.55,35.96),'Bab-el-Mandeb':(43.32,12.55)}
# Polar label features overlap ice shelves. Mark open-water locations.
channels.update({'Scotia Sea':(-45,-57),'Ross Sea':(175,-74),
                 'Weddell Sea':(-40,-70),'Bellingshausen Sea':(-85,-69),
                 'Amundsen Sea':(-112,-73),'Davis Sea':(92,-65)})
# IHO S-23, section 21A. Natural Earth has no corresponding polygon.
groups['sea','Celtic Sea']=[]
channels['Celtic Sea']=(-7.5,50)
channels['Sea of the Hebrides']=(-6.8,57.1)
# See sea-audit.md. Avoid speculative limits and low-overlap label polygons.
regional_points={('Asia','Chukchi Sea'),('North America','Bering Sea')}
marker_only={'Sargasso Sea','Sea of Crete','Bohai Sea','Salish Sea',
             'Sibuyan Sea','Bohol Sea','Samar Sea','Visayan Sea',
             'Yellow Sea','Arafura Sea','Seto Inland Sea','Aegean Sea',
             'Lincoln Sea','Kattegat','Ligurian Sea','Bali Sea',
             'Halmahera Sea','Mediterranean Sea','Flores Sea'}
for f in layer('rivers_lake_centerlines'):
    p=f['properties']
    name=p['name_en']
    number=p['rivernum']
    if (name=='Colorado' and number!=163) or (name=='Columbia' and number==103):
        continue  # Argentine Colorado and mislabeled Snake River
    name={('Huang',66):'Yellow',('Rhein',105):'Rhine',('Al Furat',69):'Euphrates',
          ('Firat',65):'Euphrates'}.get((name,number),name)
    if name in rivers and p['scalerank']<=5:
        line=shape(f['geometry'])
        if name=='Paraná' and number==36:
            # Above the junction with segment 99 this line follows the Paraguay.
            line=line.intersection(box(-70,-40,-50,-27.314))
        groups['river',('Amazon' if name=='Amazonas' else name)+' River'].append(line)
def parts(g,kind):
    if g.is_empty:return []
    if g.geom_type==kind:return [g]
    return [p for sub in getattr(g,'geoms',[]) for p in parts(sub,kind)]
out={}
for region,(w,s,e,n) in views.items():
    view=box(w,s,e,n)
    scale=1000/(e-w)
    def xy(x,y):return [round((x-w)*scale,3),round((n-y)*scale,3)]
    if region=='World':
        antarctica=next(shape(f['geometry']) for f in json.loads((root/'world-source.geojson').read_bytes())['features'] if f['properties']['ADM0_A3']=='ATA')
        coast=''.join('M'+'L'.join('%g,%g'%tuple(xy(*pt[:2])) for pt in poly.exterior.coords)+'Z'
                      for poly in parts(antarctica.simplify(.035),'Polygon') if poly.area>.005)
        (root/'water-antarctica.json').write_text(json.dumps(coast))
    rows=[]
    for (kind,name),pieces in groups.items():
        if region=='Asia' and name=='Norwegian Sea':continue
        if name in channels:
            point=Point(*channels[name])
            if view.contains(point):
                x,y=xy(point.x,point.y)
                rows.append(dict(name=name,kind=kind,x=x,y=y,path=f'M{x},{y}'))
            continue
        g=unary_union(pieces)
        if e>180:g=unary_union([g,translate(g,xoff=360)])
        river=kind=='river'
        clipped=g.intersection(view)
        paths=parts(clipped,'LineString' if river else 'Polygon')
        if not paths:continue
        major=max(paths,key=lambda a:a.length if river else a.area)
        pos=next((r for r in labels[region] if clean(r['name'])==name),None)
        if name=='Bosporus':x,y=xy(29.0668,41.1155)
        elif name=='Samar Sea':x,y=xy(124.25,11.85)
        elif name=='Salish Sea':x,y=xy(-123.5,48.2)
        elif pos:x,y=pos['x'],pos['y']
        else:
            if region!='World' and (clipped.length/g.length if river else clipped.area/g.area)<.18:continue
            point=major.interpolate(.5,normalized=True) if river else maximum_inscribed_circle(major,tolerance=.005).boundary.geoms[0]
            x,y=xy(point.x,point.y)
        if not river and not clipped.contains(Point(w+x/scale,n-y/scale)):
            raise ValueError((region,name,'marker outside water geometry'))
        def path(p):
            q=p.simplify(.1/scale,preserve_topology=True)
            rings=[q] if river else [q.exterior,*q.interiors]
            return ''.join('M'+'L'.join('%g,%g'%tuple(xy(*pt[:2])) for pt in ring.coords)+('' if river else 'Z') for ring in rings)
        rows.append(dict(name=name,kind=kind,x=x,y=y,path=f'M{x},{y}' if name in marker_only or (region,name) in regional_points else ''.join(map(path,paths))))
    out[region]=rows
    print(region,len(rows))
(root/'water-targets.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))
