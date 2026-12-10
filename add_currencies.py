"""Create sourced currency summaries and update the existing study kit in place."""
from pathlib import Path
import json,re,unicodedata,xml.etree.ElementTree as ET,shutil
ROOT=Path(__file__).resolve().parent
SIX='https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html'
def norm(s):
    s=s.replace('(THE)','')
    return re.sub('[^A-Z]','',unicodedata.normalize('NFKD',s.upper()).encode('ascii','ignore').decode())
xml=ET.parse(ROOT/'currency-iso-source.xml').getroot()
entities={};valid=set()
for entry in xml.findall('.//CcyNtry'):
    code=entry.findtext('Ccy')
    entities.setdefault(norm(entry.findtext('CtryNm')),set())
    if code:entities[norm(entry.findtext('CtryNm'))].add(code);valid.add(code)
aliases={'BOL':'BOLIVIA (PLURINATIONAL STATE OF)','BRN':'BRUNEI DARUSSALAM','CIV':"CÔTE D'IVOIRE",'COD':'CONGO (THE DEMOCRATIC REPUBLIC OF THE)','CPV':'CABO VERDE','FSM':'MICRONESIA (FEDERATED STATES OF)','GBR':'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND (THE)','IRN':'IRAN (ISLAMIC REPUBLIC OF)','KOR':'KOREA (THE REPUBLIC OF)','LAO':'LAO PEOPLE’S DEMOCRATIC REPUBLIC (THE)','MDA':'MOLDOVA (THE REPUBLIC OF)','PRK':'KOREA (THE DEMOCRATIC PEOPLE’S REPUBLIC OF)','PSE':'PALESTINE, STATE OF','RUS':'RUSSIAN FEDERATION (THE)','SYR':'SYRIAN ARAB REPUBLIC','TZA':'TANZANIA, UNITED REPUBLIC OF','USA':'UNITED STATES OF AMERICA (THE)','VAT':'HOLY SEE (THE)','VEN':'VENEZUELA (BOLIVARIAN REPUBLIC OF)'}
overrides={
'SWZ':('Eswatini lilangeni (SZL); South African rand (ZAR) also used.',['SZL','ZAR'],'https://www.centralbank.org.sz/currency/'),
'FSM':('United States dollar (USD).',['USD'],'https://www.gov.uk/foreign-travel-advice/federated-states-of-micronesia/safety-and-security'),
'BGR':('Euro (EUR), adopted on 1 January 2026.',['EUR'],'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html'),
'ZWE':('Zimbabwe Gold / ZiG (ZWG); US dollars (USD) also circulate within a multicurrency system.',['ZWG','USD'],'https://www.rbz.co.zw/documents/Regulations_Acts/2025/Guidelines_to_Authorised_Dealers_and_their_Clients_on_Foreign_Exchange_Transactions_8_Aug_2025_FXD4.pdf'),
'PSE':('Israeli new shekel (ILS); Jordanian dinar (JOD) and US dollar (USD) also used. Palestine has no separate national currency.',['ILS','JOD','USD'],'https://dsbb.imf.org/sdds/dqaf-base/country/WBG/category/EXR00'),
'BHS':('Bahamian dollar (BSD); US dollars (USD) are also widely accepted.',['BSD','USD'],'https://www.bahamas.com/plan-your-trip/island-faq/travel-basics'),
'BRN':('Brunei dollar (BND); Singapore dollars (SGD) are interchangeable at par through the banking agreement.',['BND','SGD'],'https://www.mas.gov.sg/currency/brunei-singapore-currency-interchangeability-agreement'),
'SGP':('Singapore dollar (SGD); Brunei dollars (BND) are interchangeable at par through the banking agreement.',['SGD','BND'],'https://www.mas.gov.sg/currency/brunei-singapore-currency-interchangeability-agreement'),
'KHM':('Cambodian riel (KHR); US dollars (USD) are also widely used.',['KHR','USD'],'https://www.gov.uk/guidance/living-in-cambodia'),
'LBR':('Liberian dollar (LRD) and United States dollar (USD).',['LRD','USD'],'https://cbl.org.lr/general/currency'),
'LBN':('Lebanese pound (LBP); US dollars (USD) are also widely used for cash payments.',['LBP','USD'],'https://www.gov.uk/foreign-travel-advice/lebanon/safety-and-security'),
'KIR':('Australian dollar (AUD).',['AUD'],SIX),
'TUV':('Australian dollar (AUD).',['AUD'],SIX),
'CYP':('Euro (EUR) in the Republic of Cyprus; Turkish lira (TRY) is the main currency in the north.',['EUR','TRY'],'https://www.smartraveller.gov.au/destinations/europe/cyprus'),
'SOM':('Somali shilling (SOS); Somaliland uses the Somaliland shilling (no ISO 4217 code).',['SOS'],'https://travel.state.gov/en/international-travel/travel-advisories/somalia.html'),
'NLD':('Euro (EUR) in European Netherlands; US dollar (USD) in the Caribbean Netherlands. Other Kingdom countries: Aruban florin (AWG) in Aruba; Caribbean guilder (XCG) in Curaçao and Sint Maarten.',['EUR','USD','AWG','XCG'],SIX),
'FRA':('Euro (EUR). CFP franc (XPF) in French Polynesia, New Caledonia, and Wallis and Futuna.',['EUR','XPF'],'https://www.ieom.fr/Les-pieces-et-billets-en-circulation?lang=en'),
'CHN':('Chinese renminbi / yuan (CNY) in mainland China; Hong Kong dollar (HKD) in Hong Kong and pataca (MOP) in Macao.',['CNY','HKD','MOP'],SIX),
'GBR':('Pound sterling (GBP) in the UK. Overseas border insets: Gibraltar pound (GIP) in Gibraltar; euro (EUR) in the Sovereign Base Areas of Cyprus.',['GBP','GIP','EUR'],SIX),
'VEN':('Venezuelan bolívar (VES).',['VES'],SIX),
}
extra_sources={'NLD':[('Caribbean Netherlands currency','https://www.dnb.nl/en/caribbean-netherlands/cash-and-payment-systems/'),('Caribbean guilder','https://www.centralbank.cw/faq/currency')]}
namefix={'GEL':'Georgian lari','GMD':'Gambian dalasi','MKD':'Macedonian denar','SZL':'Eswatini lilangeni','CNY':'Chinese renminbi / yuan','GBP':'Pound sterling'}
countries=json.loads((ROOT/'countries-source.json').read_text(encoding='utf-8'))
out={}
for c in countries:
    if not(c['unMember'] or c['cca3'] in ['VAT','PSE']):continue
    iso=c['cca3'];entity=norm(aliases.get(iso,c['name']['common']))
    assert entity in entities,(iso,entity)
    listed=entities[entity]
    if iso in overrides:text,codes,source=overrides[iso]
    else:
        codes=list(c['currencies'])
        assert codes and set(codes)<=listed,(iso,codes,listed)
        text='; '.join(namefix.get(code,c['currencies'][code]['name'])+' ('+code+')' for code in codes)+'.'
        source=SIX
    assert set(codes)<=valid,(iso,codes)
    assert iso=='PSE' or set(codes)&listed,(iso,codes,listed)
    sources=[('Currency register (ISO 4217)',SIX)]
    if source!=SIX:sources.append(('Currency usage',source))
    sources+=extra_sources.get(iso,[])
    out[iso]={'currency':text,'currency_codes':codes,'currency_sources':sources,'currency_checked':'2026-12-08','currency_register_published':xml.attrib['Pblshd']}
assert len(out)==195
(ROOT/'currency-content.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
print('Prepared 195 currency entries; all codes checked against current ISO register.')

# Add currency after section 5 in the offline guide.
p=ROOT/'study-guide-template.html';s=p.read_text(encoding='utf-8')
if '6 · Currency used' not in s:
    s=s.replace('<section class="neighbors"><h3>Land neighbors</h3>','<section><h3>6 · Currency used</h3><p>${esc(r.currency)}</p></section><section class="neighbors"><h3>Land neighbors</h3>')
    s=s.replace('flags, shapes, neighbors, languages and memory anchors','flags, shapes, neighbors, languages, memory anchors and currencies')
    s=s.replace('Country-overview links are further reading.', 'Currencies show names and ISO codes, with selected major parallel or regional currencies. This is not a list of every locally accepted payment method. Currency entries checked 8 December 2026 against the ISO register and linked usage sources. Country-overview links are further reading.')
    p.write_text(s,encoding='utf-8')

import build_geography as b
rows=json.loads((b.OUT/'countries.json').read_text(encoding='utf-8'))
for r in rows:
    r.update(out[r['iso']])
    r['sources']=[pair for pair in r['sources'] if not pair[0].startswith(('Currency','Caribbean'))]+r['currency_sources']
(b.OUT/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
b.export_anki(rows);b.export_html(rows);b.write_readme(rows)
shutil.copy2(b.OUT/'Polymath Geography.apkg',b.OUT/'Polymath Geography - with currencies.apkg')
print('Updated deck and offline study guide.')
