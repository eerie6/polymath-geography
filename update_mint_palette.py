from pathlib import Path
p=Path('build_geography.py');s=p.read_text(encoding='utf-8')
colors={'#18869b':'#b8e6cd','#edbd66':'#dca3b0','#10191f':'#181818','#fbfcf8':'#f4f4f4','#e6f0f2':'#303030','#dce3dd':'#686868','#e0e5df':'#686868','#91a4a5':'#999999','#61777d':'#999999','#c6d9df':'#eeeeee','#a7bdc5':'#bbbbbb','#e4edf0':'#eeeeee','#b5c7cc':'#bbbbbb','#7ed4df':'#eeeeee','#74c0cd':'#eeeeee','#263f46':'#dddddd','#526b71':'#bdbdbd'}
for a,b in colors.items():s=s.replace(a,b)
s=s.replace('BLUE  target country     AMBER  land neighbors     GRAY  other land','MINT  target country     ROSE  land neighbors     GRAY  other land').replace('BLUE target · AMBER land neighbors','MINT target · ROSE land neighbors').replace('highlighted in blue','highlighted in mint green')
p.write_text(s,encoding='utf-8')
p=Path('study-guide-template.html');s=p.read_text(encoding='utf-8')
for a,b in colors.items():s=s.replace(a,b)
for a,b in {'#173b42':'#242424','#192830':'#252525','#245763':'#545454','#3e5661':'#555555','#197f90':'#666666','#176d80':'#555555','#c2dadb':'#dddddd','#526e74':'#aaaaaa','#f5f6ee':'#f2f2f2'}.items():s=s.replace(a,b)
s=s.replace('highlighted in blue','highlighted in mint green').replace('highlighted in amber','highlighted in rose').replace('Blue is the target; amber indicates land neighbors','Mint green is the target; rose indicates land neighbors')
p.write_text(s,encoding='utf-8')
