"""Include the same local controls and map data in both web and offline editions."""
from pathlib import Path
root=Path(__file__).parent
def read(name):
    return (root/name).read_text(encoding='utf8')
for file in ['study-guide-template.html','docs/index.html','Geography Study Kit/Geography Study Guide.html','docs/downloads/Geography Study Guide.html']:
    text=read(file)
    for key,anchor,source,comment in [
        ('style','</head>','<style>'+read('water-challenge.css')+'</style>','html'),
        ('panel','<details id="country-challenge">',read('water-challenge.html'),'html'),
        ('script','const cityPacks=',"const WATER_ANTARCTICA="+read("water-antarctica.json")+";\nconst WATER_TARGETS="+read('water-targets.json')+';\n'+read('water-challenge.js'),'js')]:
        marker='water-challenge-'+key
        start='<!-- '+marker+' -->' if comment=='html' else '// '+marker
        if start in text:
            text=text[:text.index(start)]+text[text.index(anchor,text.index(start)):]
        assert text.count(anchor)==1
        text=text.replace(anchor,start+'\n'+source+'\n'+anchor)
    (root/file).write_text(text,encoding='utf8')
