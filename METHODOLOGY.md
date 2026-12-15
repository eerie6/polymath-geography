# Polymath development and methodology

## Contributions

Polymath was conceived and directed by one person (me). I chose the study topics, designed the user experience and quiz rules, supplied visual assets, reviewed interactive builds and identified issues through hands-on use.

**I am constantly working to improve Polymath, so your feedback is greatly appreciated.**

I credit individual sources in the study profiles. My [Sources and licences](https://eerie6.github.io/polymath-geography/project/sources.html) page links to the original projects, model credits and licence terms.

OpenAI Codex assisted with programming, debugging, source discovery, data preparation, testing and documentation under my direction.

## Geography

The unit of study is a country profile keyed by an internal identifier. The same identifier connects the profile, flag, regional map, shape quiz and blank-map progress. [Membership rules](continent_membership.py) allow a profile to appear in multiple regional exercises. The world exercise counts each profile once.

[Map preparation](make_challenge_maps.py) creates the geometry used for map challenges. [Silhouette preparation](make_quiz_shapes.py) isolates shapes for recall exercises. A learner may see the principal landmass without remote territories. Students can practice identifying the same shape under rotation. Generalized coastlines, label placement and choices about disputed territories limit geographic precision.

The profile sources distinguish land area from total area. Population data may use different dates and definitions. Compare the source notes before drawing conclusions across countries. Writing samples illustrate recognition clues. A short sample may be shared by multiple languages.

## Anatomy

[Core preparation](anatomy/prepare.py) assembles named meshes and teaching details. [Female model preparation](anatomy/adult_female.py) combines fitted structures with [group descriptions](anatomy/model-groups.txt). The same anatomical concept can appear in both models. The female reference groups some structures differently, so summing the two profile counts would overstate coverage.

The [renderer](anatomy/renderer.js) projects triangles onto a two-dimensional canvas. The viewer uses the visible triangle identifier to resolve taps. A selected structure can be drawn over the surface to show location. This overlay does not depict tissue depth. Nearby structures are ranked by distances between bounding-box centers, which cannot establish contact or functional relationships.

The female reference uses [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d). In response to visible fitting artifacts, the project adjusted the outer thighs, gluteal region and upper back using the model surface as a guide. These changes are illustrative. They have no independent anatomical validation. The viewer is unsuitable for clinical or forensic measurements. See [model credits](anatomy/ATTRIBUTION.md), [licensing notes](anatomy/LICENSES.md) and the in-app sources.

## Philosophy and Reasoning

The mental models library groups reasoning tools, biases and effects by topic. Each entry pairs a definition with an illustrative scenario and a question for discussion. The collection is curated and open to expansion. Rules of thumb depend on context. The examples are teaching scenarios and do not establish historical or experimental claims.

## Systems and Economics

The Knowledge Tree contains 100 lessons across ten branches. I use separate fields for definitions, illustrative scenarios, misconceptions, recall and application prompts. Each lesson links to evidence and a historical or applied case. The standalone module is still in development.

I distinguish established findings, supported interpretations, hypotheses, contested explanations and analogies. These labels describe the main connection in each reading. They are editorial judgements. The Bengal cases separate evidence on access to food from the unproven hypothesis that the 1943 famine caused inherited changes in fat distribution.

Practice links are questions for applying a concept. They do not establish a causal relationship. For example, a country’s currency supports an exchange-rate exercise, and a muscle’s function can inform a discussion of rehabilitation capacity. A topic lights up only after study credit. Students can open the learning material before that point.

## Interdisciplinary learning

The [knowledge tree](docs/connections/tree.html) brings countries, anatomy profiles, reasoning models and short readings together. Connections readings are available exclusively within the tree. Students can search the full network or just their unlocked topics. For example, Japan leads to a reading about a Tokyo rail map. From there, the route goes through the eyes, optic nerves and brain to the distinction between a map and the territory it represents.

Learning links are hand-written. A link can express a sequence, comparison or prerequisite. For example, the link between a canal and an artery is an analogy. Related topics also use land borders and groupings such as continents, body systems and reasoning categories. Distance on the map has no quantitative meaning. Suggestions use recent study, the direction of the links and any missing prerequisites.

Profiles are available in any order. Some readings require earlier topics. Either lung or kidney can satisfy the corresponding prerequisite, and each side keeps its own study record. Readings appear alongside the relevant profile and have their own Mark studied button. Explicit study and correct recall count toward the tree. Viewing a page or revealing an answer alone earns no credit. Each topic keeps its strongest evidence and most recent activity date.

## Evidence and interpretation

Quiz scores reflect the configured timing, streak and answer rules. They are not standardized assessments. The project has no reported controlled study of learning outcomes. A future study would need a defined population, appropriate ethics review, a prespecified outcome and an analysis plan before collecting participant data.

The optional [endorsement service](endorsements/README.md) counts active verified addresses. An address cannot establish a unique person, institutional approval or a learning gain. No usage or endorsement figure is claimed here.
