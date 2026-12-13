"""Build the hosted project pages from the repository's public documentation."""
from html import escape
from pathlib import Path
import re
import json

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'docs/project'
REPO = 'https://github.com/eerie6/polymath-geography'
PAGES = {
    'about': 'About', 'methodology': 'Methodology', 'validation': 'Validation report',
    'sources': 'Sources & licences', 'privacy': 'Privacy', 'cite': 'Cite Polymath',
}


def read(path):
    return (ROOT / path).read_text(encoding='utf-8-sig')


def country_credits():
    countries = json.loads(read('Geography Study Kit/countries.json'))
    sections = []
    for row in sorted(countries, key=lambda item: item['name']):
        refs = list(row['sources'])
        refs.extend(('Language sample · ' + g['label'], g['source'])
                    for g in row['language_guides'] if g.get('source'))
        links = []
        for label, url in refs:
            if not url.startswith('https://'):
                raise ValueError(url)
            links.append(f'<li><a href="{escape(url)}">{escape(label)}</a></li>')
        sections.append(f'<details><summary>{escape(row["name"])}</summary><ul>{"".join(links)}</ul></details>')
    return f'<details><summary>Browse references by country ({len(sections)})</summary>{"".join(sections)}</details>'


def nav(current=None):
    prefix = '' if current else 'project/'
    links = []
    for slug, label in PAGES.items():
        active = ' aria-current="page"' if current == slug else ''
        links.append(f'<a href="{prefix}{slug}.html"{active}>{escape(label)}</a>')
    links.append(f'<a href="{REPO}">GitHub</a>')
    return '<nav aria-label="Project information" class="project-links">' + ' '.join(links) + '</nav>'


TOPICS = {
    'geography': 'Geography', 'anatomy': 'Anatomy',
    'astronomy': 'Astronomy', 'history': 'History',
    'philosophy-and-reasoning': 'Philosophy and Reasoning',
}
UPCOMING = list(TOPICS)[2:]
MISSION = 'Polymath is a free, interactive educational platform designed to cultivate well-rounded individuals through interdisciplinary learning, active recall, scientific literacy and critical reasoning.'
MOTTO = 'Learn broadly. Think critically. Connect everything.'
PILLARS = {
    'geography': 'Understand the world.',
    'anatomy': 'Understand yourself.',
    'astronomy': 'Understand the universe.',
    'history': 'Understand civilization.',
    'philosophy-and-reasoning': 'Understand how to think.',
}


def pillars():
    items = []
    for slug, label in TOPICS.items():
        path = 'index' if slug == 'geography' else slug
        status = ' <small>(Work in progress)</small>' if slug in UPCOMING else ''
        items.append(f'<li><a href="../{path}.html">{label}</a> — {PILLARS[slug]}{status}</li>')
    return '<ul>'+''.join(items)+'</ul>'


def upcoming_links():
    return ' '.join(f'<a href="../{slug}.html">{TOPICS[slug]}</a>' for slug in UPCOMING)


def upcoming_options(current=None):
    return ''.join(f'<option value="{slug}"{" selected" if current == slug else ""}>Polymath {TOPICS[slug]}{" " if current == slug else " · Work in progress"}</option>' for slug in UPCOMING)


def build_topics():
    icons = {'astronomy': '✧', 'history': '⌛︎', 'philosophy-and-reasoning': '∴'}
    for slug in UPCOMING:
        title = 'Polymath ' + TOPICS[slug]
        page = f"""<!doctype html>
<html lang="en" data-theme="dark"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Work in progress</title>
<link rel="stylesheet" href="project/style.css"><script src="project/theme.js"></script>
<style>
main{{text-align:center;padding:clamp(18px,6vw,72px) 0}}
select{{font:inherit;max-width:100%;color:inherit;background:var(--panel);border:1px solid var(--rule);padding:10px;border-radius:7px}}
label{{display:flex;flex-direction:column;max-width:100%;gap:6px;font-size:15px;min-width:0}}
.symbol{{font:72px Georgia,serif;color:var(--accent)}}
.status{{color:var(--accent);letter-spacing:.12em;font-size:14px;text-transform:uppercase;margin:12px 0}}
footer nav{{margin:0}}
</style></head>
<body><header><div class="wrap"><div class="brand">{title} by eerie6</div>
<small>made by Rubaiyat Chowdhury</small></div></header>
<div class="wrap top"><button type="button" id="theme">Light mode</button>
<label>Polymath topic<select id="polymath-topic">
<option value="geography">Polymath Geography</option><option value="anatomy">Polymath Anatomy</option>
{upcoming_options(slug)}</select></label></div>
<main><div class="symbol" aria-hidden="true">{icons[slug]}</div>
<p class="status">Work in progress</p><h1>{title}</h1>
<p><strong>{PILLARS[slug]}</strong></p>
<p>{MISSION}</p><p><em>{MOTTO}</em></p>
<p>You can study Geography and Anatomy now.</p>
<a class="download" href="index.html">Open Geography</a> <a class="download" href="anatomy.html">Open Anatomy</a></main>
<footer><div class="wrap">{nav()}</div></footer>
<script>
document.getElementById('polymath-topic').onchange=function(){{
 const next=this.value;
 this.value='{slug}';
 location.href=next==='geography'?'index.html':next+'.html';
}};
</script></body></html>
"""
        (OUT.parent/(slug+'.html')).write_text(page,encoding='utf8',newline='\n')


def add_links(page):
    marker = 'id="polymath-topic"'
    end = page.index('</select>',page.index(marker))
    page = page[:end]+upcoming_options()+page[end:]
    handler = "document.getElementById('polymath-topic').onchange=function(){"
    assert handler in page
    page = page.replace(handler,handler+"""
 if(this.selectedIndex>=2){
  const next=this.value;
  this.value=this.querySelector('option[selected]').value;
  location.href=next+'.html';
  return;
 }
""",1)
    style = """<style>
header .mission{font:15px/1.55 Literata,Georgia,serif;margin-top:16px;max-width:92ch}
header .mission strong{display:block;margin-bottom:4px}
header .project-links{display:flex;align-items:center;flex-wrap:wrap;gap:4px 18px;
font:14px/1.5 Literata,Georgia,serif;margin-top:13px;padding-top:10px;border-top:1px solid #7778}
header .project-links a{color:inherit;text-decoration:underline;text-underline-offset:4px;padding:5px 0}
header .project-links a:focus-visible{outline:2px solid currentColor;outline-offset:3px}
</style>"""
    intro = f'<div class="mission"><strong>{MOTTO}</strong>{MISSION}</div>'
    return page.replace('</head>', style+'</head>', 1).replace('</header>',intro+nav()+'</header>',1)


def inline(text):
    def link(match):
        label, url = match.groups()
        if not url.startswith('https://'):
            assert (ROOT / url).is_file(), url
            url = 'CITATION.cff' if url == 'CITATION.cff' else REPO+'/blob/main/'+url
        return f'<a href="{url}">{label}</a>'
    text = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', link, escape(text))
    return re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', text)


def article(text):
    """Restricted Markdown subset used by the methods and validation files."""
    result = []
    for block in text.strip().split('\n\n'):
        if block.startswith('## '):
            result.append('<h2>'+inline(block[3:])+'</h2>')
        elif block.startswith('# '):
            continue
        elif block == '*Work in progress*':
            result.append('<p class="topic-status"><em>Work in progress</em></p>')
        elif block.startswith('**') and block.endswith('**'):
            result.append('<p class="feedback">'+inline(block)+'</p>')
        elif block.startswith('|'):
            rows = block.splitlines()
            result.append('<table>')
            for i, line in enumerate(rows):
                if i == 1:
                    continue
                tag = 'th scope="col"' if i == 0 else 'td'
                cells = [f'<{tag}>{inline(c.strip())}</{tag[:2]}>' for c in line.strip('|').split('|')]
                result.append('<tr>'+''.join(cells)+'</tr>')
            result.append('</table>')
        elif block.startswith('```'):
            result.append('<pre><code>'+escape('\n'.join(block.splitlines()[1:-1]))+'</code></pre>')
        else:
            result.append('<p>'+inline(block)+'</p>')
    return '\n'.join(result)


def build():
    OUT.mkdir(exist_ok=True)
    build_topics()
    template = read('study-guide-template.html')
    fonts = re.findall(r'@font-face\{[^}]+\}', template)
    assert any('Literata' in f for f in fonts)
    (OUT/'literata.css').write_text('\n'.join(fonts),encoding='utf8',newline='\n')
    for filename in ['CITATION.cff','METHODOLOGY.md','VALIDATION.md']:
        (OUT/filename).write_bytes((ROOT/filename).read_bytes())
    methods = read('METHODOLOGY.md')
    privacy = read('docs/endorse/privacy.html').split('</h1>',1)[1].split('<p><a href="../index.html">',1)[0]
    pages = {
        'about': f"""<p>{MISSION}</p>
<h2>The five pillars</h2>
{pillars()}
<h2>Connecting the subjects</h2>
<p>How did sailors find their way before satellite navigation? Geography helps explain the routes, astronomy explains how stars guided navigation, and history shows how those techniques developed. Anatomy helps explain how the eyes adapt to darkness. Reasoning helps us judge how much confidence to place in a single observation.</p>
<p>The long-term goal is to connect these subjects through interdisciplinary quizzes and a combined Polymath Gauntlet.</p>
<h2>Two ways to explore</h2>
<p>In <a href="../index.html">Geography</a>, try recognizing a country from its outline, flag or writing sample. Open the profile to check the map, compare nearby countries and follow the sources.</p>
<p>In <a href="../anatomy.html">Anatomy</a>, rotate the model, switch between layers and isolate a structure. Free Explore lets you inspect the model without a quiz or a fixed selection.</p>"""
        + '<p>Read the <a href="validation.html">validation report</a> for the checks performed and their limits.</p>',
        'methodology': article(methods)+'<a class="download" href="METHODOLOGY.md" download>Download methodology (Markdown)</a>',
        'validation': article(read('VALIDATION.md'))+'<a class="download" href="VALIDATION.md" download>Download report (Markdown)</a>',
        'privacy': privacy,
        'sources': """<p>I built Polymath with the help of work shared by researchers, artists, translators and open-source contributors. I’m grateful to everyone who made these resources available. Each work retains its own terms.</p>
<h2>Maps and country data</h2>
<p>Map geometry uses <a href="https://www.naturalearthdata.com/">Natural Earth</a> public-domain data. Country metadata comes from <a href="https://github.com/mledoze/countries">mledoze/countries</a> under the <a href="../ODbL-LICENSE.txt">Open Database Licence</a>. Country borders are generalized for study.</p>
<p>I used <a href="https://www.geoboundaries.org/api/current/gbOpen/VAT/ADM0/">geoBoundaries and Wikimedia Commons</a> for the Vatican City outline, and the International Hydrographic Organization’s <a href="https://iho.int/uploads/user/pubs/standards/s-23/S-23_Ed3_1953_EN.pdf">Limits of Oceans and Seas</a> for selected seas. I filtered <a href="https://download.geonames.org/export/dump/">GeoNames</a> city data to the mapped boundaries and ranked cities by reported population (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</p>
<p><strong>Flags.</strong> I used <a href="https://github.com/hampusborgos/country-flags">Hampus Borgos’s country-flags collection</a>, which draws heavily on Wikimedia Commons contributors. Lexicon created the <a href="https://commons.wikimedia.org/wiki/File:Flag_of_the_Taliban.svg">vector used for Afghanistan</a>.</p>
<p><strong>Country profiles.</strong> I drew on the UN’s World Population Prospects and country records, Taiwan’s Department of Household Registration, the Kosovo Agency of Statistics, World Bank and FAO land data, the SIX ISO 4217 currency register, national authorities and central banks. Other references include historical editions of the CIA World Factbook, including MIT’s archive, NOAA, UNESCO’s World Heritage Centre, Encyclopaedia Britannica and Wikipedia contributors.</p>
<p><strong>Languages.</strong> I used titles from translations of the Universal Declaration of Human Rights collected by the <a href="https://github.com/unicode-org/udhr">Unicode Consortium and its contributors</a>. I thank the translators of each edition. For writing systems I consulted the <a href="https://www.unicode.org/versions/Unicode17.0.0/UnicodeStandard-17.0.pdf">Unicode Standard 17.0</a>. Additional references include Simon Ager’s <a href="https://www.omniglot.com/writing/thaana.htm">Omniglot</a> and the <a href="https://www.nzsl.nz/">New Zealand Sign Language Dictionary</a>.</p>
<p>See the <a href="../START%20HERE.txt">Geography guide notes</a> and the <a href="https://github.com/eerie6/polymath-geography/blob/main/Geography%20Study%20Kit/countries.json">adapted country database</a> (ODbL 1.0).</p>
""" + country_credits() + """
<h2>Anatomical models</h2>
<p>The core model uses <a href="https://github.com/authorOd/3d-anatomy-atlas">Svitylo</a> and <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy">Z-Anatomy</a>, based on BodyParts3D, © The Database Center for Life Science. Adapted Z-Anatomy data uses <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
<p>The adult female teaching model uses <a href="https://github.com/MervinR07/open-anatomy-3d">open-anatomy-3d</a>, with BodyParts3D and <a href="https://humanatlas.io/3d-reference-library">Human Reference Atlas</a> data under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> and a MakeHuman surface under CC0. I grouped, simplified and recolored meshes and adjusted selected contours. See the <a href="methodology.html">methodology</a> for details.</p>
<p><strong>Reference organs.</strong> I used work from the HuBMAP Human Reference Atlas and the National Library of Medicine’s Visible Human Project. Kristen Browne and Heidi Schlehlein created the reference organs listed in the <a href="https://github.com/eerie6/polymath-geography/blob/main/anatomy/hra.txt">organ credits and DOIs</a>. Svitylo also credits them for the kidneys and ureters.</p>
<p><strong>Additional Svitylo credits.</strong> The atlas credits Anderson M. Winkler’s <a href="https://brainder.org/research/brain-for-blender/">Brain for Blender</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>), Destrieux and colleagues and FreeSurfer. It credits D. M. Sieber, S. A. W. Andersen, M. S. Sørensen and P. T. Mikkelsen for <a href="https://doi.org/10.5281/zenodo.4362584">OpenEar Delta</a> (CC BY 4.0). Cranial nerves may incorporate the University of Dundee CAHID’s <em>Cranial Nerves and Foramina</em> (CC BY 4.0).</p>
<p><strong>Terminology and reading.</strong> I used Z-Anatomy’s structure names, <a href="https://fipat.library.dal.ca/">FIPAT’s Terminologia Anatomica</a> and <a href="https://openstax.org/details/books/anatomy-and-physiology-2e">OpenStax Anatomy and Physiology 2e</a> as references. I did not reproduce OpenStax illustrations.</p>
<p>See <a href="../anatomy.html">Anatomy</a>, the <a href="https://github.com/eerie6/polymath-geography/blob/main/anatomy/ATTRIBUTION.md">original model credits and modifications</a>, <a href="https://github.com/eerie6/polymath-geography/blob/main/anatomy/sources.json">versioned files</a> and <a href="https://github.com/eerie6/polymath-geography/blob/main/anatomy/LICENSES.md">licence inventory</a>. Some upstream licence reviews remain pending.</p>
<h2>Topics in development</h2>
<p class="topic-status"><em>Work in progress</em></p>
<nav aria-label="Topics in development">""" + upcoming_links() + """</nav>
<h2>Artwork, typography and software</h2>
<p>I used <a href="https://www.pixellab.ai/">PixelLab</a> for pixel art and animations. The typeface is <a href="https://github.com/googlefonts/literata">Literata</a>, © 2017 The Literata Project Authors, under the <a href="https://openfontlicense.org/">SIL Open Font License 1.1</a>.</p>
<p>I thank the contributors to Python, Node.js, NumPy, Pillow, Matplotlib, Shapely, meshoptimizer, pyfqmr, genanki and Playwright for the tools I used to build and test Polymath. I host the project on GitHub Pages.</p>
<p>OpenAI Codex assisted with programming, debugging, source discovery, data preparation, testing and documentation under my direction. See <a href="methodology.html">Contributions</a> for my role.</p>""",
        'cite': f"""<p>Use this citation for the software. Add the release or Git commit you used if you know it.</p>
<blockquote>Chowdhury, R. (n.d.). Polymath Geography and Anatomy [Computer software]. GitHub. {REPO}</blockquote>
<button type="button" id="copy">Copy citation</button> <span role="status" id="result"></span>
<h2>For reference managers</h2>
<p>The Citation File Format records the software title, author and repository. No DOI has been assigned.</p>
<a class="download" href="CITATION.cff" download>Download CITATION.cff</a>
<h2>Using data or diagrams</h2><p>Please also cite the <a href="sources.html">original datasets and models</a> you used and check their attribution requirements.</p>"""
    }
    for slug, title in PAGES.items():
        page = f"""<!doctype html>
<html lang="en" data-theme="dark"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer"><title>{escape(title)} · Polymath</title>
<link rel="stylesheet" href="style.css"><script src="theme.js"></script></head>
<body><header><div class="wrap"><div class="top"><span class="brand">Polymath by eerie6</span>
<button type="button" id="theme">Light mode</button></div>{nav(slug)}</div></header>
<main><h1>{escape(title)}</h1>{pages[slug]}</main>
<footer><div class="wrap"><nav aria-label="Available topics">Study now <a href="../index.html">Geography</a>
<a href="../anatomy.html">Anatomy</a></nav>
<nav aria-label="Upcoming topics"><em>Work in progress</em> {upcoming_links()}</nav></div></footer></body></html>
"""
        (OUT/(slug+'.html')).write_text(page,encoding='utf8',newline='\n')


if __name__ == '__main__':
    build()
