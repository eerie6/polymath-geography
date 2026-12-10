from pathlib import Path
import json,re,shutil
from decimal import Decimal
R=Path(__file__).resolve().parent
pop=json.loads((R/'population-2026-extracted.json').read_text(encoding='utf-8'))
hist=json.loads((R/'founding-cia-extracted.json').read_text(encoding='utf-8'))
UN='https://population.un.org/wpp/'
CIA='https://start.csail.mit.edu/mirror/cia.gov/library/publications/the-world-factbook/fields/2088.html'
# Milestones are deliberately distinguished from a single supposed birth date.
overrides='''AFG|1919 — Independence in foreign affairs from British control.
AND|1278 — Co-principality established.
ARE|1971 — Independence and formation of the federation.
AUS|1901 — Federation of the Australian colonies; sovereignty evolved subsequently.
AUT|1918 — Republic proclaimed; Austrian state history is much older.
AZE|1991 — Independence declared and subsequently adopted by parliament.
BEL|1830 — Independence declared; monarchy inaugurated in 1831.
BGD|1971 — Independence declared in March; victory achieved in December.
BGR|1908 — Full independence; autonomy had begun in 1878.
BIH|1992 — Independence following the referendum.
BTN|1907 — Hereditary monarchy established; not the beginning of Bhutanese history.
CAN|1867 — Confederation; an important later autonomy milestone was 1931.
CHE|1291 — Traditional confederation milestone (Federal Charter); 1848 — modern federal state.
CHL|1818 — Independence proclaimed.
CHN|1949 — People's Republic established; Chinese state history extends far earlier.
COL|1810 — Beginning of the independence movement; not the completion of independence.
CUB|1902 — Independent republic inaugurated after US administration.
CYP|1960 — Republic became independent of Britain.
CZE|1993 — Czech Republic formed when Czechoslovakia dissolved.
DEU|1871 — German unification; 1949 — Federal Republic established; 1990 — reunification.
DNK|Around 965 — Medieval unification milestone; no single exact founding year.
ECU|1822 — Independence from Spanish rule; the separate Ecuadorian state developed later.
EGY|1922 — Modern independence from Britain; not the founding of ancient Egypt.
ESP|1479 — Dynastic union of the crowns of Castile and Aragon; state formation was gradual.
EST|1991 — Independence restored after Soviet rule; not its first statehood.
ETH|No single agreed founding year: the state has ancient roots; an exact national birth year would be misleading.
FRA|1792 — First Republic; 1958 — current Fifth Republic. France developed over centuries, with no single founding year.
FSM|1986 — Independence and Compact of Free Association with the United States took effect.
GBR|1707 — Kingdom of Great Britain formed; 1801 — United Kingdom formed. The state's territory and name changed later.
GEO|1991 — Independence restored following Soviet rule.
GNB|1973 — Independence proclaimed; Portugal recognized it in 1974.
GRC|1830 — Independence recognized through the London Protocol.
HUN|Around 1000 — Kingdom established under Stephen I; the precise coronation dating varies.
IDN|1945 — Independence proclaimed; Dutch transfer of sovereignty followed in 1949.
IRL|1922 — Irish Free State established.
IRN|1501 — Safavid reunification milestone; 1979 — Islamic Republic. Persian state history is much older.
ISL|1918 — Sovereign kingdom; 1944 — independent republic.
ISR|1948 — State proclaimed.
ITA|1861 — Kingdom of Italy proclaimed during unification.
JPN|No single verified founding year. 1947 — current constitution took effect; this is a constitutional milestone, not Japan's origin.
KOR|1948 — Republic of Korea established; liberation from Japanese rule was in 1945.
PRK|1948 — Democratic People's Republic of Korea established; liberation from Japanese rule was in 1945.
LAO|1953 — Full independence from France.
LBY|1951 — Independent kingdom established.
LIE|1719 — Principality established; 1806 — sovereignty after the Holy Roman Empire ended.
LTU|1990 — Independence restored; Lithuanian statehood is much older.
LUX|1839 — Separation from the Netherlands and territorial settlement; an important sovereignty milestone, not the first existence of Luxembourg.
LVA|1918 — Independence proclaimed.
MCO|1419 — Grimaldi rule permanently established; a dynastic milestone, not a single uncontested founding date.
MEX|1810 — Independence movement began; 1821 — independence achieved.
MHL|1986 — Independence and Compact of Free Association with the United States took effect.
MKD|1991 — Independence referendum and separation from Yugoslavia.
MLI|1960 — Independent republic after the Mali Federation broke up.
MNE|2006 — Independence restored after the union with Serbia ended.
MNG|1921 — Revolution and independence milestone; not the beginning of Mongolian state history.
MYS|1957 — Malaya became independent; 1963 — Malaysia formed.
NLD|1581 — Independence declared; 1648 — recognized by Spain. State formation involved several stages.
NOR|1905 — Union with Sweden dissolved; Norwegian statehood is much older.
NPL|1768 — Unification milestone under the Shah monarchy.
NZL|1907 — Dominion status; 1947 — Statute of Westminster adopted. Sovereignty developed gradually.
OMN|1650 — Portuguese expulsion; a sovereignty milestone, not the first Omani state.
PAN|1903 — Separation from Colombia.
PER|1821 — Independence proclaimed.
PHL|1898 — Independence proclaimed; 1946 — independence recognized by the United States.
PLW|1994 — Independence and Compact of Free Association with the United States took effect.
POL|1918 — Independence restored; not the beginning of Polish statehood.
PRT|1143 — Kingdom recognized; 1910 — republic proclaimed.
ROU|1877 — Independence declared; 1878 — internationally recognized.
RUS|1991 — Russian Federation continued the USSR's UN membership as the Soviet Union dissolved; Russian state history is much older.
SAU|1932 — Unified Kingdom of Saudi Arabia established.
SEN|1960 — Independence; separate republic after the Mali Federation dissolved.
SMR|301 CE — Traditional founding date; this is a tradition, not a securely documented exact founding year.
SOM|1960 — Union of the former British and Italian Somaliland territories.
SRB|2006 — Independent state following the end of the union with Montenegro; earlier Serbian states predate it.
SVK|1993 — Slovak Republic formed when Czechoslovakia dissolved.
SWE|1523 — Gustav Vasa became king and independent rule was restored; medieval origins are earlier.
SYR|1946 — French forces withdrew, completing independence.
THA|1238 — Traditional Sukhothai kingdom milestone; not an exact founding date for the present state.
TLS|1975 — Independence proclaimed; 2002 — independence restored.
TON|1970 — British protected status ended; the kingdom existed earlier.
TUR|1923 — Republic proclaimed; earlier states preceded it.
TZA|1964 — Tanganyika and Zanzibar united to form the present state.
UKR|1991 — Independence proclaimed.
URY|1825 — Independence declared from Brazil.
USA|1776 — Independence declared.
UZB|1991 — Independence from the Soviet Union.
VAT|1929 — Vatican City State created by the Lateran Treaty (signed in February, ratified in June).
VEN|1811 — Independence declared from Spain.
VNM|1945 — Independence proclaimed; this is not the date of later reunification.
YEM|1990 — North and South Yemen united.
ZAF|1910 — Union of South Africa formed; 1961 — republic established.
PSE|1988 — State of Palestine proclaimed; this does not imply universally recognized or fully realized sovereignty.
SSD|2011 — Independence from Sudan.'''
ov=dict(line.split('|',1) for line in overrides.splitlines())
refs={
'CHE':'https://www.aboutswitzerland.eda.admin.ch/en/the-history-of-switzerland',
'CHL':'https://www.archivonacional.gob.cl/acta-de-la-independencia-de-chile',
'ESP':'https://www.lamoncloa.gob.es/espana/historico/documents/espanahoy2007.pdf',
'FRA':'https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/les-regimes-politiques/',
'GRC':'https://200years.mfa.gr/en/international-treaties-en/',
'IRL':'https://prelive.oireachtas.ie/en/visit-and-learn/centenaries/treaty-debates/the-treaty-in-context/',
'JPN':'https://www.ndl.go.jp/constitution/e/outline/05outline.html',
'KOR':'https://2021-2025.state.gov/u-s-relations-with-the-republic-of-korea/',
'PRK':'https://2021-2025.state.gov/u-s-relations-with-the-republic-of-korea/',
'LAO':'https://archivesdiplomatiques.diplomatie.gouv.fr/ark%3A/14366/12wtjfk5z64n',
'MYS':'https://www.malaysia.gov.my/en/government/learn-about-malaysia',
'NZL':'https://www3.parliament.nz/en/pb/research-papers/document/00PLLawRP07041/new-zealand-sovereignty-1857-1907-1947-or-1987/',
'RUS':'https://ask.un.org/faq/378083',
'VAT':'https://www.vaticanstate.va/en/state-and-government/general-informations.html',
'PSE':'https://digitallibrary.un.org/record/53922?ln=en',
'SSD':'https://www.un.org/en/about-us/member-states/south-sudan'}
out={}
for iso,p in pop.items():
    n=int(Decimal(p['TPopulation1July'])*1000)
    display=(f'{n/1e9:.3g} billion' if n>=1e9 else f'{n/1e6:.3g} million' if n>=1e6 else f'{float(f"{n:.3g}"):,.0f}')
    h=hist.get(iso,{})
    if iso in ov:found=ov[iso]
    else:
        raw=h['text'];year=re.search(r'\b\d{4}\b',raw)[0]
        origin=re.search(r'\(from (.*?)\)',raw)
        found=year+' — Independence'+(' from '+origin[1] if origin else '')+'.'
    hs=refs.get(iso,CIA+'#'+h.get('anchor',''))
    out[iso]={'population':f'About {display} people','population_people':n,'population_date':'2026-07-01','population_basis':'UN World Population Prospects 2024, medium projection; not a census count. UN country/area coverage applies.','population_source':UN,'population_correction':p.get('correction_file'),'founding':found,'founding_source':hs,'history_source_label':'Government / UN historical source' if iso in refs else 'CIA World Factbook historical archive (MIT mirror)','population_history_checked':'2026-12-09','population_history_sources':[('Population: UN WPP 2024',UN),('History: government / UN' if iso in refs else 'History: CIA archive at MIT',hs)]}
assert len(out)==195
(R/'population-history-content.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
# Preserve the model fields and note GUIDs to keep review history.
p=R/'build_geography.py';s=p.read_text(encoding='utf-8')
if 'POP_HISTORY=' not in s:
    at='CURRENCIES=json.loads'
    s=s.replace(at,"POP_HISTORY=json.loads((ROOT/'population-history-content.json').read_text(encoding='utf-8')) if (ROOT/'population-history-content.json').exists() else {}\n"+at)
    s=s.replace('        rows.append(row)',"        if iso in POP_HISTORY:\n            row.update(POP_HISTORY[iso]);row['sources']+=row['population_history_sources']\n        rows.append(row)")
    at="        for index,key,cls in [(3,'flag','flag')"
    insert='''        if r.get('population'):
            vals[7]+='<h2>7 · Estimated population</h2><p>'+html.escape(r['population'])+'</p><p class="note">1 July 2026 · UN medium projection (WPP 2024), not a census count. UN country/area coverage applies.</p>'
            vals[7]+='<h2>8 · Founding / independence</h2><p>'+html.escape(r['founding'])+'</p>'
'''
    s=s.replace(at,insert+at)
    s=s.replace('6. currency used (currency name and ISO code, with selected usage notes).','6. currency used (currency name and ISO code, with selected usage notes);\n   7. estimated population; 8. founding / independence milestone(s).')
    s=s.replace('SCOPE AND INTERPRETATION\n','SCOPE AND INTERPRETATION\nPopulation: UN WPP 2024 medium projections for 1 July 2026, including the UN correction\nfile for Togo. These are rounded projections, not current census counts. Coverage follows\nUN country/area definitions, not combined overseas realms. Checked 9 December 2026.\nHistory: government/UN sources and a historical CIA World Factbook archive hosted by MIT.\nDates distinguish independence, unification, restoration, constitutional milestones and\ntraditional origins. There is no single exact founding year for every country.\nCountry-specific source links appear in each profile. The population/history source audit\nis included as Population and history sources.json.\n\n')
    p.write_text(s,encoding='utf-8')
p=R/'study-guide-template.html';s=p.read_text(encoding='utf-8')
if '7 · Estimated population' not in s:
    s=s.replace('<section class="neighbors"><h3>Land neighbors</h3>','<section><h3>7 · Estimated population</h3><p>${esc(r.population)}</p><p class="note">1 July 2026 · UN medium projection (WPP 2024), not a census count. UN country/area coverage applies.</p></section><section><h3>8 · Founding / independence</h3><p>${esc(r.founding)}</p></section><section class="neighbors"><h3>Land neighbors</h3>')
    p.write_text(s,encoding='utf-8')
import build_geography as b
rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'))
for r in rows:
    r.update(out[r['iso']]);r['sources']=[x for x in r['sources'] if not x[0].startswith(('Population:','History:'))]+r['population_history_sources']
(b.OUT/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
(b.OUT/'Population and history sources.json').write_text(json.dumps({'checked':'2026-12-09','population_attribution':'United Nations, Department of Economic and Social Affairs, Population Division (2024). World Population Prospects 2024, Online Edition. CC BY 3.0 IGO.','population_download':'https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_Demographic_Indicators_Medium.csv.gz','correction_download':'https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/WPP2024_CSV_files_update.zip','countries':out},ensure_ascii=False,indent=2),encoding='utf-8')
b.export_anki(rows);b.export_html(rows);b.write_readme(rows)
shutil.copy2(b.OUT/'Polymath Geography.apkg',b.OUT/'Polymath Geography - population and history.apkg')
print('Built population/history profiles for all 195 countries.')
