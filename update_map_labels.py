from pathlib import Path
p=Path('build_geography.py');s=p.read_text(encoding='utf-8')
a=s.index('        placed=[]\n');b=s.index("        if iso in ['CAN','DNK']",a)
s=s[:a]+'''        candidates=[]
        for k in ns:
            if k not in clipped or not polygons(clipped[k]):continue
            pt=max(polygons(clipped[k]),key=lambda p:p.area).representative_point()
            candidates.append((k,pt.x,pt.y))
        # Separate name callouts into two evenly spaced columns to avoid label collisions.
        for side in [0,1]:
            group=sorted([v for v in candidates if int(v[1]>(west+east)/2)==side],key=lambda v:-v[2])
            for j,(k,x,y) in enumerate(group):
                ty=.86-j*.72/max(1,len(group)-1) if len(group)>1 else .5
                label=str(nums[k])+'. '+NAMES.get(k,k)
                label='\\n'.join(textwrap.wrap(label,width=22))
                ax.annotate(label,xy=(x,y),xycoords='data',xytext=(.015 if side==0 else .985,ty),textcoords='axes fraction',ha='left' if side==0 else 'right',va='center',fontsize=8 if n>1 else 9,color='#25363b',bbox=dict(boxstyle='round,pad=.25',facecolor='#fff7e7',edgecolor='#7c682f',lw=.6,alpha=.96),arrowprops=dict(arrowstyle='-',color='#7c682f',lw=.7),zorder=9)
                labeled.add(k)
''' + s[b:]
a=s.index('def make_locator(iso,c):');b=s.index("\nCSS+='",a)
s=s[:a]+'''def make_locator(iso,c):
    global WORLD_BASE,WORLD_SIMPLE
    width,height=1800,1000
    def xy(lon,lat):return (300+(lon+180)*1200/360,110+(85-lat)*650/170)
    def draw_geo(draw,g,color):
        for p in polygons(g):
            draw.polygon([xy(x,y) for x,y in p.exterior.coords],fill=color,outline='#91a4a5',width=1)
    if WORLD_BASE is None:
        WORLD_SIMPLE={k:g.simplify(.1,preserve_topology=True) for k,g in GEOMS.items() if k!='ATA'}
        WORLD_BASE=Image.new('RGB',(width,height),'#fbfcf8');d=ImageDraw.Draw(WORLD_BASE)
        d.rectangle((300,110,1500,760),fill='#e6f0f2')
        for g in WORLD_SIMPLE.values():draw_geo(d,g,'#dce3dd')
    im=WORLD_BASE.copy();d=ImageDraw.Draw(im)
    font=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',23)
    small=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',20)
    ns=sorted(BORDERS[iso],key=lambda k:NAMES[k])
    for k in ns:draw_geo(d,WORLD_SIMPLE[k],'#edbd66')
    draw_geo(d,WORLD_SIMPLE[iso],'#18869b')
    lat,lon=c['latlng'];x,y=xy(lon,lat);d.ellipse((x-9,y-9,x+9,y+9),outline='#b44436',width=3)
    d.text((300,25),'WORLD MAP · BLUE target · AMBER land neighbors',fill='#263f46',font=font)
    targets=[]
    for k in ns:
        pt=max(polygons(GEOMS[k]),key=lambda p:p.area).representative_point()
        xx,yy=xy(pt.x,pt.y);targets.append((k,xx,yy))
    # Sorted callouts remain readable even for dense European and Asian border groups.
    targets.sort(key=lambda v:v[1]);cut=(len(targets)+1)//2
    for side,group in enumerate([targets[:cut],targets[cut:]]):
        group.sort(key=lambda v:v[2])
        for j,(k,xx,yy) in enumerate(group):
            ty=130+j*610/max(1,len(group)-1) if len(group)>1 else 430
            label='\\n'.join(textwrap.wrap(NAMES[k],width=21))
            tx=15 if side==0 else 1518
            d.line((xx,yy,285 if side==0 else 1510,ty+14),fill='#6c633d',width=2)
            d.ellipse((xx-3,yy-3,xx+3,yy+3),fill='#6c633d')
            d.multiline_text((tx,ty),label,fill='#263f46',font=font,spacing=3)
    if not ns:d.text((300,805),'No land-border neighbors.',fill='#263f46',font=font)
    else:d.text((300,805),'Callout lines point into neighboring countries; they are not border lines.',fill='#263f46',font=small)
    d.text((300,850),'Overseas borders included. Read the country note for disputed areas.',fill='#526b71',font=small)
    d.text((300,890),'Natural Earth · Generalized world overview · Zoom and pan for names.',fill='#526b71',font=small)
    im.save(MEDIA/f'locator_{iso.lower()}.png')
''' + s[b:]
p.write_text(s,encoding='utf-8')
p=Path('study-guide-template.html');s=p.read_text(encoding='utf-8').replace("$('largemap').src=items[index].map","$('largemap').src=items[index].locator").replace('aria-label="Enlarged country map"','aria-label="Enlarged world map"').replace('alt="Enlarged country and neighbor map"','alt="World map highlighting the selected country with named land-border neighbors"').replace('dialog img{display:block;width:1500px;max-width:none}','dialog img{display:block;width:1800px;max-width:none}');p.write_text(s,encoding='utf-8')
