from pathlib import Path
import json,re,html
R=Path.cwd(); rows=json.loads((R/'Geography Study Kit/countries.json').read_text(encoding='utf-8'));countries={c['cca3']:c for c in json.loads((R/'countries-source.json').read_text(encoding='utf-8'))};history=json.loads((R/'founding-cia-extracted.json').read_text(encoding='utf-8'))
terrain=json.loads((R/'terrain-extracted.json').read_text(encoding='utf-8'));climate=json.loads((R/'climate-extracted.json').read_text(encoding='utf-8'))
base='https://start.csail.mit.edu/mirror/cia.gov/library/publications/the-world-factbook/fields/'
capfix={'ZAF':'Pretoria (administrative); Cape Town (legislative); Bloemfontein (judicial)','BOL':'Sucre (constitutional); La Paz (seat of government)','NLD':'Amsterdam; government sits in The Hague','BEN':'Porto-Novo; government is based in Cotonou','CHE':'Bern (federal city)','SWZ':'Mbabane (administrative); Lobamba (royal and legislative)','MYS':'Kuala Lumpur; Putrajaya is the administrative center','LKA':'Sri Jayewardenepura Kotte; Colombo is the principal commercial city','NRU':'No official capital; government offices in Yaren district','PSE':'East Jerusalem (claimed); Ramallah is the Palestinian administrative center','ISR':'Jerusalem (proclaimed; status and boundaries disputed)','IDN':'Jakarta; Nusantara is the planned successor, with transfer dependent on a presidential decree','EGY':'Cairo; government offices have relocated to the New Administrative Capital','CIV':'Yamoussoukro; Abidjan remains a major administrative and commercial center','GNQ':'Ciudad de la Paz (since January 2026)','MNG':'Ulaanbaatar','YEM':'Sana’a (constitutional); Aden serves as an interim government seat amid conflict'}
refs={'GNQ':'https://www.guineaecuatorialpress.com/index.php/noticias/el_presidente_de_la_republica_proclama_la_ciudad_de_la_paz_como_capital_de_la_republica_de_guinea_ecuatorial_con_la_firma_de_un_decreto_ley','BDI':'https://amategeko.gov.bi/wp-content/uploads/2019/11/BOB_No2BIS-2019.pdf','IDN':'https://en.mkri.id/news/details/2026-05-12/Capital_Relocation_Depends_on_Issuance_of_Presidential_Decree','EGY':'https://sis.gov.eg/en/egypt/basic-information/','ZAF':'https://www.gov.za/south-africa-glance','LKA':'https://www.mfa.gov.lk/national-profile-and-geography','PSE':'https://questions-statements.parliament.uk/written-questions/detail/2026-01-02/101966'}
manual={'PSE':('West Bank: hills and the Jordan Valley; Gaza: low Mediterranean coastal plain.','Mediterranean pattern: hot, dry summers and cooler, wetter winters; the Jordan Valley is warmer and drier.'),'SSD':('Broad plains, the White Nile and Sudd wetlands; higher ground toward the southern borders.','Tropical climate with a wetter season and a drier season; rainfall and timing differ between the wetter south and drier north.')}
connections={
'EGY':'The contrast between desert and the Nile valley makes Egypt a clear example of how access to water can concentrate farming, settlements and transport into a narrow corridor.',
'PSE':'The contrast between Gaza’s coastal plain, the West Bank hills and the Jordan Valley helps explain why nearby places can have different water, farming and transport conditions.',
'SSD':'The White Nile and Sudd wetlands connect water, ecology and mobility: wetlands support habitats but also change where overland transport can operate.',
'CHL':'Chile’s narrow coastal strip and high Andes show how mountains can create sharp differences in climate and constrain east–west travel.',
'NPL':'Nepal connects mountain geography with everyday life: steep relief affects roads, settlement and farming, while elevation changes temperature over short distances.',
'CHE':'Switzerland illustrates the importance of mountain passes and valleys: relief shapes routes, local climates and the connections between communities.',
'MDV':'The Maldives illustrates why elevation matters as much as area: low coral islands have little high ground, making coastal water levels a central planning issue.',
'NLD':'Low-lying terrain makes the Netherlands a useful case for connecting geography with engineering: drainage, flood protection and land use must be planned together.',
'JPN':'Japan’s mountainous island geography connects limited flat land, coastal settlement and transport. Compare the space available for cities with the extent of the mountains.',
'IDN':'Indonesia’s archipelago shows why the sea can be both a connector and a barrier: moving people and goods between islands depends on links across water.',
'BRA':'Brazil’s large lowlands, rivers and uplands make it a useful case for comparing transport routes and ecosystems across a very large territory.',
'CAN':'Canada connects scale with climate: long distances and cold northern conditions change the costs of transport, construction and maintaining services.',
'AUS':'Australia’s contrast between dry interior and coastal regions helps connect water availability with settlement and agricultural choices.',
'SAU':'Saudi Arabia’s desert environment makes water supply, heat and transport key links between physical geography and everyday infrastructure.',
'BGD':'Bangladesh’s low-lying delta shows the tradeoff of river landscapes: water and deposited sediment can support farming, while floods complicate settlement and infrastructure.'}
out={}
for r in rows:
 iso=r['iso'];c=countries[iso];anchor=history.get(iso,{}).get('anchor');t=terrain.get(anchor,'');cl=climate.get(anchor,'')
 if iso in manual:t,cl=manual[iso]
 assert t and cl,iso
 # Keep archive descriptions labeled, rather than representing old summaries as current weather normals.
 t=t[0].upper()+t[1:];cl=cl[0].upper()+cl[1:]
 lat=c['latlng'][0]
 if abs(lat)>23.5:season=('Northern Hemisphere seasonal guide: summer roughly June–August; winter December–February.' if lat>0 else 'Southern Hemisphere seasonal guide: summer roughly December–February; winter June–August.')+' Local elevation and rainfall create important exceptions.'
 else:season='Seasonal guide: in tropical regions, rainfall patterns often matter more than four temperature seasons. Wet/dry timing varies locally; use the country description above rather than one calendar for the whole country.'
 low=t.lower()
 if 'mountain' in low or 'rugged' in low:imp='Relief links geography to transport and settlement: steep slopes make routes harder to build, while valleys can concentrate roads, farms and towns.'
 elif 'desert' in low or 'arid' in cl.lower():imp='Water availability links geography to everyday life: dry conditions make the location of water supplies central to farming and settlement.'
 elif 'island' in low or not r['neighbors']:imp='Separation by water links geography to transport: ports and connections between islands or coasts can matter as much as distance on a map.'
 elif 'plain' in low or 'lowland' in low:imp='Low relief links geography to land use: flatter ground can ease construction and cultivation, while low-lying areas require attention to drainage and flooding.'
 else:imp='Compare terrain with climate to understand land use: elevation, water and the shape of the land influence which routes, crops and settlements are practical.'
 why=connections.get(iso,'Geographic starting point: '+t.rstrip('.')+'. '+imp)
 sources=[('Physical geography: CIA historical archive',base+'2125.html#'+(anchor or '')),('Climate: CIA historical archive',base+'2059.html#'+(anchor or ''))]
 if iso=='PSE':sources=[('Physical geography and climate: West Bank / Gaza archive',base+'2125.html#WE'),('Climate: West Bank / Gaza archive',base+'2059.html#WE')]
 if iso=='SSD':sources=[('South Sudan geography and climate','https://climateknowledgeportal.worldbank.org/country/south-sudan')]
 capital=capfix.get(iso,', '.join(c.get('capital',[])));assert capital,iso
 sources.append(('Capital reference',refs.get(iso,base+'2057.html#'+(anchor or ''))))
 out[iso]={'capital':capital,'physical_geography':t,'climate_seasons':cl.rstrip('.')+'. '+season,'why_matters':why,'expansion_sources':sources,'expansion_source_note':'Terrain and climate are broad historical reference descriptions, not live forecasts or recent climate normals. Connections are editorial explanations grounded in the geographic description; they are not rankings of countries.','expansion_checked':'2026-12-09'}
revised=dict(line.split('|',1) for line in (R/'country-connections.txt').read_text(encoding='utf-8-sig').splitlines() if line)
for iso,value in revised.items():out[iso]['why_matters']=value
(R/'geography-expansion-content.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
print('Prepared',len(out),'profiles')
