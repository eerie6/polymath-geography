"""Study-region membership: common geographic transcontinental grouping."""
TRANS_CONTINENTAL = {
    'RUS': ['Europe', 'Asia'], 'TUR': ['Europe', 'Asia'],
    'KAZ': ['Europe', 'Asia'], 'GEO': ['Europe', 'Asia'],
    'AZE': ['Europe', 'Asia'], 'EGY': ['Africa', 'Asia'],
    'IDN': ['Asia', 'Oceania'],
}
CONVENTION = ('Transcontinental countries appear in both geographic regions; World counts each once. '
              'Georgia and Azerbaijan use the Greater Caucasus boundary convention; Indonesia includes western New Guinea in Oceania. '
              'Overseas dependencies alone do not add a country to another study region. Continent totals therefore overlap.')
def annotate(rows):
    for row in rows:
        row['continents'] = TRANS_CONTINENTAL.get(row['iso'], [row['continent']])
        if len(row['continents']) > 1:
            row['note'] = row['note'].replace('filed under Europe for study.', 'shown in both Europe and Asia.').replace('filed under Asia.', 'shown in both relevant continent tabs.')
    return rows
