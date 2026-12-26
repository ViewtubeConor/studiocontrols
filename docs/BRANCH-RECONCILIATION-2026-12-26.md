# Studio Controls branch reconciliation

**Target:** `main`  
**Working branch:** `reconcile/branch-advancements-2026-12-26`  
**Baseline commit:** `9ea5bfe4f93f46d40a941c2cc2823908e1898ce0`  
**Started:** 2026-12-26

## Operating rule

This is a selective reconciliation, not a wholesale merge of stale divergent histories. Preserve the current mainline architecture and port only verified missing behavior, source specimens, tests, documentation, and reference assets. Each port must retain source branch/commit provenance and pass focused tests before the next family is integrated.

## Global size-tier foundation — first priority

The first source to evaluate is:

- **Leader:** `fix/global-size-tier-scaling-intermodule-current-2026-12-24`
- **Head:** `79c68e7e3ff68024e684255430d1374f5eee67be`
- **Divergence from main:** 102 commits ahead / 324 behind
- **Changed paths in three-dot comparison:** 38

Related branches:

- `feat/toolbox-global-defaults-responsive-tiers-2026-12-24` — same Toolbox source tree family; compare against leader before porting.
- `feat/toolbox-subtoolbox-reference-modules-2026-12-24` — near-identical source family; compare against leader before porting.
- `fix/global-size-tier-scaling-current-main-2026-12-24` — older divergent tier policy; do not import its eight-tier picker policy.
- `fix/global-size-tier-composition-scaling-2026-12-24` — composition, Publish Bar, chevron, label, menu-row and textarea geometry; evaluate as focused deltas.
- `fix/post-merge-tier-geometry-regressions-2026-12-24` — module title spacing, RectSwitch spacing, inner-section bleed and mobile zoom.
- `fix/mainline-global-icon-arrow-inner-spacing-rect-tier-2026-12-25` — arrow/chevron icon metrics and secondary glyph styling.

### Current mainline contract to preserve

The global picker exposes exactly five selectable tiers:

| Tier | Height | Stroke | Radius |
|---|---:|---:|---:|
| Supreme | 60px | 3px | 6px |
| Standard | 44px | 3px | 6px |
| Compact | 28px | 2px | 4px |
| Mini | 20px | 1.5px | 3px |
| Micro | 12px | 1px | 2px |

Macro and Titanic may be used as structural composition baselines only; they must not become selectable tiers. Preserve fixed-size shell exceptions, square split rails, responsive composition scopes, local offsets, and nearest-scope token ownership. The existing `docs/SIZE-TIER-SCALING.md`, `tokens.css`, `app.js`, and `tests/size-tier-contract.test.mjs` already encode substantial five-tier behavior on main. Do not replace them with an older branch version without a line-level proof that the replacement improves the current implementation.

### Leader branch initial comparison

The leader compares as 102 ahead / 324 behind and changes 38 paths. Its delta includes:

- New `toolbox-modules.css` and `toolbox-modules.js` (the major missing Toolbox/SubToolbox implementation).
- Toolbox module documentation and tests.
- Changes to `app.js`, `tokens.css`, `index.html`, module/primitive CSS, Publish Bar and related tests.
- A size-tier contract revision.

The leader's `app.js` includes Macro/Titanic composition baseline metrics. Those are not evidence of an eight-option picker; nevertheless, its older implementation must not overwrite newer mainline scope behavior. The leader's Micro icon-stroke token also differs from the current mainline token and requires source-contract verification before any token change.

The two Toolbox sibling comparisons against the leader show no changed files in one comparison and only commit-history differences in the other. Treat the leader as the primary Toolbox source; do not independently port duplicate sibling trees.

## Follow-on reconciliation families

| Priority | Family | Candidate branches / sources | Porting rule |
|---:|---|---|---|
| 1 | Global tiers + Toolbox/SubToolbox | Leader and tier-polish branches above | Verify current five-tier cascade first; port Toolbox modules selectively |
| 2 | Tier geometry polish | `fix/post-merge-tier-geometry-regressions-2026-12-24`, `fix/mainline-global-icon-arrow-inner-spacing-rect-tier-2026-12-25` | Compare each CSS/test hunk against current main; avoid duplicate overrides |
| 3 | Composition + global controls | `fix/mainline-component-compositions-and-global-controls-2026-12-25` | Recover reference HTML, dropdown layer, shared Clear All contract and tests only where absent |
| 4 | Dropdown/tier regressions | `fix/final-mainline-controls-dropdown-tier-regressions-2026-12-25` | Selectively port mounting, keyboard, validation and layer fixes |
| 5 | Remaining primitive families | Slider, binary, square icon buttons, text fields, labels, word toggles, tags, RectSwitch | Use branch inventory; keep one canonical specimen/component per family |
| 6 | Compositions + taxonomy | Vault list/filmstrip, Publisher Bar, nine-group inventory | Preserve primary placement and secondary cross-reference; never duplicate mounted DOM |

## First implementation gate

Before importing the Toolbox files:

1. Confirm which of the 38 changed paths are already present or superseded on main.
2. Inspect Toolbox module JS/CSS against current `app.js`, token scopes, module CSS, and intermodule mounting.
3. Port the Toolbox/SubToolbox modules as a focused feature, preserving the current five-tier picker and scope updater.
4. Add or adapt tests for independent nested SubToolbox scaling, tier token propagation, fixed shell exceptions, mobile responsive baselines, and dynamically inserted module initialization.
5. Run the complete `npm test` suite and browser checks at all five tiers and narrow/mobile widths.
6. Record exact commits, files, tests, and any rejected hunks in this document.

## Explicit exclusions

- No wholesale merge of any branch that is hundreds of commits behind main.
- No restoration of the experimental eight-tier picker.
- No duplicate Toolbox or SubToolbox specimens.
- No blind replacement of `tokens.css`, `app.js`, or the tier contract.
- No claim of visual certification without rendered browser inspection at every selectable tier.
- Do not update `main` directly; changes land through a reviewed pull request from this reconciliation branch.
