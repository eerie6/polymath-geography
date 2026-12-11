"""Rebuild the offline geography deck and study guide. No network needed."""
from pathlib import Path
import sys, json, zipfile, html, math, base64, textwrap, hashlib, sqlite3, re
ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / '.build-deps'))
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.path import Path as MPath
from matplotlib.patches import PathPatch
from shapely.geometry import shape, box, Polygon, MultiPolygon
from shapely.ops import unary_union, transform
from shapely.geometry.polygon import orient
from PIL import Image, ImageDraw, ImageFont
import genanki

OUT = ROOT / 'Geography Study Kit'
MEDIA = OUT / 'media'
MEDIA.mkdir(parents=True, exist_ok=True)
DATE = '2026-12-08'
ALL = json.loads((ROOT/'countries-source.json').read_text(encoding='utf-8'))
COUNTRIES = {('KOS' if c['cca3']=='UNK' else c['cca3']):c for c in ALL if c['unMember'] or c['cca3'] in ['VAT','PSE','TWN','UNK']}
assert len(COUNTRIES)==197
CONTENT = {}
EXPANSION=json.loads((ROOT/'geography-expansion-content.json').read_text(encoding='utf-8')) if (ROOT/'geography-expansion-content.json').exists() else {}
LANG_GUIDES=json.loads((ROOT/'language-recognition-content.json').read_text(encoding='utf-8')) if (ROOT/'language-recognition-content.json').exists() else {}
LAND_AREA=json.loads((ROOT/'land-area-content.json').read_text(encoding='utf-8')) if (ROOT/'land-area-content.json').exists() else {}
POP_HISTORY=json.loads((ROOT/'population-history-content.json').read_text(encoding='utf-8')) if (ROOT/'population-history-content.json').exists() else {}
CURRENCIES=json.loads((ROOT/'currency-content.json').read_text(encoding='utf-8')) if (ROOT/'currency-content.json').exists() else {}
for line in (ROOT/'country-content.txt').read_text(encoding='utf-8').splitlines():
    if line and not line.startswith('#'):
        iso, lang, anchors = line.split('|')
        CONTENT[iso] = {'language':lang, 'anchors':anchors.split('; ')}
assert set(CONTENT)==set(COUNTRIES), (set(COUNTRIES)-set(CONTENT),set(CONTENT)-set(COUNTRIES))

NAME_OVERRIDES={'COD':'Democratic Republic of the Congo','COG':'Republic of the Congo','CIV':"Côte d’Ivoire",'CPV':'Cabo Verde','FSM':'Federated States of Micronesia','VAT':'Vatican City (Holy See)','PSE':'Palestine'}
NAMES={c['cca3']:c['name']['common'] for c in ALL}
NAMES.update(NAME_OVERRIDES)
NAMES.update(KOS='Kosovo',ESH='Western Sahara*')

# Context-specific names retain sovereign-country grouping while naming the border territory.
BORDER_LABELS={
 ('BRA','FRA'):'France (French Guiana)', ('SUR','FRA'):'France (French Guiana)',
 ('CAN','DNK'):'Denmark (Greenland)',
 ('FRA','NLD'):'Kingdom of the Netherlands (Sint Maarten)',
 ('NLD','FRA'):'France (Saint Martin)',
 ('ESP','GBR'):'Gibraltar (UK territory)',
 ('CYP','GBR'):'UK Sovereign Base Areas (Akrotiri and Dhekelia)',
 ('IRL','GBR'):'United Kingdom (Northern Ireland)',
 ('MAR','ESP'):'Spain (North African territories)',
}
def border_label(target,neighbor):
    return BORDER_LABELS.get((target,neighbor),NAMES.get(neighbor,neighbor))

# Geographic windows select the relevant overseas component for world callouts.
BORDER_WINDOWS={
 ('BRA','FRA'):(-55,2,-51,6), ('SUR','FRA'):(-55,2,-51,6),
 ('CAN','DNK'):(-75,59,-10,84),
 ('FRA','NLD'):(-63.3,17.8,-62.8,18.2),
 ('NLD','FRA'):(-63.3,17.8,-62.8,18.2),
 ('ESP','GBR'):(-5.5,36,-5.2,36.3),
 ('CYP','GBR'):(32,34,35,36),
 ('IRL','GBR'):(-8.3,54,-5.3,55.5),
 ('MAR','ESP'):(-5.5,35.1,-2.8,36),
}

BORDERS={}
for iso,c in COUNTRIES.items():
    BORDERS[iso]=set({'UNK':'KOS','GUF':'FRA','GIB':'GBR'}.get(b,b) for b in c['borders'] if b not in ['HKG','MAC'])
BORDERS['LKA']=set()
BORDERS['CAN'].add('DNK'); BORDERS['DNK'].add('CAN')
BORDERS['FRA'].update(['BRA','SUR','NLD']); BORDERS['NLD'].add('FRA')
BORDERS['GBR'].update(['ESP','CYP']); BORDERS['CYP'].add('GBR')
for a,ns in BORDERS.items():
    for b in list(ns):
        if b in BORDERS:
            BORDERS[b].add(a)
assert 'LKA' not in BORDERS['IND']

NOTES={
'TWN':'Taiwan is self-governed under the Republic of China government; the People’s Republic of China claims Taiwan. Its international status is disputed. Shown as a separate study entry.',
'KOS':'Kosovo declared independence in 2008. It is recognized by many states; Serbia does not recognize its independence. Shown as a separate study entry.',
'AFG':'Flag: white flag used by the de facto authorities. The former republic tricolor remains familiar and is still used by some communities and diplomatic representations.',
'SYR':'Flag: green–white–black with three red stars, formally adopted in 2025.',
'CAN':'Includes the land boundary with the Kingdom of Denmark on Hans Island/Tartupaluk, agreed in 2022. The tiny boundary is located by a marker, not resolved by this map dataset.',
'DNK':'European Denmark borders Germany. The Kingdom also borders Canada on Hans Island/Tartupaluk through Greenland (2022 agreement). Its tiny boundary is located by a marker, not resolved by this map dataset.',
'FRA':'Includes Brazil and Suriname via French Guiana, and the Kingdom of the Netherlands via Saint Martin/Sint Maarten. Main map shows metropolitan France; border-bearing overseas areas appear in insets.',
'NLD':'European Netherlands borders Belgium and Germany. The Kingdom also borders France on Sint Maarten/Saint Martin; this is shown in an inset.',
'BRA':'France is a neighbor through French Guiana, an overseas department of France.',
'SUR':'France is a neighbor through French Guiana, an overseas department of France.',
'GBR':'Includes Ireland via Northern Ireland, Spain via Gibraltar, and Cyprus via the UK Sovereign Base Areas. Overseas border locations appear in insets.',
'ESP':'Includes Morocco at Ceuta and Melilla, and the United Kingdom at Gibraltar. Insets show these small border areas.',
'MAR':'Includes Spain at Ceuta and Melilla. Western Sahara is shown separately as a disputed territory; Morocco controls much of it.',
'CYP':'Cyprus is geographically grouped with Asia here. The UK Sovereign Base Areas are shown as a neighbor. The island is politically divided; northern Cyprus is included within the island outline, with its internal control line shown dashed.',
'ALB':'Kosovo is shown as a separate neighboring entity; its statehood is disputed.',
'MKD':'Kosovo is shown as a separate neighboring entity; its statehood is disputed.',
'MNE':'Kosovo is shown as a separate neighboring entity; its statehood is disputed.',
'SRB':'Kosovo is shown separately and listed as a neighboring entity; Serbia claims it as part of its territory.',
'DZA':'Western Sahara is shown separately as a disputed neighboring territory.',
'MRT':'Western Sahara is shown separately as a disputed neighboring territory.',
'ISR':'Palestine is shown separately. Boundaries and control in this region are disputed; the map is a generalized study map, not a current operational-control map.',
'PSE':'Includes the West Bank and Gaza Strip. Borders, sovereignty and control are contested; these are generalized geographic outlines, not current operational-control boundaries.',
'JOR':'Palestine is shown separately across the Jordan River; regional boundaries and control are disputed.',
'EGY':'Mostly in Africa, with Sinai in Asia. Palestine is a neighbor at Gaza.',
'IND':'Kashmir-related boundaries are disputed. Neighbor list uses actual adjacent administered territories; the claimed Afghanistan boundary is not counted.',
'PAK':'Kashmir-related boundaries are disputed. Map lines are generalized and are not an endorsement of territorial claims.',
'CHN':'Several boundaries are disputed. Hong Kong and Macao are not counted as foreign-country neighbors. Taiwan is shown separately as a study entry.',
'RUS':'Spans Europe and Asia; filed under Europe for study. Includes borders through Kaliningrad. Map uses generalized geographic boundaries, not current front lines.',
'UKR':'Includes Crimea in the geographic country outline. This map is not a depiction of current military control.',
'GEO':'Abkhazia and South Ossetia are included in Georgia’s outline; control and status are disputed.',
'AZE':'Includes the Nakhchivan exclave, which provides the border with Türkiye.',
'ARM':'Includes the border with Azerbaijan’s Nakhchivan exclave. Border accessibility is not implied.',
'SOM':'Includes Somaliland in Somalia’s country outline; Somaliland has separate de facto administration and contested status.',
'USA':'Main panel shows the contiguous states; Alaska and Hawaii appear in insets. Russia is across water, not a land neighbor.',
'LKA':'Sri Lanka has no land borders. India lies across the Palk Strait; Adam’s Bridge does not form a continuous land border.',
'SGP':'No land borders. Road bridges and causeways to Malaysia cross water and are not counted as land borders.',
'BHR':'No land borders. The causeway to Saudi Arabia crosses water.',
'KAZ':'Spans Asia and a small part of Europe; filed under Asia.',
'TUR':'Spans Asia and Europe; filed under Asia.',
'IDN':'Spans Asian and Oceanian geographic regions; filed under Asia.',
'TLS':'Filed under Asia, following the regional grouping used for this study set.',
'VAT':'Vatican City is the territorial state associated with the Holy See, the UN observer. Italian is used in everyday administration; Latin has institutional and liturgical roles.',
'SAU':'No land border with Bahrain: the connecting causeway crosses water.',
}
FEATURES=json.loads((ROOT/'world-source.geojson').read_text(encoding='utf-8'))['features']
RAW={f['properties']['ADM0_A3']:f for f in FEATURES}
def fkey(f):
    p=f['properties']; a=p['ADM0_A3']; iso=p['ISO_A3_EH']
    return {'KOS':'KOS','SAH':'ESH','CYN':'CYP','SOL':'SOM','MAF':'FRA','SXM':'NLD','GIB':'GBR','ESB':'GBR','WSB':'GBR','GRL':'DNK'}.get(a,iso if iso!='-99' else a)
GEOMS={}
for f in FEATURES:
    k=fkey(f)
    g=shape(f['geometry'])
    if not g.is_valid:g=g.buffer(0)
    GEOMS.setdefault(k,[]).append(g)
GEOMS={k:unary_union(gs) for k,gs in GEOMS.items()}
DISPUTED=json.loads((ROOT/'disputed-areas-source.geojson').read_text(encoding='utf-8'))['features']
CRIMEA=unary_union([shape(f['geometry']) for f in DISPUTED if f['properties']['NAME']=='Crimea'])
# Use Ukraine's internationally recognized outline, rather than the base layer's control-based assignment.
GEOMS['RUS']=GEOMS['RUS'].difference(CRIMEA)
GEOMS['UKR']=GEOMS['UKR'].union(CRIMEA)
VAT_DETAIL=json.loads((ROOT/'vatican-detail-source.geojson').read_text(encoding='utf-8'))
new_vatican=unary_union([shape(f['geometry']) for f in VAT_DETAIL['features']])
GEOMS['ITA']=GEOMS['ITA'].union(GEOMS['VAT']).difference(new_vatican)
GEOMS['VAT']=new_vatican
assert all(iso in GEOMS for iso in COUNTRIES)

def polygons(g):
    if g.is_empty:return []
    if g.geom_type=='Polygon':return [g]
    return [p for sub in getattr(g,'geoms',[]) for p in polygons(sub)]

def bounds_for(g):
    a,b,c,d=g.bounds
    # Atoll outlines and microstates still get meaningful regional context.
    dx=max(c-a,.002);dy=max(d-b,.002)
    return a-dx*.18,b-dy*.18,c+dx*.18,d+dy*.18

def panels(iso):
    custom={
      'FRA':[('Metropolitan France',(-7,40,12,53)),('French Guiana',(-56,1,-50,7)),('Saint Martin / Sint Maarten',(-63.18,17.99,-62.93,18.15))],
      'NLD':[('European Netherlands',(2.5,50,8,54.5)),('Sint Maarten / Saint Martin',(-63.18,17.99,-62.93,18.15))],
      'GBR':[('United Kingdom and Ireland',(-12,49,3,61.5)),('Gibraltar',(-5.39,36.10,-5.32,36.18)),('Sovereign Base Areas, Cyprus',(32.1,34.45,34.65,35.3))],
      'DNK':[('European Denmark',(7,53.5,16,58.5)),('Greenland / Canada',(-75,77,-45,85))],
      'CAN':[('Canada',(-146,39,-48,85)),('Hans Island / Tartupaluk',(-73,79,-60,83))],
      'USA':[('Contiguous states',(-129,22,-64,52)),('Alaska',(-181,49,-128,73)),('Hawaii',(-161,18,-154,23))],
      'ESP':[('Spain',(-11,34,5,45)),('Ceuta and Gibraltar',(-5.65,35.7,-5.15,36.3)),('Melilla',(-3.05,35.17,-2.86,35.36))],
      'MAR':[('Morocco',(-14,26,-.5,37)),('Ceuta',(-5.43,35.83,-5.26,35.94)),('Melilla',(-3.05,35.17,-2.86,35.36))],
      'RUS':[('Russia',(18,40,192,83)),('Western borders / Kaliningrad',(18,48,43,62)),('Caucasus',(38,40,51,46))],
      'NZL':[('Main islands',(165,-48,180,-33)),('Chatham Islands',(182.6,-44.6,184.1,-43.4))],
      'KIR':[('Gilbert Islands',(171,-3,177,5)),('Phoenix Islands',(187,-6,191,-2)),('Line Islands',(199,-12,211,6))],
      'FJI':[('Fiji',(175,-22,182,-12))],
      'AUS':[('Australia',(111,-45,155,-9))],
      'CHL':[('Continental Chile',(-80,-57,-65,-16)),('Rapa Nui',(-109.5,-27.25,-109.2,-27.02))],
      'ECU':[('Mainland Ecuador',(-82,-6,-74,2)),('Galápagos',(-92,-1.8,-89,.9))],
      'PRT':[('Mainland Portugal',(-10,36.5,-6,42.5)),('Azores',(-32,36,-24,40.5)),('Madeira',(-17.6,32.2,-16,33.5))],
      'ZAF':[('South Africa',(15,-36,34,-21))],
      'NOR':[('Mainland Norway',(3,56,34,72)),('Svalbard',(9,75,36,82))],
    }
    if iso in custom:return custom[iso]
    g=GEOMS[iso]
    # Overseas specks can make the main shape unreadable; retain the principal grouping.
    ps=polygons(g)
    if iso=='RUS':return []
    return [('Country and surrounding region',bounds_for(g))]

# Cache wrapped geometries for maps crossing the date line.
WRAPPED={}
for k,g in GEOMS.items():
    WRAPPED[k]=unary_union([transform(lambda x,y,z=None:([xx+360 for xx in x],y),p) if p.centroid.x<0 else p for p in polygons(g)])

def patch(ax,g,color,lw=.6,z=1):
    for p in polygons(g):
        p=orient(p,sign=1)
        verts=[];codes=[]
        for ring in [p.exterior,*p.interiors]:
            pts=list(ring.coords)
            verts.extend(pts);codes.extend([MPath.MOVETO]+[MPath.LINETO]*(len(pts)-2)+[MPath.CLOSEPOLY])
        ax.add_patch(PathPatch(MPath(verts,codes),facecolor=color,edgecolor='#999999',lw=lw,zorder=z))

REPORT={}
def make_map(iso):
    target=GEOMS[iso];ns=sorted(BORDERS[iso],key=lambda x:NAMES.get(x,x))
    nums={b:i+1 for i,b in enumerate(ns)}
    pp=panels(iso);n=len(pp)
    fig=plt.figure(figsize=(10,7.8 if n==1 else 9.3),facecolor='#181818')
    main_bottom=.23 if n==1 else .42
    axes=[fig.add_axes([.035,main_bottom,.93,.70 if n==1 else .50])]
    if n>1:
        for i in range(n-1):
            axes.append(fig.add_axes([.045+i*.91/(n-1),.215,.86/(n-1),.17]))
    visible=set(); labeled=set()
    for ax,(title,bb) in zip(axes,pp):
        # Equal-distance approximation at panel center, north always upward.
        west,south,east,north=bb
        pool=WRAPPED if east>180 else GEOMS
        view=box(*bb)
        ax.set_facecolor('#303030')
        ax.set_xlim(west,east);ax.set_ylim(south,north)
        ax.set_aspect(1/max(.16,math.cos(math.radians((south+north)/2))))
        ax.set_xticks([]);ax.set_yticks([])
        panel_index=axes.index(ax)
        ax.set_title('Regional map' if panel_index==0 else f'Inset {panel_index}',fontsize=11,color='#eeeeee',pad=5)
        for spine in ax.spines.values():spine.set_color('#c7d5d7')
        clipped={}
        for k,g in pool.items():
            if not g.intersects(view):continue
            q=g.intersection(view)
            tolerance=min((east-west)/1400,(north-south)/1000)
            q=q.simplify(tolerance,preserve_topology=True)
            if q.is_empty:continue
            clipped[k]=q
            color='#18869b' if k==iso else '#edbd66' if k in nums else '#686868'
            patch(ax,q,color,z=3 if k==iso else 2 if k in nums else 1)
            if k in nums:visible.add(k)
        candidates=[]
        for k in ns:
            if k not in clipped or not polygons(clipped[k]):continue
            pt=max(polygons(clipped[k]),key=lambda p:p.area).representative_point()
            candidates.append((k,pt.x,pt.y))
        # Separate name callouts into two evenly spaced columns to avoid label collisions.
        for side in [0,1]:
            group=sorted([v for v in candidates if int(v[1]>(west+east)/2)==side],key=lambda v:-v[2])
            for j,(k,x,y) in enumerate(group):
                ty=.86-j*.72/max(1,len(group)-1) if len(group)>1 else .5
                label=str(nums[k])+'. '+border_label(iso,k)
                label='\n'.join(textwrap.wrap(label,width=22))
                ax.annotate(label,xy=(x,y),xycoords='data',xytext=(.015 if side==0 else .985,ty),textcoords='axes fraction',ha='left' if side==0 else 'right',va='center',fontsize=8 if n>1 else 9,color='#25363b',bbox=dict(boxstyle='round,pad=.25',facecolor='#fff7e7',edgecolor='#7c682f',lw=.6,alpha=.96),arrowprops=dict(arrowstyle='-',color='#7c682f',lw=.7),zorder=9)
                labeled.add(k)
        if iso in ['CAN','DNK'] and 'Hans' in title or iso=='DNK' and 'Greenland' in title:
            ax.plot(-66.45,80.83,'o',ms=4,color='#963e3e',zorder=10)
            ax.annotate('Hans Island',(-66.45,80.83),xytext=(6,-13),textcoords='offset points',fontsize=8,color='#633333',zorder=11)
        if iso=='CYP' and 'CYN' in RAW:
            q=shape(RAW['CYN']['geometry'])
            for p in polygons(q):
                xx,yy=p.exterior.xy;ax.plot(xx,yy,color='#6d6363',lw=.7,ls='--',zorder=7)
        # Mark tiny target countries when the shape is hard to see at this regional scale.
        if iso in clipped:
            q=clipped[iso]
            if q.area/view.area<.002:
                pt=q.representative_point();ax.plot(pt.x,pt.y,'o',mfc='none',mec='#087186',ms=11,lw=1,zorder=8)
        ax.text(.98,.96,'N ↑',transform=ax.transAxes,ha='right',va='top',fontsize=9,color='#eeeeee',zorder=12)
    fig.text(.045,.975,'BLUE  target country     ORANGE  land neighbors     GRAY  other land',fontsize=10,color='#eeeeee',va='top')
    # Neighbor key is part of the image, so every number works offline in Anki.
    if ns:
        cols=2 if len(ns)<9 else 3
        rows=math.ceil(len(ns)/cols)
        key_lines=[0]*cols
        for j,k in enumerate(ns):
            col=j//rows;row=j%rows
            label=f'{nums[k]}. {border_label(iso,k)}'
            label='\n'.join(textwrap.wrap(label,width=30 if cols==3 else 42))
            fig.text(.05+col*.91/cols,.18-key_lines[col]*.022,label,fontsize=9,color='#eeeeee',va='top')
            key_lines[col]+=len(label.splitlines())
    else:fig.text(.05,.16,'No land-border neighbors. Nearby land is shown only for orientation.',fontsize=10,color='#eeeeee')
    credit='Natural Earth + geoBoundaries / Wikimedia Commons (public domain)' if iso=='VAT' else 'Made with Natural Earth'
    fig.text(.05,.035,credit+' • Generalized outlines; inset scales differ.',fontsize=8,color='#bbbbbb')
    if any(k in ['KOS','ESH'] for k in ns):fig.text(.05,.015,'* Disputed status; see the country note.',fontsize=8,color='#bbbbbb')
    path=MEDIA/f'geo_{iso.lower()}.png'
    fig.savefig(path,dpi=150,facecolor=fig.get_facecolor());plt.close(fig)
    REPORT[iso]={'neighbors':ns,'visible':sorted(visible),'labeled':sorted(labeled),'missing':sorted(set(ns)-labeled),'panels':len(pp)}

def continent(c):
    if c['cca3']=='CYP':return 'Asia'
    r=c['region'];s=c['subregion']
    if r=='Americas':return 'South America' if s=='South America' else 'North America'
    return r

def extract_flags():
    with zipfile.ZipFile(ROOT/'flags-source.zip') as z:
        for iso,c in COUNTRIES.items():
            src=f'country-flags-main/svg/{c["cca2"].lower()}.svg'
            data=z.read(src)
            if iso=='AFG':data=(ROOT/'afghanistan-flag.svg').read_bytes()
            (MEDIA/f'flag_{iso.lower()}.svg').write_bytes(data)

def source_links(iso,c):
    title={'COD':'Democratic Republic of the Congo','COG':'Republic of the Congo','CIV':"Ivory Coast",'CPV':'Cape Verde','FSM':'Federated States of Micronesia','VAT':'Vatican City','PSE':'State of Palestine','TUR':'Turkey'}.get(iso,c['name']['common'])
    from urllib.parse import quote
    links = [
      ('Country overview / further reading','https://en.wikipedia.org/wiki/'+quote(title.replace(' ','_'))),
      ('Country metadata','https://github.com/mledoze/countries'),
      ('Map data','https://www.naturalearthdata.com/downloads/10m-cultural-vectors/'),
      ('Flag source','https://github.com/hampusborgos/country-flags/blob/main/svg/'+c['cca2'].lower()+'.svg')]
    if iso=='AFG':links[-1]=('Flag source (public domain; vector by Lexicon)','https://commons.wikimedia.org/wiki/File:Flag_of_the_Taliban.svg')
    if iso=='VAT':links.append(('Detailed outline (public domain)','https://www.geoboundaries.org/api/current/gbOpen/VAT/ADM0/'))
    extras={'PSE': [('UN: State of Palestine status', 'https://www.un.org/en/about-us/non-member-states'), ('UN: Palestinian flag and status', 'https://www.un.org/unispal/document/palestines-status-at-the-un-explained-news-item/')], 'SYR': [('2025 constitutional flag specification (UNHCR Refworld)', 'https://www.refworld.org/sites/default/files/2026-06/sryia_constituional_declaration.pdf')]}
    links+=extras.get(iso,[])
    links.append(('Map boundary policy (generalized; disputed areas)','https://www.naturalearthdata.com/about/disputed-boundaries-policy/'))
    return links

def build():
    extract_flags()
    rows=[]
    for i,(iso,c) in enumerate(sorted(COUNTRIES.items(),key=lambda p:(continent(p[1]),NAMES[p[0]]))):
        if not (MEDIA/f'geo_{iso.lower()}.png').exists() or '--maps' in sys.argv:make_map(iso)
        make_locator(iso,c)
        row=dict(iso=iso,name=NAMES[iso],continent=continent(c),flag=f'flag_{iso.lower()}.svg',map=f'geo_{iso.lower()}.png',locator=f'locator_{iso.lower()}.png',neighbors=[border_label(iso,b) for b in sorted(BORDERS[iso],key=lambda k:NAMES[k])],note=NOTES.get(iso,''),sources=source_links(iso,c),**CONTENT[iso])
        if iso in CURRENCIES:
            row.update(CURRENCIES[iso]);row['sources']+=row['currency_sources']
        if iso in POP_HISTORY:
            row.update(POP_HISTORY[iso]);row['sources']+=row['population_history_sources']
        if iso in LAND_AREA:
            row.update(LAND_AREA[iso]);row['sources']+=row['land_area_sources']
        if iso in LANG_GUIDES:row.update(LANG_GUIDES[iso])
        if iso in EXPANSION:
            row.update(EXPANSION[iso]);row['sources']+=row['expansion_sources']
        rows.append(row)
        if (i+1)%20==0:print(f'Prepared {i+1}/197 countries',flush=True)
    (OUT/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
    if REPORT:(OUT/'map-validation.json').write_text(json.dumps(REPORT,indent=2),encoding='utf-8')
    export_anki(rows)
    export_html(rows)
    write_readme(rows)
    make_contact_sheet(rows)
    print('Built',OUT,flush=True)

CSS='''
.card { font-family: Arial, sans-serif; font-size: 20px; text-align:left; color:#203d43; background:#f8faf6; margin:0; padding:18px; line-height:1.5; }
.wrap{max-width:820px;margin:auto}.eyebrow{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#bdbdbd}.flag{height:92px;max-width:170px;object-fit:contain;margin:12px 0;filter:drop-shadow(0 1px 2px #777)}
h1{font-size:30px;margin:8px 0 18px}h2{font-size:16px;margin:22px 0 5px;color:#247080}.map{width:100%;height:auto;border-radius:8px}.prompt{font-size:25px;font-weight:bold;margin:20px 0}.note,.sources{font-size:13px;color:#bdbdbd}.note{border-left:3px solid #c5a66a;padding-left:12px;margin-top:20px}a{color:#16798b}li{margin:5px 0}.nightMode .wrap{color:#e4eeee}.nightMode .eyebrow,.nightMode .note,.nightMode .sources{color:#bbbbbb}.nightMode h2{color:#eeeeee}.nightMode a{color:#eeeeee}
'''
ANSWER='''<div class="wrap"><div class="eyebrow">{{Continent}} · Country profile</div><h2>1 · Flag</h2><img class="flag" src="{{Flag}}"><h1>2 · {{Name}}</h1><h2>3 · Shape and land neighbors</h2><img class="map" src="{{Map}}"><p><b>Land neighbors:</b> {{Neighbors}}</p><h2>4 · Known for</h2>{{Known}}<div class="note">{{Note}}</div><div class="sources">{{Sources}}</div></div>'''

CSS+='.language-recognition{margin-top:18px}.language-guide{border-top:1px solid #9aafb4;padding:15px 0;overflow-wrap:anywhere}.language-guide h4{margin:0 0 8px;font-size:19px}.language-guide p{margin:10px 0!important}.language-example,.native-name,.script-swatch{font-size:23px;line-height:1.9;white-space:normal;letter-spacing:normal}.language-example{unicode-bidi:isolate}.language-example mark{background:#fff1ab;color:#162e36;border-radius:2px}.language-meaning,.language-caveat,.language-confidence,.language-source,.language-intro{font-size:14px;line-height:1.6}.language-caveat{border-left:3px solid #bc974d;padding-left:10px}.details .language-section{grid-column:1/-1}.nightMode .language-guide{border-color:#526e74}'

CSS+='\n.card{background:#181818;color:#eeeeee}.eyebrow,.note,.sources{color:#bbbbbb}h2,a{color:#eeeeee}.capital{font-size:17px;font-weight:normal;color:#bbbbbb}.language-example mark{background:#63551e;color:#fff3bf}\n'

CSS+='.language-example mark{background:#ffe680!important;color:#202020!important}'

def export_anki(rows):
    fields=['ISO','Name','Continent','Flag','Map','Neighbors','Language','Known','Note','Sources','Locator']
    templates=[
      {'name':'01 Map → country','qfmt':'<div class="wrap"><div class="eyebrow">{{Continent}} · Map recall</div><div class="prompt">Which country is highlighted in blue?</div><img class="map" src="{{Map}}"><p>{{Neighbors}}</p><img class="locator" src="{{Locator}}"></div>','afmt':ANSWER},
      {'name':'02 Flag → country','qfmt':'<div class="wrap"><div class="eyebrow">{{Continent}} · Flag recall</div><div class="prompt">Which country uses this flag?</div><img class="flag" src="{{Flag}}"></div>','afmt':ANSWER},
      {'name':'03 Country → language','qfmt':'<div class="wrap"><div class="eyebrow">{{Continent}} · Language recall</div><h1>{{Name}}</h1><div class="prompt">What are its main language(s)?</div></div>','afmt':ANSWER},
      {'name':'04 Country → memory anchors','qfmt':'<div class="wrap"><div class="eyebrow">{{Continent}} · Connections</div><h1>{{Name}}</h1><div class="prompt">Recall two things this country is known for.</div></div>','afmt':ANSWER},
    ]
    # Anki discovers and rewrites media references in note fields, not interpolated
    # template src attributes. Keep complete img tags in fields for import/sync.
    for template in templates:
        for side in ['qfmt','afmt']:
            for field,cls in [('Flag','flag'),('Map','map'),('Locator','locator')]:
                template[side]=template[side].replace('<img class="'+cls+'" src="{{'+field+'}}">','{{'+field+'}}')
    model=genanki.Model(1862031208,'Polymath Geography — Country Profile v1',fields=[{'name':f} for f in fields],templates=templates,css=CSS,sort_field_index=1)
    conts=['Africa','Asia','Europe','North America','South America','Oceania']
    decks={ct:genanki.Deck(1862031300+i,f'Polymath Geography::{ct}') for i,ct in enumerate(conts)}
    for r in rows:
        sources=' · '.join(f'<a href="{html.escape(url)}">{html.escape(label)}</a>' for label,url in r['sources'])
        vals=[r['iso'],html.escape(r['name']),r['continent'],r['flag'],r['map'],html.escape(' · '.join(f'{i+1}. {n}' for i,n in enumerate(r['neighbors'])) or 'No land neighbors'),html.escape(r['language']),'<ul>'+''.join('<li>'+html.escape(a)+'</li>' for a in r['anchors'])+'</ul>',html.escape(r['note']),sources,r['locator']]
        # Preserve the existing note schema for compatible AnkiDroid updates.
        # The profile continuation lives after the known-for list in the same field.
        vals[1]+='<span class="capital"> · Capital: '+html.escape(r.get('capital',''))+'</span>'
        vals[7]+='<h2>5 · Why this place matters</h2><p>'+html.escape(r.get('why_matters',''))+'</p>'
        vals[6]+=r.get('language_guide_html','')
        vals[7]+='<h2>6 · Main language(s)</h2><div>'+vals[6]+'</div>'
        vals[7]+='<h2>7 · Physical geography</h2><p>'+html.escape(r.get('physical_geography',''))+'</p><h2>8 · Climate and seasons</h2><p>'+html.escape(r.get('climate_seasons',''))+'</p>'
        if r.get('currency'):
            vals[7]+='<h2>9 · Currency used</h2><p class="currency">'+html.escape(r['currency'])+'</p>'
        if r.get('population'):
            vals[7]+='<h2>10 · Estimated population</h2><p>'+html.escape(r['population'])+'</p><p class="note">'+html.escape(r.get('population_note', '1 July 2026 · UN medium projection (WPP 2024), not a census count. UN country/area coverage applies.'))+'</p>'
            vals[7]+='<h2>11 · Founding / independence</h2><p>'+html.escape(r['founding'])+'</p>'
        if r.get('land_area'):
            vals[7]+='<h2>12 · Total land area</h2><p>'+html.escape(r['land_area'])+'</p><p class="note">'+html.escape(r['land_area_note'])+'</p>'
        for index,key,cls in [(3,'flag','flag'),(4,'map','map'),(10,'locator','locator')]:
            vals[index]='<img class="'+cls+'" src="'+html.escape(r[key],quote=True)+'">'
        note=genanki.Note(model=model,fields=vals,guid=genanki.guid_for('polymath-geography-v1',r['iso']),tags=['geography',r['continent'].replace(' ','_'),r['iso']])
        decks[r['continent']].add_note(note)
    pack=genanki.Package(list(decks.values()))
    pack.media_files=[str(MEDIA/r[k]) for r in rows for k in ['flag','map','locator']]
    pack.write_to_file(str(OUT/'Polymath Geography.apkg'))

def export_html(rows):
    from continent_membership import annotate
    rows=annotate(rows)
    template=(ROOT/'study-guide-template.html').read_text(encoding='utf-8')
    template=template.replace('/*CHALLENGE_DATA*/{}',(ROOT/'challenge-data.json').read_text(encoding='utf-8'))
    template=template.replace('/*QUIZ_SHAPES*/{}',(ROOT/'quiz-shapes.json').read_text(encoding='utf-8'))
    template=template.replace('/*MARINE_LABELS*/{}',(ROOT/'marine-labels.json').read_text(encoding='utf-8'))
    embedded=[]
    for r in rows:
        v=dict(r)
        v['flag']='data:image/svg+xml;base64,'+base64.b64encode((MEDIA/r['flag']).read_bytes()).decode()
        v['map']='data:image/png;base64,'+base64.b64encode((MEDIA/r['map']).read_bytes()).decode()
        v['locator']='data:image/png;base64,'+base64.b64encode((MEDIA/r['locator']).read_bytes()).decode()
        embedded.append(v)
    (OUT/'Geography Study Guide.html').write_text(template.replace('/*COUNTRY_DATA*/[]',json.dumps(embedded,ensure_ascii=False).replace('</','<\\/')),encoding='utf-8')

def write_readme(rows):
    counts={ct:sum(r['continent']==ct for r in rows) for ct in ['Africa','Asia','Europe','North America','South America','Oceania']}
    text='''POLYMATH PROTOCOL — GEOGRAPHY STUDY KIT
Prepared 8 December 2026

START HERE
1. Copy "Polymath Geography.apkg" to your Android phone.
2. Open the file with AnkiDroid, or use AnkiDroid's Import option and select it.
3. Study a continent subdeck. Start with 5–10 new cards a day and adjust to your review time.
4. Every answer shows the same complete country profile in the requested order:
   flag; country name; country shape and land neighbors; known-for anchors; main language(s);
   6. currency used (currency name and ISO code, with selected usage notes);
   7. estimated population; 8. founding / independence milestone(s); 9. total land area in km².

WHAT IS INCLUDED
197 country profiles, with 4 focused recall cards each (788 cards total): map recognition,
flag recognition, languages, and two known-for anchors. The main study guide also has a
Country → neighbors quiz. In Anki, you can practice neighbor recall by covering the map key.
The HTML study guide is a single offline file: open it in a browser. It includes continent
filters, country selection, study mode and reveal-answer quizzes. No account or paid service
is needed. Source links require internet; images and study interactions do not.

CONTINENTS
'''+''.join(f'{ct}: {n} countries / {n*4} Anki cards\n' for ct,n in counts.items())+'''
North America includes Central America and the Caribbean. Oceania includes Australia and
Pacific island countries. Antarctica has no sovereign countries and therefore no country
cards. Transcontinental states are filed once: Russia in Europe; Türkiye and Kazakhstan in
Asia; Egypt in Africa. Cyprus and Timor-Leste are in Asia in this study grouping.

SCOPE AND INTERPRETATION
Land area: latest non-null World Bank / FAO AG.LND.TOTL.K2 observation per country,
with the year displayed; excludes inland water, continental shelf claims and EEZs.
Geographic coverage follows the source, not combined overseas realms. Vatican City
uses its government figure of 0.44 km². Checked 9 December 2026.
World Bank data: CC BY 4.0; source audit: Land area sources.json.

Taiwan uses end-August 2026 registered population; Kosovo uses the 2024 resident estimate.
Population for the original 195 entries: UN WPP 2024 medium projections for 1 July 2026, including the UN correction
file for Togo. These are rounded projections, not current census counts. Coverage follows
UN country/area definitions, not combined overseas realms. Checked 9 December 2026.
History: government/UN sources and a historical CIA World Factbook archive hosted by MIT.
Dates distinguish independence, unification, restoration, constitutional milestones and
traditional origins. There is no single exact founding year for every country.
Country-specific source links appear in each profile. The population/history source audit
is included as Population and history sources.json.

Currency entries were checked 8 December 2026 against the SIX ISO 4217 register
(published 17 September 2026) and linked usage sources. They cover main currencies
and selected significant parallel/regional uses, not every locally accepted payment method.
Currency register: https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html

The study list is 193 UN members plus Palestine, Vatican City (Holy See), Taiwan and Kosovo. It is a
defined learning checklist, not a claim that statehood questions are universally settled.
Taiwan and Kosovo have full profiles and quizzes. Western Sahara remains map context only.

"Main language(s)" is a learning summary of major everyday, shared and/or official languages.
It is not a complete list or a population ranking. Multilingual countries are not reduced
to a single language. A language labeled official need not be the main home language.
"Known for" means selected educational memory anchors, not an objective popularity ranking
or a complete description of a country's people and culture. These are original concise
editorial summaries; the country-overview links are further reading, not claim-by-claim citations.

MAP CONVENTIONS
Blue = target country. Amber = its listed land neighbors. Gray = other land.
Numbered badges match the full neighbor-name key beneath the map. North is up.
Neighbors include borders along inland rivers and lakes; sea boundaries and bridge/causeway
connections are excluded. Overseas land borders are included with insets and explicit notes
for France, the Kingdoms of Denmark and the Netherlands, and UK sovereign territories.
Maps are generalized study illustrations from Natural Earth 1:10m data, not cadastral or
navigation maps, and not up-to-the-minute military-control maps. Tiny islands and enclaves
may be simplified; all listed neighbors are represented and numbered. Insets use different
scales. Remote islands without land borders may be omitted from mainland-focused panels.
The 2022 Canada–Denmark boundary is marked by location; its tiny dividing line is not
resolved in the source geometry. Disputed situations have country-specific notes.

FLAGS
Flags are stored as actual SVG images, not emoji. Syria uses the green-white-black,
three-red-star design adopted in 2025. Afghanistan uses the white flag of the de facto
authorities, with a note about the former republic tricolor.

SOURCES AND CREDITS
Country checklist: https://www.un.org/en/model-united-nations/un-glance
Country metadata: https://github.com/mledoze/countries (ODbL-1.0; see accompanying license).
Metadata was used as a starting point; languages and border corrections are editorial.
Made with Natural Earth: https://www.naturalearthdata.com/ — public-domain map data.
Vatican City detail: geoBoundaries / Wikimedia Commons, public domain, 2017 outline.
https://www.geoboundaries.org/api/current/gbOpen/VAT/ADM0/
The Crimea outline is reassigned from Natural Earth's disputed-area layer to Ukraine
to match its internationally recognized country outline; this is not a control map.
Flag images: https://github.com/hampusborgos/country-flags — repository identifies the
flag designs as public domain, sourced largely from Wikimedia Commons.
Afghanistan flag override: Wikimedia Commons, File:Flag of the Taliban.svg; public domain,
vector by Lexicon. https://commons.wikimedia.org/wiki/File:Flag_of_the_Taliban.svg
Country-overview and flag links are included on each profile.

Selected checks:
Canada/Denmark: https://www.canada.ca/en/global-affairs/news/2022/06/boundary-dispute.html
UK/Cyprus: https://commonslibrary.parliament.uk/research-briefings/cbp-10540/
Syria flag: https://en.wikipedia.org/wiki/Flag_of_Syria
Afghanistan flag: https://mfa.gov.af/en/flag-and-symbol/
Sri Lanka geography: https://www.tourismsrilanka.org/about-sri-lanka/geography/
Further landmark research: https://whc.unesco.org/en/list/

REUSE AND REBUILD
The adapted country database is supplied as countries.json under ODbL-1.0, with source
attribution retained. Map images are made from public-domain Natural Earth data. The source
script and editorial content remain in the parent workspace for future corrections.
Validation checks cover country counts, complete fields, packaged media, card counts, and
whether every listed neighbor is shown and numbered on its country's map. Representative
map layouts are visually inspected. This is not a claim of exhaustive scholarly fact-checking
or an on-device AnkiDroid import test.
'''
    (OUT/'START HERE.txt').write_text(text,encoding='utf-8')

def make_contact_sheet(rows):
    examples=['FRA','CAN','CHN','VAT','CYP','FJI','GBR','RUS','BRA','NPL','LKA','ESP']
    sheet=Image.new('RGB',(1500,4*450),'#f1f4ef');d=ImageDraw.Draw(sheet)
    for i,iso in enumerate(examples):
        im=Image.open(MEDIA/f'geo_{iso.lower()}.png');im.thumbnail((490,415))
        x=(i%3)*500;y=(i//3)*450
        sheet.paste(im,(x+(500-im.width)//2,y+25));d.text((x+15,y+5),NAMES[iso],fill='#17383c')
    sheet.save(OUT/'Map preview.jpg',quality=90)

WORLD_BASE=None
WORLD_SIMPLE=None
def make_locator(iso,c):
    global WORLD_BASE,WORLD_SIMPLE
    width,height=1800,1000
    def xy(lon,lat):return (300+(lon+180)*1200/360,110+(85-lat)*650/170)
    def draw_geo(draw,g,color):
        for p in polygons(g):
            draw.polygon([xy(x,y) for x,y in p.exterior.coords],fill=color,outline='#999999',width=1)
    if WORLD_BASE is None:
        WORLD_SIMPLE={k:g.simplify(.1,preserve_topology=True) for k,g in GEOMS.items() if k!='ATA'}
        WORLD_BASE=Image.new('RGB',(width,height),'#181818');d=ImageDraw.Draw(WORLD_BASE)
        d.rectangle((300,110,1500,760),fill='#303030')
        for g in WORLD_SIMPLE.values():draw_geo(d,g,'#686868')
    im=WORLD_BASE.copy();d=ImageDraw.Draw(im)
    font=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',23)
    small=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',20)
    ns=sorted(BORDERS[iso],key=lambda k:NAMES[k])
    for k in ns:draw_geo(d,WORLD_SIMPLE[k],'#edbd66')
    draw_geo(d,WORLD_SIMPLE[iso],'#18869b')
    lat,lon=c['latlng'];x,y=xy(lon,lat);d.ellipse((x-9,y-9,x+9,y+9),outline='#b44436',width=3)
    d.text((300,25),'WORLD MAP · BLUE target · ORANGE land neighbors',fill='#eeeeee',font=font)
    targets=[]
    for k in ns:
        geometry=GEOMS[k]
        if (iso,k) in BORDER_WINDOWS:
            geometry=geometry.intersection(box(*BORDER_WINDOWS[(iso,k)]))
        pt=max(polygons(geometry),key=lambda p:p.area).representative_point()
        xx,yy=xy(pt.x,pt.y);targets.append((k,xx,yy))
    # Sorted callouts remain readable even for dense European and Asian border groups.
    targets.sort(key=lambda v:v[1]);cut=(len(targets)+1)//2
    for side,group in enumerate([targets[:cut],targets[cut:]]):
        group.sort(key=lambda v:v[2])
        for j,(k,xx,yy) in enumerate(group):
            ty=130+j*610/max(1,len(group)-1) if len(group)>1 else 430
            label='\n'.join(textwrap.wrap(border_label(iso,k),width=21))
            tx=15 if side==0 else 1518
            d.line((xx,yy,285 if side==0 else 1510,ty+14),fill='#6c633d',width=2)
            d.ellipse((xx-3,yy-3,xx+3,yy+3),fill='#6c633d')
            d.multiline_text((tx,ty),label,fill='#eeeeee',font=font,spacing=3)
    if not ns:d.text((300,805),'No land-border neighbors.',fill='#eeeeee',font=font)
    else:d.text((300,805),'Callout lines point into neighboring countries; they are not border lines.',fill='#eeeeee',font=small)
    d.text((300,850),'Overseas borders included. Read the country note for disputed areas.',fill='#bbbbbb',font=small)
    d.text((300,890),'Natural Earth · Generalized world overview · Zoom and pan for names.',fill='#bbbbbb',font=small)
    im.save(MEDIA/f'locator_{iso.lower()}.png')

CSS+='\n.locator{display:block;width:100%;max-width:520px;margin:12px auto}\n'
ANSWER=ANSWER.replace('<h2>4 · Known for</h2>','<img class="locator" src="{{Locator}}"><h2>4 · Known for</h2>')
if __name__=='__main__':build()
