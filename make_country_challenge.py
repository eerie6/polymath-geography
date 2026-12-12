"""Run with the GeoNames cities500.zip archive as argument. Uses the guide's boundaries."""
import base64, gzip, json, math, sys, zipfile
from collections import defaultdict
import shapely
import build_geography as b

countries = {v['cca2']: k for k,v in b.COUNTRIES.items()}
places = defaultdict(list)
with zipfile.ZipFile(sys.argv[1]) as archive:
    for raw in archive.open('cities500.txt'):
        f = raw.decode().split('\t')
        if f[8] not in countries or f[7] not in {'PPL','PPLC','PPLA','PPLA2','PPLA3','PPLA4','PPLG'}:
            continue
        iso = countries[f[8]]
        places[iso].append([f[1],float(f[5]),float(f[4]),int(f[14]),int(f[0]),f[2]])

def project(iso):
    wrap = iso in {'FJI','KIR','NZL','RUS','USA','TUV','WSM','TON'}
    shape = (b.WRAPPED if wrap else b.GEOMS)[iso]
    west,south,east,north = shape.bounds
    cosine = max(.16, math.cos(math.radians((south+north)/2)))
    scale = 1000/max((east-west)*cosine,north-south)
    def xy(x,y):
        return round((x-west)*scale*cosine,3),round((north-y)*scale,3)
    width,height = xy(east,south)
    rows = places[iso]
    for row in rows:
        if wrap and row[1]<0: row[1]+=360
    shapely.prepare(shape)
    inside = shapely.contains_xy(shape,[r[1] for r in rows],[r[2] for r in rows])
    cities = []
    for (name,x,y,pop,code,ascii_name),ok in zip(rows,inside):
        if not ok: continue
        cities.append([name,*xy(x,y),pop,code,ascii_name if name!=ascii_name else ''])
    cities.sort(key=lambda row:-row[3])
    assert cities,iso
    paths=[]
    for poly in b.polygons(shape.simplify(.08/scale,preserve_topology=True)):
        for ring in [poly.exterior,*poly.interiors]:
            paths.append('M'+'L'.join('%g,%g'%xy(x,y) for x,y in ring.coords)+'Z')
    return [width,height,''.join(paths),cities]

packed={}
count=0
for iso in sorted(countries.values()):
    data=project(iso)
    count+=len(data[3])
    raw=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
    packed[iso]=base64.b64encode(gzip.compress(raw,compresslevel=5,mtime=0)).decode()
print(len(packed),count)
line='const cityPacks='+json.dumps(packed,separators=(',',':'))+';'
for file in ['study-guide-template.html','docs/index.html','Geography Study Kit/Geography Study Guide.html','docs/downloads/Geography Study Guide.html']:
    path=b.ROOT/file
    text=path.read_text()
    start=text.find('const cityPacks=')
    if start<0:start=text.index('</script></body>')
    else:text=text[:start]+text[text.index('\n',start)+1:]
    path.write_text(text[:start]+line+'\n'+text[start:])
