# Size tier expansion plan: medium, macro, titanic

## Rule
A tier two steps up equals twice the lower tier plus the 4px --sc-space.
micro 12 -> compact 28; mini 20 -> standard 44; compact 28 -> supreme 60.

## New tiers
| Tier | Height | Stroke | Derivation |
|---|---|---|---|
| compact | 28 | 2 | existing |
| medium (name TBD) | 36 | 3 | midpoint of compact and standard (28 + 8) |
| standard | 44 | 3 | existing |
| supreme | 60 | 3 | existing |
| macro | 76 | 5 | medium x 2 + 4 |
| titanic | 92 | 6 | standard x 2 + 4 |

Ladder: 12, 20, 28, 36, 44, 60, 76, 92. All heights are multiples of 4. 72 was rejected because it would need a 34px partner. 124 (supreme x 2 + 4) is reserved for a possible later tier.

## Proposed supporting tokens (design proposals, to confirm)
| Token | medium | macro | titanic |
|---|---|---|---|
| radius | 6px | 8px | 12px |
| font | 30px | 66px | 80px |
| chevron | 22px | 48px | 58px |

Font follows height - 2 x stroke. Text stroke, icon stroke and focus ring scale roughly with the stroke.

## Steps
1. tokens.css: add --sc-medium-*, --sc-macro-*, --sc-titanic-* groups, three :root[data-size] blocks and three --sc-chevron-* tokens.
2. Audit studio-controls.css, app.js, binary-controls.js and word-toggles.js for hardcoded tier lists (supreme, compact, data-size) and add the new tiers.
3. Geometry check: rail size (height - 2 x stroke), split-rail track, and dropdown gap, padding and row gap resolve to whole pixels at every tier.
4. Tests: assert every height is a multiple of 4, the pairing rule holds (compact->supreme, medium->macro, standard->titanic; medium has no lower partner and is listed as an exception), and heights increase in tier order. Extend primitive-contract and split-rail geometry tests to loop over eight tiers.
5. Showcase and docs: add the sizes to index.html and app.js specimens; update the five-tier wording in the README and the blueprint doc.
6. Rollout on one branch and PR: tokens and test first, then component fixes, then docs. Existing five tiers must not change (visual-parity test).

See studio-button-sizes.html for a standalone grid of the Studio Button across all eight tiers.
