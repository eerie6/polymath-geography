# Systems and Economics study material

This directory is the editable source for the blue branch and its links to the white Connections tree. Keep topic IDs stable because progress backups use them.

## Editing the collection

- In `lessons.txt`, each section starts with `#branch|source keys`. Each lesson uses `id|title|definition|illustration|application question|reasoning ID|case ID` with optional extra source keys. Put its misconception in `pitfalls.txt` under the same ID.
- In `cases.txt`, use `id|title|evidence label|source keys|related IDs|reading|limits`. Separate keys and IDs with spaces. Set the opening lesson in `build.py`. Other links are suggestions for further study.
- In `references.json`, each key points to a credit and an HTTPS source. Cite the specific supporting material when adding claims. Check that the cited population, location, time period and outcome match.
- In `applications.txt`, anatomy groups, reasoning topics and earlier Connections readings point to practice questions. The compiler adds profile details, exceptions, currency scenarios and remaining lesson prompts.

## Evidence and scope

The December 2026 collection distinguishes documented findings (Established), interpretations backed by evidence (Supported), disputed interpretations (Contested), unproven proposals (Hypothesis) and comparisons used for teaching (Analogy). A label applies to the claim discussed in the reading. The evidence limits explain which inferences remain open.

Examples and exercises are teaching material. A practice link invites a student to apply an idea. It does not assert that an event occurred in that country or that one topic caused another. Some prompts are shared across related structures or currencies. Source links support the underlying material. They are not endorsements of the exercises.

## Rebuilding and checking

From the repository root run `python build_site.py` and `python -m unittest test_learning_graph`. Serve `docs` locally, set `SITE_URL` to that address with a trailing slash, and run `node check_systems.cjs` and `node check_knowledge_tree.cjs` with Playwright and Chrome available. The checks cover structure, discovery, progress and navigation. Scientific and historical claims still require editorial review.
