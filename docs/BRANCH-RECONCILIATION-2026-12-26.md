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


## Verified result — tier leader versus current main

**Disposition: do not merge or cherry-pick the leader branch as a unit.** Its intended core feature is already represented on main, and the mainline versions of the relevant files are newer or more complete.

Verified at file level:

| File | Current main | Leader branch | Result |
|---|---|---|---|
| `toolbox-modules.css` | SHA `f5ade11c9831ff260e92eacbacb1de5f77c6066b`, 708 lines | Same SHA, 708 lines | Exact match |
| `docs/VIEWTUBE-TOOLBOX-MODULE-REFERENCE.md` | SHA `07757501dc4add0d1499e70fb355341fae306fa2`, 86 lines | Same SHA, 86 lines | Exact match |
| `toolbox-modules.js` | 176 lines, SHA `910f69d186be400fb89cc0a877c78556a985bad2` | 170 lines, SHA `14e4b3de0fefcf65f5b5e3813e6f81aa083d0788` | Main has the expanded icon map and is newer |
| `tests/toolbox-modules.test.mjs` | 116 lines, SHA `3993135b9434abf5f99338adb3855bc3661fca65` | 113 lines, SHA `cca2c81a6f611c5acd20a51301cdf7eab30a46c1` | Main has additional assertions |
| `tokens.css` | 82 lines, SHA `94ebc4723afd230dd0e6801c7a30bc14ea893885` | 68 lines, SHA `0561993f02b0f953fd0c205c7f62f68e865ba194` | Main has the fuller token set and current Micro icon stroke (1.5, not leader's 1.6) |
| `docs/SIZE-TIER-SCALING.md` | 68 lines | 57 lines | Main has the fuller current contract |
| `app.js` | 904 lines | 845 lines | Main has the later implementation; do not replace it |
| `tests/size-tier-contract.test.mjs` | 119 lines | 129 lines | Different assertions; reconcile only if a unique invariant is absent |

Current main's `index.html` already loads both Toolbox assets; its Toolbox test verifies mount order, responsive structural baselines and five-tier picker behavior. The nine-family library registration already includes both Toolbox and SubToolbox. The CSS, reference documentation and specimens therefore are not missing from main.

The leader's own tier contract also uses a five-tier picker and Macro/Titanic structural baselines. Its Macro/Titanic names in `app.js` and the Toolbox specimens are composition baselines, not extra selectable picker tiers. The older sibling `fix/global-size-tier-scaling-current-main-2026-12-24` remains excluded from wholesale import because it represents the experimental eight-tier policy.

**Tier-first gate status:** source-level implementation is already present on main: five canonical picker options, complete tier token families, nested responsive composition scopes, tier offsets, fixed-size preservation, dynamic composition initialization, and a contract test. This is a source audit result only; browser/computed-style verification at all five tiers and mobile widths is still required before visual certification.

**Next tier work:** inspect the focused composition-scaling and post-merge geometry-polish branches for unique deltas against current main. Port only missing tests or corrections; do not re-import the leader's Toolbox implementation.


## Verified follow-on comparisons — 2026-12-26

### Composition-tier branch

Source: `fix/global-size-tier-composition-scaling-2026-12-24`  
Comparison against current `main`: 41 commits ahead / 354 behind; 13 changed paths.

Changed paths include `app.js`, `tokens.css`, `studio-controls.css`, `publish-bar.css`, `publish-bar.js`, `word-toggle-controls.css/js`, `index.html`, and tier-contract documentation/tests.

Disposition: no wholesale merge. Mainline already contains a newer five-tier foundation and newer shared split-shell contracts. The branch's Publish Bar implementation is present on both lines in the inspected source, but its CSS/token and composition deltas still require focused review against the current Publish Bar tests before any port. The branch's word-toggle and tier CSS changes are not yet approved for import.

### Post-merge geometry branch

Source: `fix/post-merge-tier-geometry-regressions-2026-12-24`  
Comparison against current `main`: 22 ahead / 148 behind; 10 changed paths.

Changed paths: `module-body-typography.css`, `module-controls.css`, `rect-switch.css`, `studio-controls.css`, and six related tests.

Disposition: defer CSS port. This branch is a stale snapshot and changes shared global CSS. Its specific typography, inner-section and RectSwitch claims need to be evaluated against current main's computed layout, not applied as a patch stack.

### Global icon/arrow/RectSwitch branch

Source: `fix/mainline-global-icon-arrow-inner-spacing-rect-tier-2026-12-25`  
Comparison against current `main`: 16 ahead / 125 behind; 8 changed paths.

Verified RectSwitch result: current main is more complete than this branch. Main's centered endpoint labels use tier-relative spacing (`gap:4px` was replaced by a proportional spacing rule and matching tier-relative padding), while the branch reverts to fixed 4px gaps/padding. The branch's RectSwitch CSS and tests must not be ported over main.

Disposition: reject the RectSwitch hunk as a regression. The remaining icon/arrow typography hunks require separate source-led review; no global CSS replacement.

### Composition/global-controls branch

Source: `fix/mainline-component-compositions-and-global-controls-2026-12-25`  
Comparison against current `main`: 55 ahead / 40 behind; 38 changed paths.

Verified shared dropdown layer: current main is more complete. It tracks only open fallback menus, releases detached menu references, exposes `detach`, constrains fallback height on short viewports, and distinguishes trigger-width menus from content-width Publish Bar panels. The branch version has a simpler Map-based fallback registry, lacks detach/cleanup and short-viewport height handling, and does not include the width-mode distinction. Do not replace main's `dropdown-layer.js` or its stronger tests with the branch version.

The branch adds `AGENTS.md` and a `reference-html/` preservation policy, plus five standalone Vault HTML artifacts and reference indexes. This is a useful documentation/reference family, but its Vault index claims 13 imported originals while the branch's three-dot diff lists only five newly added HTML files. Reconcile the inventory against actual main/branch file presence before claiming all 13 were imported. The branch's policy itself is a candidate for selective adoption after checking for an existing root-level `AGENTS.md`.

### Final dropdown/tier regression branch

Source: `fix/final-mainline-controls-dropdown-tier-regressions-2026-12-25`  
Comparison against current `main`: 45 ahead / 80 behind; 26 changed paths.

Disposition: no wholesale merge. It overlaps the preceding composition/global-controls branch and shares its older dropdown-layer ancestry. Audit individual app mounting, keyboard and validation changes against main before any port; do not assume a later branch name means its implementation is newer or more correct.

### Current gate status

- Five-tier global system: present on main at source level; visual/browser certification remains outstanding.
- Toolbox/SubToolbox: present on main; leader branch is not a missing implementation.
- Shared dropdown layer: main is ahead of the candidate composition branch in cleanup, fallback sizing and menu width handling.
- RectSwitch centered-label spacing: main is ahead of the icon/arrow branch; do not regress to fixed spacing.
- Publish Bar and word toggles: composition branch has candidate deltas, but no code port approved yet.
- Vault standalone HTML preservation: candidate documentation/reference assets identified; import only after inventory and root instruction checks.
- No source implementation has been merged into `main`; all work remains isolated on the reconciliation branch.


### Corrected Vault reference inventory result

The five Vault HTML artifacts, root `AGENTS.md`, `reference-html/README.md`, and `reference-html/vault/README.md` from the composition/global-controls branch were checked by blob SHA against both current `main` and the candidate branch. All eight files are byte-identical on both branches. They are already present on main and require no port. The candidate branch's diff reports them as additions only because its merge base predates their arrival on main. The README's count of 13 imported originals should not be treated as evidence that this branch newly contributes 13 files.

### Publish Bar / word-toggle deltas — composition-tier branch

A file-level SHA comparison confirms that `publish-bar.css`, `publish-bar.js`, `word-toggle-controls.css`, `tokens.css`, and `studio-controls.css` differ between main and the composition-tier branch; `word-toggle-controls.js` is identical.

The Publish Bar candidate changes the visible composition: it adds Saturday and +1 Week quick dates, changes the quick-date layout, uses three-column hour/minute grids, restores a date/time status line and a Schedule action label, and changes the panel to an in-flow layout. However, it removes the shared `StudioDropdownLayer` attach/open/close integration, along with the mainline anchored top-layer panel behavior and related visual treatment. This is a behavioral and placement tradeoff, not a safe stylesheet-only improvement. Preserve the current mainline top-layer integration; evaluate the candidate date shortcuts, time-grid and footer treatment as a separate composition experiment with browser checks before adopting any part.

The word-toggle CSS candidate removes explicit per-tier height/font/stroke assignments from its local rules and changes inset and text padding values. Its JS is byte-identical to main. Because this touches the token ownership and per-tier geometry contract, it is not imported without rendered comparison at all five tiers.

### No-port decisions from this pass

- The root agent instructions and Vault HTML reference policy are already present on main with identical blob SHAs.
- The five Vault HTML reference artifacts named in the candidate branch are already present on main with identical blob SHAs.
- The candidate composition branch's shared dropdown-layer implementation is older and less complete than main.
- The candidate RectSwitch geometry is less responsive than main and is rejected.
- The Publish Bar and word-toggle deltas remain candidates for isolated design review; no production code was copied.


## Primitive-family branch sweep — 2026-12-26

### Square icon buttons

- `feat/square-icon-button-effects` and `feat/square-icon-buttons-main` are fully behind main (zero ahead).
- `feat/square-icon-buttons` is only 4 commits ahead but 610 behind and changes `app.js`, `studio-controls.css`, and its test.
- Current main already registers `StudioSquareIconButton`, includes selected-state behavior and Lucide icon variants, and has a more complete test contract. The candidate branch is an older app/CSS snapshot and is not a safe source to copy.
- Disposition: no port; current main is authoritative.

### Binary controls

- `feat/binary-controls-current-main`: 8 ahead / 1,337 behind.
- `feat/binary-controls-library-variants`: 23 ahead / 1,339 behind.
- Both branches contain older 20-specimen layouts and an earlier `binary-controls.js`/global CSS snapshot.
- Current main already has `binary-controls.js`, its test, four skins (solid, color-swap, black-indicator, white-indicator), five component families in a matrix, and three radio-motion variants. Its file is substantially more complete than the candidate.
- Disposition: do not import either branch or its CSS; retain current main.

### Library grouping and Elements taxonomy

- `feat/seven-group-library-display-organization`: 29 ahead / 590 behind.
- `feat/seven-group-library-display-with-preview`: 31 ahead / 590 behind.
- These older branches define seven groups and place FieldLabel inside Text Fields. Current main has the newer nine-group taxonomy, including a separate Elements family and current direct primitive/module registrations. The preview prototype belongs to the older seven-group model.
- `feat/library-elements-family-2026-12-23`: 13 ahead / 392 behind; its changed paths include an older `dropdown-top-layer.js` and earlier grouping CSS/JS. Current main already has the Elements group and a more complete `dropdown-layer.js`.
- `feat/broader-inventory-group-taxonomy-2026-12-25` is one commit behind main.
- Disposition: preserve the current mainline taxonomy and shared dropdown layer; no port.

### Field labels and top-split module

- `fix/field-labels-restore-pr186` and `field-label-style-toggle` are fully behind main.
- `fix/input-labels-above-split-rails` is 3 ahead / 1,422 behind and changes one global CSS line plus an old primitive-contract test. Its CSS is an obsolete snapshot, not a suitable patch source.
- `feat/top-split-module-text-input-header` is 7 ahead / 919 behind; its only changed paths are `studio-controls.css` and `tests/inner-section-module.test.mjs`. Main already has the inner-section behavior and a current test.
- `feat/top-split-module-textarea-body-2026-12-22` is fully behind main.
- Disposition: no port identified in this pass.

### Focus modes, palette randomization and disclosure motion

- `feat/focus-modes-interaction-polish`: 5 ahead / 1,363 behind.
- `feat/randomize-library-color-pair-on-load-2026-12-21`: 11 ahead / 1,230 behind.
- `feat/collapsing-module-open-close-animation-2026-12-21`: 3 ahead / 1,143 behind.
- Current main already contains focus-mode selection/styling, random palette pair initialization, and the current collapsing-module animation/test family. The candidate branches are older snapshots of `app.js` and/or global CSS; no safe wholesale import.
- Disposition: current main is authoritative unless a specific failing current-main behavior is later demonstrated.

### Slider reset variant

- `feat/slider-track-geometry-double-reset-variant-2026-12-21`: 3 ahead / 972 behind; its unique JS/test delta adds a `double-reset` layout.
- Current main has a more current `left-reset` implementation with the same four-column structural composition (reset action, chevron/stepper rail, track, numeric readout), but uses the mainline reset icon/button treatment with no filled circular reset button. The candidate's CSS introduces a filled circular primary-background reset button, which conflicts with the no-extra-circle-fill requirement.
- Current main also uses the current slider input/counter contracts. Do not copy the candidate JS/CSS wholesale. The `left-reset` naming may be normalized to the desired double-left-rail terminology only if that change is justified by the current public API and covered by tests.
- `feat/studio-slider-family-2026-12-21` is 28 ahead / 1,062 behind and changes older slider JS/CSS/tokens/tests; `feat/studio-slider-input` and `fix/libraryx2-slider-geometry-2026-12-22` are fully behind main.
- Disposition: retain main's current reset implementation; no port from the stale double-reset branch.

### RectSwitch

- `feat/rect-switch-five-layouts-reverse-notes`: 3 ahead / 413 behind.
- It contains left, reverse-right, centered, fixed-center and floating-center variants, but its CSS uses fixed label/specimen spacing and its JS creates its own center-label implementation.
- Current main has the five layouts and routes fixed/floating labels through canonical `StudioFieldLabel` tags, with tier-relative spacing. Current main's `rect-switch.css/js` and tests are more current.
- Disposition: no port.

### Publish Bar, tags and upload-frame families

- `feat/publish-bar-time-grid-and-top-layer-2026-12-24`, `fix/publish-bar-three-day-shortcuts-2026-12-24`, and `feature/studio-publish-bar` are fully behind main.
- `feat/studio-spectrum-tags-50-selectable`, `feat/spectrum-tag-dropdowns-1-3-4`, and `feat/tag-editor` are fully behind main.
- `feat/studio-spectrum-tags-alphabetical-color` is 1 ahead / 834 behind and changes only old global CSS and two tests; no safe port identified.
- `feat/upload-frame-video-catalog-library-2026-12-22` is 8 ahead / 616 behind and changes old `app.js` plus its test; `feat/video-upload-frame-catalog-full-weight-dividers-2026-12-24` is fully behind main.
- Disposition: the fully-behind branches add no missing commits; the few divergent deltas require a current-main-specific proof before import.

### Current source-level conclusions

The tier leader, Toolbox family, binary controls, square icon buttons, nine-group taxonomy, field labels, focus modes, palette randomization, collapsing modules, slider reset, RectSwitch, Publish Bar, spectrum tags, and Vault HTML reference policy are represented on current main in newer or more complete form. The active reconciliation work is therefore not a mass feature import. It is a verified inventory of stale branch deltas and a shortlist of specific current-main gaps that need reproduction tests or browser evidence before implementation.


## Scope correction — eight-tier and mixed-tier composition requirements

The earlier disposition treating the five-tier picker on `main` as the desired final contract was incorrect. It described the current mainline state, not the intended target. The reconciliation target is the eight-tier selectable ladder from `fix/global-size-tier-scaling-current-main-2026-12-24`:

1. Titanic — 92px
2. Macro — 76px
3. Supreme — 60px
4. Standard — 44px
5. Medium — 36px
6. Compact — 28px
7. Mini — 20px
8. Micro — 12px

The branch's eight-tier contract tests and token declarations establish these values and complete per-tier geometry maps. Its source is substantially behind current main (59 commits ahead / 332 behind), so it is a specification/source donor, not a merge candidate. In particular, its older `applyTier` implementation lacks the newer mainline responsive nested-scope and tier-offset handling. The correct integration is to restore all eight selectable tiers while retaining main's more advanced scope lifecycle, responsive composition baselines, fixed-size exceptions and current shared controls.

### Composition semantics — do not flatten mixed-tier compositions

A composition's own classification/base tier is distinct from the tiers of its constituent elements. The intended model must support:
- A composition base chosen by declared policy (dominant or largest) or explicit baseline.
- Individually assigned child tiers that remain distinct when the global setting changes.
- Explicit fixed-size exceptions, e.g. a Supreme X checkbox inside a Standard-dominant Vault grid.
- Nested composition scopes with their own tier offsets/baselines and predictable inheritance.
- Global tier changes that scale the composition frame/spacing while preserving child tier relationships, rather than replacing every descendant's `data-size` with one identical value.

Current main already has newer foundations for mixed scopes: `data-size-tier-scope`, dominant/largest base inference, `data-size-tier-offset`, responsive desktop/mobile composition bases, `data-fixed-size`, and `--sc-composition-scale`. However, its picker/token ladder currently exposes only five selectable tiers. The eight-tier donor's simpler global rewrite must not replace this newer machinery. Reconcile these models explicitly and add regression tests for mixed child tiers, fixed-size controls, nested scopes, responsive baselines and all eight global selections.

### Taxonomy correction

The current main taxonomy is not limited to seven groups. Its `library-groups.js` already registers nine groups, including a distinct Elements group and additional production specimen families. Older seven-group branches are stale donors and must not overwrite the newer taxonomy. Future inventory must enumerate the actual current group IDs and cross-references, not infer completeness from branch names or older README counts.

### Corrected implementation gate

- Eight selectable tiers are the intended target; the five-tier mainline contract is a regression relative to that target.
- The 8-tier donor is not safe to merge wholesale because it is stale and its `applyTier` path is less capable than current main.
- Preserve main's current responsive and nested composition infrastructure while extending it to eight tiers.
- Preserve mixed child tiers and explicit local exceptions; composition size is not synonymous with uniform descendant size.
- Audit every tier-dependent CSS family, test, selector, picker, composition and responsive breakpoint before declaring the eight-tier work complete.


## Remaining branch inventory sweep — 2026-12-26

The second branch-list page was also compared against current `main`. It contains numerous older focused fixes and several integration/recovery snapshots. The important dispositions are:

### Slider and text-field historical branches

The following slider branches are fully behind main or have only a few commits ahead on histories hundreds to more than a thousand commits behind: `fix/slider-family-split-layout-color-reset-2026-12-22`, `fix/slider-global-handle-value-styling-2026-12-21`, `fix/slider-handle-fill-values-and-legend-badge-2026-12-21`, `fix/slider-rebuild-libraryx2-2026-12-21`, both `fix/slider-rectangle-global-number-states*` branches, `fix/slider-regression-test-followup-2026-12-21`, `fix/slider-source-fidelity-chevron-rails-2026-12-21`, and `fix/slider-track-95-percent-width`. Their isolated deltas are not safe to apply over the current slider implementation.

The current mainline slider contract uses `left-reset` for the four-column composition: reset action, up/down rail, track and numeric readout. Its current reset action is unfilled, uses the canonical refresh icon and has the current animated reset-to-original behavior. Older candidate branches use different `double-reset` naming and in one branch introduce a filled circular reset button; do not import that treatment. A stale integration branch also has a `double-reset` test that does not match its own current CSS/source, while main's current test explicitly validates the `left-reset` implementation.

Text-input and textarea focus/geometry branches were also compared. The ones fully behind main are already superseded. The remaining tiny deltas (`fix/text-input-focus-outer-perimeter`, `fix/text-input-focus-ring-outside-border`, `fix/text-input-split-rails-visible`, `fix/square-inner-split-rails-geometry`) modify old global CSS snapshots and their tests; no hunk is approved without a reproduction against current main.

### Thumbnail / notes / tags branches

Most thumbnail layout branches are fully behind main, including natural info badges, full-width notes, notes-row X-check follow-up, current notes/tag state, segment divider alignment, spectrum-tag grid parity, and action-row spacing. A few branches remain divergent with limited changes to `app.js`, `module-controls.css`, `spectrum-tag-dropdowns.js`, or thumbnail tests:
- `fix/thumbnail-module-notes-row-xcheck`
- `fix/thumbnail-notes-and-spectrum-tag-states`
- `fix/thumbnail-tags-menu-info-notes-2026-12-22`
- `fix/thumbnail-two-line-actions-right-inset-2026-12-22`

These need targeted hunk-by-hunk review against the current `StudioThumbnailSegmentedModule` and current tag/dropdown contracts; no bulk port.

### Word-toggle branches

The source-faithful word-toggle branches (`fix/word-toggle-source-faithful-layout`, `fix/word-toggle-source-fidelity`) are 13–15 commits ahead but roughly 466 behind main. The other shared-rail/reverse-geometry branches are far more divergent. Current main's word-toggle JS and CSS have newer global token and tier ownership. Treat the old branches as historical design evidence only; no direct replacement.

### Integration and recovery snapshots

- `integrate/dropdown-legend-composition-mainline-2026-12-25`: 29 ahead / 46 behind; broad overlap across app, tokens, RectSwitch, dropdown/legend, thumbnail and square-icon tests. This is a candidate source for targeted review, not a merge candidate.
- `integrate/full-library-tier-toolbox-publisher-vault-main-2026-12-24`: 14 ahead / 149 behind; only four changed paths, all CSS/tests. Do not replace main's current tier or thumbnail implementation.
- `integrate/mainline-complete-tier-toolbox-2026-12-24`: 27 ahead / 234 behind; broad older snapshot including Toolbox/Vault, docs, tokens and controls. Main already contains newer Toolbox and reference assets; no wholesale import.
- `integrate/post-pr270-component-corrections-mainline-2026-12-25`: 18 ahead / 40 behind; candidate for targeted review of app, module, RectSwitch, video catalog and component tests.
- `integrate/pr199-seven-group-design-into-organized-mainline`: 16 ahead / 392 behind; older seven-group/dropdown-top-layer snapshot, superseded by main's nine-group taxonomy and shared dropdown helper.
- `integrate/slider-input-reset-mainline-2026-12-25`: 28 ahead / 124 behind; includes a stale slider-reset test variant and broad older CSS/tests. Main's current `left-reset` source/test contract is more internally consistent.
- `integration/studio-controls-complete-consolidation-2026-12-24`: 19 ahead / 391 behind; older seven-group consolidation and upload-frame prototype. Do not merge wholesale.
- `recovery/full-library-reconciliation-2026-12-24`: 6 ahead / 242 behind; older library-group and square-icon tests, no demonstrated missing production implementation.
- `reconcile/seven-group-library-mainline-2026-12-23`: 40 ahead / 392 behind; older seven-group composition snapshot, superseded by main.
- `reconcile/studio-text-area-current-main`: 2 ahead / 913 behind; old textarea CSS/test snapshot, no direct port.
- `refactor/studio-controls-stability-phase-1-2026-12-21`: 2 ahead / 1,217 behind; test-only cleanup claims require current-main review.
- `reconcile/pr-3-palette-controls-on-current-main`: 7 ahead / 1,528 behind; old palette/app/CSS snapshot, superseded by current main's randomization/focus controls.
- `reconcile/pr-263-tier-geometry-mainline-2026-12-24`, `integrate/slider-input-reset-typography-mainline-2026-12-25`, `remove-retired-closable-badges-family`, and the three named revert branches are fully behind main.

### Branches fully behind main

The following compared branches have zero commits ahead of main and contribute no unique commits to port: the square-icon effects/main branch, field-label restoration/style-toggle branches, older Publish Bar branches, seven-group broader taxonomy branch, older slider input/geometry branches, older tag dropdown/tag editor branches, textarea focus fixes, multiple thumbnail refinements, the word-toggle mainline source-fidelity branch, retired badge removal, and the named PR revert branches. Their designs or code may already be represented in main, but the branch refs themselves do not contain commits missing from main.

### Remaining targeted review queue

1. Inspect `integrate/post-pr270-component-corrections-mainline-2026-12-25` for any genuinely unique production corrections not already superseded.
2. Inspect `integrate/dropdown-legend-composition-mainline-2026-12-25` for specific current-main gaps, especially keyboard/focus/legend dropdown integration.
3. Compare the four divergent thumbnail/tag branches against main at the individual hunk level.
4. Continue remaining focused slider/text-input/word-toggle branches only where the current-main source contract has a reproducible gap.
5. For any visual-only claim, require browser screenshots/computed styles; source-level tests alone do not certify visual parity.


## Publisher and full-library branch set — verified 2026-12-26

This section records the focused audit of the five Publisher/full-library branches requested for reconciliation.

### Branch ancestry

Baseline: `main` at `9ea5bfe4f93f46d40a941c2cc2823908e1898ce0`.

| Branch | Ahead of main | Behind main | Result |
|---|---:|---:|---|
| `feat/publish-bar-time-grid-and-top-layer-2026-12-24` | 0 | 333 | Fully behind; no branch-only commits |
| `feature/studio-publish-bar` | 0 | 477 | Fully behind; no branch-only commits |
| `fix/global-dropdown-layer-fallback-and-publisher-regressions-2026-12-24` | 0 | 33 | Fully behind; no branch-only commits |
| `fix/publish-bar-three-day-shortcuts-2026-12-24` | 0 | 235 | Fully behind; no branch-only commits |
| `integrate/full-library-tier-toolbox-publisher-vault-main-2026-12-24` | 14 | 149 | Diverged; 14 unique commits but only four net-different files |

For the first four branches, comparing each branch tip to its reported merge base returned `identical`. Their branch tips are already reachable from main. They must not be merged or replayed as new work.

### Historical PRs that already reconciled the requested features

| PR | Integrated work | Status |
|---|---|---|
| [#250](https://github.com/ViewtubeConor/studiocontrols/pull/250) | Publisher time layout, calendar grid sizing, anchored Publisher menu, shared dropdown layering | Merged |
| [#256](https://github.com/ViewtubeConor/studiocontrols/pull/256) | Three-day reconciliation, Vault asset list/filmstrip and related recovery work | Merged |
| [#262](https://github.com/ViewtubeConor/studiocontrols/pull/262) | Five-tier library, Toolbox/SubToolbox, Vault tier geometry; explicitly preserved Publisher and dropdown work | Merged |
| [#273](https://github.com/ViewtubeConor/studiocontrols/pull/273) | Native dropdown top-layer behavior and fixed-position fallback when CSS anchors are unavailable | Merged |
| [#274](https://github.com/ViewtubeConor/studiocontrols/pull/274) | Remaining dropdown fallback review fixes | Merged |

This is the documented reason not to replay the source branches. The intended changes have already been selectively reconciled through current-main-based PRs.

### Current-main source verification

Verified current-main files and contracts:

- `index.html` loads `publish-bar.css`, `dropdown-layer.js`, `publish-bar.js`, `toolbox-modules.js`, and Vault composition assets.
- `publish-bar.js` registers `StudioPublishBar`, uses UTC date arithmetic, renders the date/time selector, and calls `StudioDropdownLayer.attach/open/close`.
- `publish-bar.css` contains the adjacent hour/minute layout, compact three-column quick-date row, and Publisher panel layout.
- `dropdown-layer.js` keeps Popover-capable menus in the native top layer; CSS anchors are primary and a frame-coalesced fixed-position fallback handles browsers without anchor positioning.
- `tests/publish-bar.test.mjs` contains 21 Publisher-specific contract tests, including the Today/Tomorrow/Next Day row, hour/minute grids, top-layer attachment, anchor fallback, calendar cell sizing and rail geometry.
- `tests/publish-bar.test.mjs` confirms the three-day shortcut values are Today, Tomorrow and Next Day.

### Full-library integration branch disposition

The 14-commit branch differs from main in only:
- `module-controls.css`
- `studio-controls.css`
- `tests/size-tier-contract.test.mjs`
- `tests/thumbnail-segmented-module.test.mjs`

The old snapshot changes broad shared CSS including module body/disclosure rules, icon sizing, slider geometry and responsive behavior. Its slider track/handle proportions and several global icon rules are older than current main's implementation. The two test changes also encode older text-stroke and thumbnail dropdown-position expectations.

**Disposition: do not merge the branch wholesale and do not copy its global CSS snapshots.** Keep main's current shared rules. Reopen a specific hunk only if a demonstrated missing behavior is found and a focused regression test proves the correction.

### Current main CI baseline

The latest push workflow run inspected for baseline commit `9ea5bfe4f93f46d40a941c2cc2823908e1898ce0` is run [52023083003](https://github.com/ViewtubeConor/studiocontrols/actions/runs/52023083003).

- 478 tests executed.
- 446 passed.
- 32 failed.
- Publisher-specific three-day/time-grid test passed.
- The failing tests are spread across library classification, mobile layout, module rendering, primitive/segmented geometry, RectSwitch, sliders, square icon buttons, thumbnail contracts, video-catalog reel behavior, and word-toggle geometry.

This is an existing mainline baseline failure, not evidence that the five requested source branches should be merged. The full suite must be brought green or the failures explicitly triaged before a new integration PR can be approved. No tests were run locally in this audit; the result above is from the recorded GitHub Actions run.

### Result

No Publisher/full-library production code needs to be replayed from these five branch refs based on the current evidence. The branch work is already represented by merged PRs #250, #256, #262, #273 and #274, while the remaining 14-commit snapshot is stale and conflicts with newer global CSS contracts. The next safe work is to triage the 32 failing mainline tests and perform browser-level verification; do not create a second Publisher implementation or merge a stale snapshot.
