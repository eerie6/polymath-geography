"""Build a standalone anatomy guide from checked-in data and shared Geography UI."""
from pathlib import Path
import base64,html,json,re
root=Path(__file__).resolve().parent.parent
a=root/'anatomy'
def read(f):return (a/f).read_text(encoding='utf-8-sig')
def build():
 s=(root/'study-guide-template.html').read_text(encoding='utf-8')
 def take(start,end):
  i=s.index(start);return s[i:s.index(end,i)]
 paw=re.search(r'\.heading-paw\{[^}]*url\(([^)]+)\)',s)[1]
 gold=re.search(r'class="gauntlet-icon"[^>]*src="([^"]+)"',s)[1]
 css=read('atlas.css').replace('/*PAW*/',paw)
 # Share the header layout but exclude Geography's animation cycle.
 cat='data:image/gif;base64,'+base64.b64encode((a/'header-cat.gif').read_bytes()).decode()
 top=s[:s.index('</h1>',s.index('class="header-cat"'))+5]
 top=re.sub(r'(<img class="header-cat" src=")[^"]+',lambda m:m[1]+cat,top,count=1).replace('Polymath Geography','Polymath Anatomy').replace('</head>','<style>'+css+'</style></head>')
 topic=take('<main><div class="topic-bar">','<script>').replace('value="geography" selected','value="geography"').replace('value="anatomy"','value="anatomy" selected')
 intro="""<p>336 structure profiles · 3D models, bones, muscles, organs and recall practice</p>
 <p><a style="color:white" href="anatomy.html" download>Download offline guide</a> · <a style="color:white" id="deck-link" href="downloads/Polymath Anatomy.apkg" download>Download Anki deck</a></p></header>"""
 board=take('<div class="quiz-layout">','<article id="card">')
 mascot='data:image/png;base64,'+base64.b64encode((a/'quiz-mascot.png').read_bytes()).decode()
 board=re.sub(r'(<img class="scoreboard-cat"[^>]*src=")[^"]+',lambda m:m[1]+mascot,board,count=1)
 footer_cat='data:image/gif;base64,'+base64.b64encode((a/'footer-cat.gif').read_bytes()).decode()
 quiz_cat='data:image/png;base64,'+base64.b64encode((a/'quiz-cat.png').read_bytes()).decode()
 challenge_cat='data:image/gif;base64,'+base64.b64encode((a/'challenge-cat.gif').read_bytes()).decode()
 content=read('page.html').replace('<!--CHALLENGE_CAT-->',challenge_cat).replace('<!--GOLD_PAW-->',gold).replace('<!--QUIZ_CAT-->',quiz_cat).replace('<!--BOARD-->',board).replace('<!--CREDITS-->',html.escape(read('hra.txt')+'\n\n'+read('ATTRIBUTION.md')+'\n'+read('LICENSES.md')))
 shared=take('try{document.documentElement.dataset.theme','const continents=')+take('const earthBlastSprite=', 'function prepareQuizAttempt')+take('function formatPoints(', 'function closeQuizAttempt')+take('function speedPercent(', 'function startQuizCountdown')
 data=base64.b64encode((a/'geometry.bin').read_bytes()+(a/'adult-female.bin').read_bytes()).decode()
 shared=re.sub(r"const correctCatIcon='[^']+';", "const correctCatIcon='"+footer_cat+"';", shared)
 js="""document.getElementById('polymath-topic').onchange=function(){
 if(this.value==='geography'){this.value='anatomy';location.href=location.protocol==='file:'?'Geography Study Guide.html':'index.html'}
};
if(location.protocol==='file:')document.getElementById('deck-link').href='https://eerie6.github.io/polymath-geography/downloads/Polymath%20Anatomy.apkg';
""" + 'const adultMeshes='+read('adult-female.json')+',rows='+read('profiles.json')+';\nconst meshData="'+data+'",goldPaw="'+gold+'";\n'+read('renderer.js')+'\n'+shared+'\n'+read('atlas.js').replace('<!--FOOTER_CAT-->',footer_cat)
 page=top+intro+topic+content+'<script>\n'+js+'</script></body></html>'
 page=page.replace('336 structure profiles',str(sum(not r.get('parent') for r in json.loads(read('profiles.json'))))+' structure profiles')
 page='\n'.join(line.rstrip() for line in page.split('\n'))
 for dest in ('docs','Geography Study Kit'):
  if dest=='docs':
   import sys
   sys.path.insert(0,str(root))
   from endorsement_header import hosted
   output=hosted(page)
  else:output=page
  (root/dest/'anatomy.html').write_text(output,encoding='utf8',newline='\n')
if __name__=='__main__':build()
