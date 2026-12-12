# Polymath Anatomy

Open [the atlas](https://eerie6.github.io/polymath-geography/anatomy.html) or choose Polymath Anatomy in the Geography topic menu. The single anatomy.html file runs offline. Keep it beside Geography Study Guide.html to switch topics offline. The separate Anki export contains one anterior recognition card per profile.

This edition covers the conventional 206 adult bones individually, 70 muscle profiles (including both sides when paired), and 60 other profiles. Some group related structures. The main model represents an adult male. Intestinal and female reproductive surfaces are displayed in their own reference frames. These are selected educational structures, not a complete model of every muscle, organ subdivision, or anatomical variation. The data and teaching notes have not been independently clinically validated.

## Controls

- Drag or use arrow keys to rotate, use + and − to zoom, and use Pan to reposition. Reset restores the original camera.
- Teal is an intentional through-tissue overlay. The other surfaces use depth testing. In the location quiz only visible triangles can be selected. The viewer removes obstructing layers for deep targets.
- Label dots are sampled from the rendered surface. Nearby items are ranked by center distance, which cannot establish physical contact.
- Mark studied and blank challenge history use local browser storage. The two subjects have distinct progress. No account or server is needed.

## Rebuild from the repository root

The assembled geometry and profiles are checked in. Run `python anatomy/build.py` with Python 3.11+ for both HTML copies. The site build also invokes this step. Geography supplies the font, theme, header, quiz rewards and scoreboard. Test via `node anatomy/test.cjs` with Playwright installed and CHROMIUM_PATH set to a browser executable. Set SITE_URL for an HTTP deployment.

To regenerate model data, install numpy and pyfqmr, run `python anatomy/fetch.py`, `node anatomy/unpack.cjs`, `python anatomy/prepare.py` and rebuild the HTML. The optional fetch uses versioned sources and verifies SHA-256 checksums. To regenerate the deck, install Pillow and genanki, run `node anatomy/cards.cjs` then `python anatomy/deck.py`.

## Attribution

See [upstream credits](ATTRIBUTION.md), [asset licenses](LICENSES.md), [additional HRA models](hra.txt) and [source hashes](sources.json). Z-Anatomy adaptations are shared under CC BY-SA 4.0. Other assets retain their respective licenses. Surfaces were grouped, simplified, quantized and colored for the study renderer. Labels and facts are compiled in profiles.json. This project does not use or redistribute OpenStax illustrations.
