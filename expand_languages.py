from pathlib import Path
import json,re,zipfile,xml.etree.ElementTree as E,html,unicodedata,shutil
R=Path(__file__).resolve().parent; K=R/'Geography Study Kit'
z=zipfile.ZipFile(R/'udhr-source.zip'); ns={'u':'http://efele.net/udhr'}
index={x.get('f'):x.attrib for x in E.fromstring(z.read('udhr-main/data/udhr/index.xml'))}
mapping=dict(x.split('|') for x in (R/'language-map.txt').read_text(encoding='utf-8-sig').splitlines() if x and not x.startswith('#'))
mapping.pop('Ndebele') # Southern Ndebele would be the wrong variety for Zimbabwe.
script={x.split('|')[0]:x.split('|')[1:] for x in (R/'language-script-clues.txt').read_text(encoding='utf-8-sig').splitlines() if x and not x.startswith('#')}
special={x.split('|')[0]:x.split('|')[1:] for x in (R/'language-special-clues.txt').read_text(encoding='utf-8-sig').splitlines() if x}
missing=['Antiguan and Barbudan Creole','Bahamian Creole','Belizean Kriol','Bajan Creole','Dominican Creole French','Tigre','Fiji Hindi','Kosraean','Fang','Mandinka','Bubi','Grenadian Creole','Guyanese Creole','Gilbertese','Liberian English','Alemannic','Nauruan','New Zealand Sign Language','Hiri Motu','Juba Arabic','Sranan Tongo','Sara','Tuvaluan','Trinidadian and Tobagonian Creoles','Vincentian Creole','Ndebele']
registry={}
for label,key in mapping.items():
    if 'udhr-main/data/udhr/udhr_'+key+'.xml' not in z.namelist():
        missing.append(label);continue
    root=E.fromstring(z.read('udhr-main/data/udhr/udhr_'+key+'.xml'))
    title=root.find('u:title',ns)
    text=' '.join(''.join(title.itertext()).split()) if title is not None else ''
    if not text:
        missing.append(label);continue
    sc=root.get('iso15924');assert sc in script,(label,sc)
    clue,confusion=script[sc];endonym=''
    if label in special:endonym,clue2=special[label];clue=clue2+' '+clue
    source='https://github.com/unicode-org/udhr/blob/main/data/udhr/udhr_'+key+'.xml'
    chars=[]
    for c in text:
        if c.isalpha() and ord(c)>127 and c not in chars:chars.append(c)
    sample_chars=' '.join(chars[:12])
    caveat=''
    if label=='Swiss German':caveat='Written STANDARD GERMAN example, not a Swiss German dialect sample. Swiss German has varied dialect spellings.'
    if label=='Tamazight':caveat='Kabyle Latin-script example; Amazigh languages also use Tifinagh and other writing traditions.'
    if label=='Amazigh':caveat='Standard Moroccan Amazigh in Tifinagh; not a sample of every Amazigh language.'
    if label in ['Quechua','Aymara','Oromo','Akan','Dinka','Oshiwambo','Sámi','Comorian','Chinese varieties','Norwegian','Kurdish']:caveat='Representative variety: '+root.get('n')+'. This does not cover every variety or writing system in the group.'
    if label=='Kurdish':caveat+=' This is Northern Kurdish (Kurmanji) in Latin; Sorani uses an Arabic-derived alphabet.'
    if label=='Azerbaijani':caveat='North Azerbaijani Latin example; Iranian Azerbaijani commonly uses Arabic-derived writing.'
    registry[label]={'label':label,'native_name':endonym,'script':sc,'clue':clue,'confusion':confusion,'example':text,'meaning':'Document title: Universal Declaration of Human Rights (translation wording varies).','sample_characters':sample_chars,'direction':root.get('dir','ltr'),'lang':root.get('{http://www.w3.org/XML/1998/namespace}lang',''),'source':source,'source_variety':root.get('n'),'caveat':caveat,'confidence':'Script clues narrow the possibilities; shared letters and short text do not prove a language or country.','corpus_key':key}
# A sourced native language name is preferable to leaving the Maldives without a writing example.
registry['Dhivehi']={'label':'Dhivehi','native_name':'ދިވެހި','script':'Thaa','clue':script['Thaa'][0],'confusion':script['Thaa'][1],'example':'ދިވެހި','meaning':'Dhivehi — the language name.','sample_characters':'ދ ވ ހ','direction':'rtl','lang':'dv','source':'https://www.omniglot.com/writing/thaana.htm','source_variety':'Dhivehi','caveat':'This example is the language name, not a document title.','confidence':'Strong script clue; writing is not proof of nationality.'}
missing=[x for x in missing if x!='Dhivehi']
# Country coverage follows the languages explicitly named in the existing summary.
rows=json.loads((K/'countries.json').read_text(encoding='utf-8'));out={}
for row in rows:
    summary=row['language']; occupied=[];entries=[]
    # Match longest labels first, to avoid Hindi inside Fiji Hindi or English inside a named Creole.
    for label in sorted(list(registry)+missing,key=len,reverse=True):
        for match in re.finditer(r'(?<!\w)'+re.escape(label)+r'(?!\w)',summary,re.I):
            if any(match.start()<b and match.end()>a for a,b in occupied):continue
            occupied.append(match.span())
            if label in registry:entry=dict(registry[label])
            else:
                entry={'label':label,'native_name':'','script':'','clue':'No reliable unique visual shortcut is supplied for this language/variety. A familiar Latin or shared script is not enough to identify it.','confusion':'Do not substitute a neighboring language or a related Creole as if it were the same language.','example':'','meaning':'','sample_characters':'','direction':'ltr','lang':'','source':'','caveat':'A verified writing sample for this named variety has not been included.','confidence':'Insufficient evidence for a reliable visual identification.'}
                if label=='New Zealand Sign Language':entry.update(clue='NZSL is a visual signed language: handshape, movement, location and facial expression matter.',caveat='A printed English phrase is not an NZSL example. Use the university-run video dictionary.',source='https://www.nzsl.nz/',confusion='A still image or English caption does not represent a complete signed utterance.')
            entries.append((match.start(),entry))
    entries=[e for _,e in sorted(entries,key=lambda x:x[0])]
    assert entries,row['iso']
    # Dialect names in the summary are kept; the Arabic exemplar is explicitly formal Standard Arabic.
    if row['iso'] in ['EGY','DZA','MAR','SDN','TUN','MRT','TCD']:
        for e in entries:
            if e['label']=='Arabic':e['caveat']='Formal Standard Arabic example, not a sample of the local spoken Arabic variety named above.'
    if row['iso']=='KNA':entries.append({'label':'Local English-based Creole','native_name':'','script':'','clue':'Plain Latin writing is shared with English and many Creoles; no unique letter identifies this variety.','confusion':'A short English-looking phrase is not sufficient evidence.','example':'','meaning':'','sample_characters':'','direction':'ltr','lang':'','source':'','caveat':'No verified local Creole example included.','confidence':'Weak visual evidence.'})
    out[row['iso']]={'language_guides':entries}
# Shared renderer for Anki; HTML guide uses the same sanitized string, preventing divergent examples.
def render(entries):
    esc=html.escape; result='<div class="language-recognition"><p class="language-intro">Visual recognition · clues identify writing, not nationality. Samples below are formal document titles, not greetings.</p>'
    for e in entries:
        result+='<div class="language-guide"><h4>'+esc(e['label'])+'</h4>'
        if e['native_name']:result+='<p class="native-name" dir="auto">'+esc(e['native_name'])+'</p>'
        result+='<p><b>LOOK FOR:</b> '+esc(e['clue'])+'</p>'
        if e['sample_characters']:result+='<p><b>Characters in this sample:</b> <bdi class="script-swatch" dir="'+e['direction']+'">'+esc(e['sample_characters'])+'</bdi></p>'
        if e['example']:
            # Highlight non-ASCII letters while retaining correct combining marks and bidi flow.
            sample='<mark>'+esc(e['example'])+'</mark>'
            result+='<p class="language-example" lang="'+esc(e['lang'],quote=True)+'" dir="'+e['direction']+'">'+sample+'</p><p class="language-meaning">'+esc(e['meaning'])+'</p>'
        result+='<p><b>LOOKALIKE WARNING:</b> '+esc(e['confusion'])+'</p>'
        if e['caveat']:result+='<p class="language-caveat">'+esc(e['caveat'])+'</p>'
        result+='<p class="language-confidence">'+esc(e['confidence'])+'</p>'
        if e['source']:result+='<p class="language-source"><a href="'+esc(e['source'],quote=True)+'">Writing sample / reference</a></p>'
        result+='</div>'
    return result+'<p class="language-source">Script reference: <a href="https://www.unicode.org/versions/Unicode17.0.0/UnicodeStandard-17.0.pdf">Unicode Standard</a>. Visual descriptions are editorial learning aids, not an automatic language classifier.</p></div>'
for v in out.values():v['language_guide_html']=render(v['language_guides'])
(R/'language-recognition-content.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
css='''.language-recognition{margin-top:18px}.language-guide{border-top:1px solid #9aafb4;padding:15px 0;overflow-wrap:anywhere}.language-guide h4{margin:0 0 8px;font-size:19px}.language-guide p{margin:10px 0!important}.language-example,.native-name,.script-swatch{font-size:23px;line-height:1.9;white-space:normal;letter-spacing:normal}.language-example{unicode-bidi:isolate}.language-example mark{background:#fff1ab;color:#162e36;border-radius:2px}.language-meaning,.language-caveat,.language-confidence,.language-source,.language-intro{font-size:14px;line-height:1.6}.language-caveat{border-left:3px solid #bc974d;padding-left:10px}.details .language-section{grid-column:1/-1}.nightMode .language-guide{border-color:#526e74}'''
p=R/'build_geography.py';s=p.read_text(encoding='utf-8')
if 'LANG_GUIDES=' not in s:
 s=s.replace('LAND_AREA=',"LANG_GUIDES=json.loads((ROOT/'language-recognition-content.json').read_text(encoding='utf-8')) if (ROOT/'language-recognition-content.json').exists() else {}\nLAND_AREA=",1)
 s=s.replace('        rows.append(row)',"        if iso in LANG_GUIDES:row.update(LANG_GUIDES[iso])\n        rows.append(row)")
 s=s.replace("        if r.get('currency'):","        vals[6]+=r.get('language_guide_html','')\n        if r.get('currency'):",1)
 # Append to the existing model CSS without changing model/schema/IDs.
 s=s.replace("def export_anki(rows):",'CSS+='+repr(css)+'\n\ndef export_anki(rows):',1)
 p.write_text(s,encoding='utf-8')
p=R/'study-guide-template.html';s=p.read_text(encoding='utf-8')
s=s.replace('<section><h3>4 · Main language(s)</h3><p>${esc(r.language)}</p></section>','<section class="language-section"><h3>4 · Main language(s)</h3><p>${esc(r.language)}</p>${r.language_guide_html||""}</section>')
if '.language-recognition{' not in s:s=s.replace('</head>','<style>'+css+'</style></head>')
p.write_text(s,encoding='utf-8')
import build_geography as b
for r in rows:r.update(out[r['iso']])
(K/'countries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
b.export_anki(rows);b.export_html(rows);b.write_readme(rows)
shutil.copy2(K/'Polymath Geography.apkg',K/'Polymath Geography - language recognition.apkg')
audit={'profiles':len(out),'distinct_sample_entries':len(registry),'source':'Archived Unicode UDHR collection; Unicode stopped hosting the project in January 2024. Unicode is not a translation agency. Each excerpt links to its precise archived XML.','samples':'Document titles with an English equivalent; not everyday phrases.','unavailable_varieties':sorted({e['label'] for v in out.values() for e in v['language_guides'] if not e['example']}),'notes':'Sample characters are mechanically extracted from the exact source text. Explanatory visual clues are editorial. Named representative varieties and alternate-script limits are labeled. No Identify section added.'}
(K/'Language recognition sources.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(audit,ensure_ascii=False,indent=2))
