"""Main-study-area camera bounds, independent of the complete displayed country path."""
import build_geography as b
from shapely.geometry import box
import json
REGIONS={'World':(-180,-70,180,85),'Africa':(-26,-36,64,39),'Asia':(25,-12,180,82),'Europe':(-26,33,70,82),'North America':(-170,5,-45,84),'South America':(-84,-57,-32,14),'Oceania':(110,-50,245,30)}
def focus_bounds(iso,region,west,north,scale):
    # Reuse the main panel convention already used in the reference maps and silhouettes.
    view=box(*REGIONS[region]);pool=b.WRAPPED if region=='Oceania' else b.GEOMS
    visible=pool[iso].intersection(view)
    main=visible.intersection(box(*b.panels(iso)[0][1]))
    if main.is_empty:main=max(b.polygons(visible),key=lambda p:p.area)
    a,c,d,f=main.bounds
    # A wrapped main group may be split across the two edges of the flat world map.
    # Prefer the principal visible side instead of fitting the intervening ocean.
    if region!='Oceania' and d-a>300:
        main=max(b.polygons(main),key=lambda p:p.area);a,c,d,f=main.bounds
    return dict(x=round((a-west)*scale,4),y=round((north-f)*scale,4),width=round((d-a)*scale,4),height=round((f-c)*scale,4))
if __name__=='__main__':
    p=b.ROOT/'challenge-data.json';data=json.loads(p.read_text(encoding='utf-8'))
    for region,m in data.items():
        w,s,e,n=REGIONS[region]
        for f in m['features']:f['focus']=focus_bounds(f['iso'],region,w,n,1000/(e-w))
    p.write_text(json.dumps(data,separators=(',',':')),encoding='utf-8')
    print('Updated focus bounds; country paths and labels unchanged.')
