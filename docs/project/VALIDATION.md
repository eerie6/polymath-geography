# Catalog validation report

**Scope** · Development snapshot based on commit 27a00a6. The following results cover the checked-in educational data. They do not certify scientific accuracy.

## Reproduce the checks

Run from the repository root with Python 3.11 or newer. No credentials, external services or additional packages are required for the catalog check.

```sh
python validate_catalog.py
```

The [validator](validate_catalog.py) exits with an error on mismatches. The following results were observed locally on the development branch.

| Check | Observed result |
| --- | --- |
| Country IDs, quiz silhouettes and world targets | 197 matching IDs |
| Regional targets | Africa 54, Asia 51, Europe 49, North America 23, South America 12, Oceania 15 |
| World water challenge | 173 distinct target names |
| Core anatomy library | 336 profiles, 407 meshes including support and detail meshes |
| Adult female reference | 97 selectable structures and groups, 97 meshes |

The six regional counts sum to 204. The seven extra memberships follow the overlapping region rules. The validator compares each target set with the profile memberships and checks the presence of flag, map and locator files. Name uniqueness alone does not validate water boundaries.

For each mesh, the validator reads the vertex and face counts, checks triangle indices, recomputes the six bounds from packed coordinates and rejects trailing bytes. Coordinates use 16,000 units per meter. Rounding to the nearest unit introduces up to 0.00003125 m per coordinate. Five-decimal metadata introduces up to 0.000005 m more. The absolute check tolerance is 0.00004 m. This is a storage consistency tolerance, not anatomical precision.

## Application checks and limits

The [CI workflow template](endorsements/validation.workflow.yml) defines the build and selected browser checks for anatomy, water challenges, Gauntlet, language exercises and optional endorsements. Local Chromium emulation covers selected desktop and mobile layouts. The [operator runbook](endorsements/README.md) distinguishes simulated service tests from live integration requirements.

Independent review remains open for anatomical placement, muscle contours, geopolitical conventions, writing samples and learning effectiveness. For each external review record the version, reviewer qualifications and consent to attribution, references, specific findings, corrections and follow-up verification. Publish only findings that can be substantiated.

## Citation and release status

Use [CITATION.cff](CITATION.cff) for project authorship and record the exact Git commit used. Cite underlying datasets independently. Release tags, formal peer review and a Zenodo DOI must be verified before being claimed.
