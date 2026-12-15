# Polymath Geography and Anatomy

**Rubaiyat Chowdhury · Creator, designer and project lead**

Polymath is a free, interactive educational platform designed to cultivate well-rounded individuals through interdisciplinary learning, active recall, scientific literacy and critical reasoning.

**Learn broadly. Think critically. Connect everything.**

Geography, Anatomy and the Philosophy and Reasoning mental models library are available now. [Systems and Economics](docs/systems.html) has 100 lessons in the tree. The standalone module is in development.

The [knowledge tree](docs/connections/tree.html) connects all four subjects in one searchable network. Open a topic, read its profile in the relevant module or a Connections reading inside the tree, and mark it studied. Save & transfer offers optional device storage and a portable JSON file. Personal cloud backups use the student's own synced folder and require a manual export and import.

Build with `python3 build_site.py` and serve with `python3 -m http.server 3000 --directory docs`. The build refreshes `catalog.js` from the subject data and `paths.js` from the [pathway files](pathways/README.md). Run `python3 -m unittest test_learning_graph`. With Playwright installed, the server running and CHROMIUM_PATH set to Chromium, run `node check_knowledge_tree.cjs` and `node check_mental_models.cjs`. The standalone Geography and Anatomy downloads remain separate.

[Geography](https://eerie6.github.io/polymath-geography/) · [Anatomy](https://eerie6.github.io/polymath-geography/anatomy.html) · [Methods and contributions](METHODOLOGY.md) · [Validation report](VALIDATION.md) · [Citation](CITATION.cff)

## Anatomy

Explore 336 core profiles and a separate adult female reference with 97 structures and groups. The viewer supports rotating models, switching anatomical layers, isolating structures and practicing identification. The two catalogs overlap. Grouped anatomy and illustrative contour adjustments limit the precision of the models.

## Geography

An interactive geography study guide covering 197 countries: the 193 UN members, Palestine, Vatican City, Taiwan, and Kosovo. Includes regional and world maps, flags, capitals, language-writing recognition, country connections, physical geography, climate, currencies, population, history, and land area.

### Geography study tools

- World and continent filters; country search; alphabetical, land-area, and population sorting.
- Randomized multiple-choice and written quizzes, full-profile reveal, and optional world-map hints.
- Two language-recognition directions using sourced writing samples.
- Blank-map challenges with shared progress between regions, reveal confirmation, zoom, and country labels.
- Dark mode, mobile layouts, a self-contained offline HTML guide, and an Anki deck.

Challenge progress currently lasts for the open page session. Mobile testing uses browser emulation; physical Android file-opening behavior depends on the browser and file viewer.

## Files and publishing

`docs/index.html` is the GitHub Pages entry point. Configure Pages to publish from `main` and `/docs`.

Rebuild the hosted site after changing the guide or media:

```sh
python build_site.py
```

The hosted headers link to the project pages in `docs/project/`. Edit `METHODOLOGY.md`, `VALIDATION.md`, `CITATION.cff`, `docs/endorse/privacy.html` or the page text in `project_pages.py`, then rebuild. The project pages share the study guide’s Literata font and theme preference.

This build uses Python's standard library. The web version loads images separately to avoid a 55 MB initial HTML download. Download links provide the self-contained offline guide and current Anki package.

The main editable Geography UI is `study-guide-template.html`; `Geography Study Kit/countries.json` contains the enriched profiles. `challenge-data.json` stores generated challenge geometry and label placements. Supporting JavaScript files preserve the development modules; the template is the assembled runtime source.

The original map/content build scripts and source snapshots are retained. Full map regeneration requires matplotlib, Shapely, Pillow and genanki, and currently references Windows Segoe UI fonts. Browser checks were written for the original Windows workspace and include local runtime paths. Some older checks describe earlier interfaces; `check_map_hint.cjs`, `check_language_formats.cjs`, and `check_fitted_labels.cjs` are historical feature-specific checks. See [Validation](VALIDATION.md) for the current checks.

## Sources and conventions

Country profiles link to their sources. See `Geography Study Kit/START HERE.txt`, the source/audit JSON files, and the in-guide scope notes for dates and limitations. Population figures include projections and dated local figures, founding dates are contextual, and maps are generalized rather than current military-control maps. Learning connections and memory anchors are editorial summaries.

Natural Earth map data is public domain. Country metadata derives from mledoze/countries under ODbL-1.0; the included `ODbL-LICENSE.txt` applies to that source and relevant derived database rights. Flag assets, Unicode UDHR text samples, and other sources retain their respective attribution and terms. This repository does not claim a blanket license over third-party material.

Dependency caches, temporary Anki-import files, and superseded exported decks are excluded; the current offline guide, current deck, editable sources, source snapshots, and generated website are included.

## Overlapping continent views

Russia, Türkiye, Kazakhstan, Georgia, and Azerbaijan appear in Europe and Asia; Egypt in Africa and Asia; Indonesia in Asia and Oceania. World retains 197 unique countries, and blank-map answers are shared by country ID. Georgia/Azerbaijan use the Greater Caucasus boundary convention; Indonesia includes western New Guinea in Oceania. Overseas dependencies alone do not add memberships. Counts: Africa 54, Asia 51, Europe 49, North America 23, South America 12, Oceania 15.

Reference for Europe–Asia convention: https://thefactbook.org/fields/geographic-overview/2024 (archived CIA World Factbook).

## Optional verified endorsements

Geography and Anatomy share a hosted-only endorsement counter. Studying and offline downloads require no account. The service is disabled until configured. An endorsement verifies access to an address only. Academic domains do not imply institutional support.

See the [architecture, API, threat model, staging instructions and recovery plan](endorsements/README.md), [privacy policy](PRIVACY.md), [security policy](SECURITY.md) and [contribution guide](CONTRIBUTING.md).

## Systems and Economics content

See the [content guide](systems/README.md) for the lesson and evidence format. The published tree includes 100 Systems lessons, 17 new interdisciplinary cases and practice links for all 700 earlier nodes.
