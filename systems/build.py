"""Build source-backed lessons and separate contextual exercises for the tree."""
from pathlib import Path
import json
from collections import Counter

ROOT = Path(__file__).parent


def rows(file):
    return (ROOT / file).read_text(encoding='utf-8-sig').splitlines()


def extend(catalog, graph, countries):
    refs = json.loads((ROOT/'references.json').read_text(encoding='utf-8-sig'))
    cases, lessons, exercises, relations = {}, {}, {}, []
    original = set(catalog) | set(graph['nodes'])

    def sources(keys):
        tags = list(dict.fromkeys(keys.split()))
        for key in tags:
            assert refs[key][1].startswith('https://'), key
        return tags

    for line in rows('cases.txt'):
        slug, title, level, keys, links, text, limit = line.split('|')
        uid = 'link:case-' + slug
        assert uid not in cases
        assert level in ('Established','Supported','Hypothesis','Contested','Analogy')
        cases[uid] = dict(name=title, evidence=level, sources=sources(keys), text=text,
                          limit=limit, related=links.split(), requires=[])
    extra = {'Microeconomics':'eco1 global', 'Financial systems':'crisis', 'Behavioral economics':'beh2', 'Public health economics':'insurance2', 'Macroeconomics':'bank2 econ3',
             'Trade and globalization':'econ4 trade2', 'Development economics':'econ5'}
    pitfalls = dict(line.split('|') for line in rows('pitfalls.txt'))
    for line in rows('lessons.txt'):
        if line.startswith('#'):
            branch, keys = line[1:].split('|')
            continue
        slug,title,definition,scenario,question,model,case,*more = line.split('|')
        uid = 'systems:'+slug
        cid = 'link:case-'+case
        mid = 'mind:'+model
        assert mid in catalog and cid in cases and uid not in catalog, line
        lessons[uid] = dict(name=title, branch=branch, definition=definition, example=scenario,
                            application=question, recall=f'How would you explain {title.lower()} without using the example?',
                            model=mid, case=cid, misconception=pitfalls[slug], sources=sources(' '.join([keys,extra.get(branch,''),*more])))
        catalog[uid] = [title,branch,'',definition,scenario]
        relations.extend([[uid,mid,'Reasoning tool'],[uid,cid,'Case for discussion']])
        if not cases[cid]['requires']:
            cases[cid].update(study=uid, requires=[uid])
    # Each case opens from one explicit foundation. Other links are for exploration.
    for slug,primary in dict(bengal='entitlement',inheritance='nutrition',smog='spillover',
            ireland='supply',tobacco='earmark',flint='accountability',suez='inventory',
            circulation='constraint',ageing='demography',garments='agent',aral='commons',
            inflation='inflation',water='redundancy',balance='balancing',mercury='social',
            nepal='remit',panic='run').items():
        cases['link:case-'+slug].update(study='systems:'+primary,requires=['systems:'+primary])
    for uid,card in cases.items():
        assert card['study'] in lessons
        assert len({k.split(':')[0] for k in card['related']} & {'geo','body','mind'})>=2
        for other in card['related']:
            assert other in original,other
            label = {'geo':'Place in context','mind':'Reasoning tool','body':'Anatomy to explore',
                     'link':'Related reading'}[other.split(':')[0]]
            relations.append([uid,other,label])
    legacy_sources = {
        'canal':'canal','flow':'canal flow','delta':'delta','balance':'delta kidney',
        'evaporation':'heat2','cooling':'heat2 heat','water-conservation':'adh kidney',
        'himalayas':'mountain','altitude':'high gas','pressure':'gas','fraction':'gas',
        'oxygen':'gas high','alveoli':'gas','epo':'epophys legacy2','red-cells':'epophys legacy2 gas',
        'homeostasis':'legacy2','gradient':'gas','route':'tokyo','representation':'tokyo eye'}
    for key,ref in legacy_sources.items():
        node=graph['nodes']['link:'+key]
        node['sources']=sources(ref)
        node['evidence']='Analogy' if key in ('flow','balance') else 'Established'
    graph['nodes'].update(cases)
    relations.extend([
        ['link:case-bengal','link:case-inheritance','Historical context for a hypothesis'],
        ['link:case-bengal','link:case-ireland','Compare access to food'],
        ['link:case-suez','link:case-circulation','Analogy for flow'],
        ['link:case-water','link:case-balance','Compare water regulation'],
        ['link:case-smog','link:case-aral','Compare airborne exposure'],
        ['link:case-mercury','link:case-flint','Compare contamination routes'],
        ['link:case-ageing','link:case-tobacco','Compare health financing'],
        ['link:case-inflation','link:case-nepal','Compare household buying power'],
        ['link:case-panic','link:case-suez','Compare buffers under stress'],
        ['link:case-garments','link:case-flint','Compare oversight'],
        ['systems:entitlement','systems:nutrition','Food access and nutrition'],
        ['systems:purchasing','systems:entitlement','Wages affect access'],
        ['systems:exchange','systems:remit','Converts money sent home'],
        ['systems:tradeoff','systems:comparative','Relative opportunity cost'],
        ['systems:spillover','systems:polluter','Policy response'],
        ['systems:run','systems:reinforcement','Reinforcing withdrawals'],
        ['systems:liquidity','systems:solvency','Compare cash and equity'],
        ['systems:prepay','systems:pool','Finances pooled care'],
        ['systems:accountability','systems:monitor','Supports enforcement'],
        ['systems:capital','systems:participation','Compare skills and labour supply'],
        ['systems:real','systems:realrate','Adjust for prices'],
        ['systems:default','systems:prepay','Enrolment design'],
        ['systems:goal','systems:agent','Incentives in delegated work'],
    ])

    def exercise(uid,slug,prompt,keys):
        assert uid in original and 'systems:'+slug in lessons and uid not in exercises,uid
        exercises[uid] = dict(target='systems:'+slug,prompt=prompt,sources=sources(keys))

    scenarios = [
        ('exchange','A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?'),
        ('basket','A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?'),
        ('inflation','A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?'),
        ('purchasing','Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?'),
        ('remit','Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?'),
        ('realrate','Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?')
    ]
    for country in countries:
        key = 'money'+country['iso']
        refs[key] = country['currency_sources'][0]
        slug,question=scenarios[int(country['iso'],36)%len(scenarios)]
        exercise('geo:'+country['iso'],slug,
                 f"{country['name']} · {country['currency']} Practice scenario — {question}",
                 key+' '+' '.join(lessons['systems:'+slug]['sources']))
    for line in rows('applications.txt'):
        if line.startswith('#'):
            group=line[1:].lower()
            continue
        key,slug,prompt = line.split(' ',2)
        if group=='body':
            source,prompt = prompt.split(' ',1)
            for uid,row in catalog.items():
                if not uid.startswith('body:') or row[1]!=key: continue
                target,question,ref=slug,prompt,source
                if uid in ('body:eyes','body:optic-nerves'):
                    target,question,ref='coverage','How could lost work hours affect access to an eye examination?','vision'
                if key=='Reproductive' and 'uterus' in uid:
                    ref='preg'
                if uid=='body:pancreas':
                    target,question,ref='coverage','How would you measure continuity of diabetes care?','sugar'
                exercise(uid,target,row[0]+' · '+row[3]+' '+question,'body care '+ref)
        else:
            uid=group+':'+key
            target=lessons['systems:'+slug]
            refs_for_task=target['sources'][:]
            if key in ('spaced-repetition','retrieval-practice','interleaving'):
                refs_for_task.append('edu')
            if group=='link':
                refs_for_task+=graph['nodes'][uid]['sources']
            exercise(uid,slug,prompt,' '.join(refs_for_task))
    for uid,item in lessons.items():
        mid=item['model']
        if mid not in exercises:
            exercise(mid,uid.split(':')[1],item['application'],' '.join(item['sources']))
    assert exercises.keys()==original, original-exercises.keys()
    assert len(lessons)==100 and set(Counter(x['branch'] for x in lessons.values()).values())=={10}
    for start,end,label in relations:
        assert start in catalog or start in graph['nodes'], start
        assert end in catalog or end in graph['nodes'], end
        assert label and start!=end
    graph.update(lessons=lessons,references=refs,exercises=exercises,relations=relations)
    return lessons
