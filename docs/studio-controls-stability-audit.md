# Studio Controls Stabilization — Initial Audit Register

**Audit type:** Read-only first pass  
**Base:** main at audit start  
**Status:** Initial inventory and candidate-conflict register complete; runtime baseline and full selector/function trace remain open.  
**Rule:** This register is evidence-led. No source behavior is removed or changed by this audit.

## 1. Repository inventory

| Path | Approx. size / role | Initial classification |
|---|---|---|
| .github/workflows/primitive-tests.yml | CI test workflow | REVIEW |
| .github/workflows/visual-parity-tests.yml | CI test workflow | REVIEW |
| README.md | Project entry point and architecture | KEEP / UPDATE |
| index.html | Standalone library composition and load order | PROTECT |
| package.json | Minimal Node test configuration; no runtime dependencies | PROTECT |
| tokens.css | Canonical tier and shared token definitions | PROTECT |
| studio-controls.css | Shared visual system; large cascade with later correction layers | REVIEW / PROTECT |
| app.js | Direct primitive renderer and interactions | REVIEW / PROTECT |
| binary-controls.js | Binary controls and motion behavior | PROTECT |
| word-toggles.js | Word/bar toggle behavior | PROTECT |
| tests/primitive-contract.test.mjs | Broad direct primitive contracts | PROTECT |
| tests/binary-controls.test.mjs | Binary control geometry, skins and animations | PROTECT |
| tests/split-rail-geometry.test.mjs | Rail face/outer height contract | PROTECT |
| tests/split-rail-single-grid.test.mjs | Shared split-shell geometry and markup | PROTECT |
| tests/visual-parity-regression.test.mjs | Visual parity source contracts | PROTECT |
| tests/word-toggles.test.mjs | Word/bar toggle behavior contracts | PROTECT |
| docs/confirmed-primitive-library-rebuild.md | Scope, design contract and acceptance criteria | KEEP / RECONCILE |
| docs/confirmed-primitive-library-rebuild-report.md | Implementation status and findings | KEEP / RECONCILE |
| docs/source-research-and-implementation-blueprint.md | Detailed upstream source research | PROTECT |
| docs/shared-word-toggle-and-bar-toggle.md | Family-specific design/behavior reference | PROTECT |
| docs/studio-controls-stability-plan.md | New behavior-preserving cleanup plan | KEEP |
| docs/skills/studio-controls-stabilization/SKILL.md | Reusable future maintenance skill | KEEP |

## 2. Initial classifications

### PROTECT

- All current tier token values and their mappings.
- Shared split-shell perimeter, rail track, inner rail face and divider rules.
- Binary radio build/orbit/spiral animation logic.
- Checkbox and X-checkbox SVG paths and draw transitions.
- Word-toggle/bar-toggle interaction and shared rail logic.
- Dropdown keyboard/selection/dismissal behavior.
- Input focus, labels, caret and inset behavior.
- Module header/body divider construction.
- All existing tests until each assertion has been mapped to another test with equivalent coverage.

### REVIEW — no deletion authorized

- Repeated CSS selectors in studio-controls.css.
- Repeated chevron keyframe and open-state rules.
- Initial grid vs later flex declarations for .sc-text-family.
- Module header border suppression and pseudo-element divider.
- Late specimen/specimen-label visibility override using !important.
- CSS !important declarations generally.
- Potentially overlapping split-shell tests.
- Two CI workflows that both invoke npm test but have different branch filters.
- Historical docs that may contain stale implementation status.

### CONSOLIDATE — candidate only, pending baseline

- Shared selector declarations only where computed styles and all states remain identical.
- Truly duplicate helper/listener initialization only where lifecycle and event outcomes are equivalent.
- Documentation references and terminology where meaning is identical.

### REMOVE

No source item is approved for removal in this first pass. Dead-code and unreferenced-code claims require a complete reference trace.

## 3. Source-level observations

1. tokens.css contains one root definition for --sc-rail-size and five tier mappings. Keep the tier numbers unchanged.
2. studio-controls.css contains a base layer followed by visual-parity, geometry and family-specific corrections. The final cascade, not textual order alone, defines the current result.
3. .sc-chevron, its drop-rise keyframes and open-state rules have repeated definitions. This is a high-risk cleanup area because animation timing is part of the visible design.
4. .sc-text-family is initially a grid and later becomes a column flex layout. Verify all responsive contexts before consolidating.
5. Module header divider rendering uses border suppression and a pseudo-element. The current intent is one clean divider, not duplicate borders.
6. .sc-specimen and .sc-specimen-label are hidden by a later !important rule. Their generated markup and any consumers must be traced before removal.
7. Split rail track width includes the rail face plus divider. Do not replace it with outer height or inner face width.
8. Existing tests include direct source assertions and geometry contracts. Similar filenames or topics do not establish redundant coverage.

## 4. Detailed source inventory (main snapshot)

Measured from the main branch during the read-only audit:

- Current post-PR85 CSS: 76,506 bytes / 1,599 lines; 28 occurrences of `!important`; 14 media-query blocks.
- Keyframes: 5 definitions across 5 names. `sc-chevron-drop-rise` now has one authoritative definition; the active press-pop, counter-pop, counter-hold-pulse and Legend menu animations each retain one definition.
- Repeated standalone selector blocks include:
  - `.sc-option` (lines 122, 518)
  - `.sc-option-label` (137, 655)
  - `.sc-input-shell` (158, 380)
  - `.sc-split-shell` (253, 1070)
  - `.sc-split-shell > .sc-rail[data-chevron-rail="true"] > svg` (332, 489)
  - `.sc-collapsing[open] > .sc-module-head [data-chevron-rail="true"] > svg` (478, 494)
  - `.sc-menu` (501, 659)
  - `.sc-input-shell.sc-split-control > .sc-input-face` (593, 1076)
  - `.sc-input-shell.sc-split-control .sc-input` (605, 1114)
  - `.sc-input-shell.sc-split-control .sc-input:focus-visible` (613, 691)
  - `.sc-option-label[data-text-format="two-line"]` (705, 1122)
  - `.sc-option-label[data-text-format="two-line"] .sc-text-subtitle` (747, 1140)
  - `.sc-option-label[data-text-format="title-subtitle"] .sc-text-title` (755, 1152)
  - `.sc-option-label[data-text-format="title-subtitle"] .sc-text-subtitle` (761, 1158)
  - `.sc-fixed-label-field` (801, 866)

Some selector rules are nested in compact one-line declarations and are not fully represented by this standalone-block list. The selector line numbers above refer to the original pre-cleanup main snapshot; they are historical locators, not current line numbers. This is a locator aid, not a complete CSS parser or a declaration that the listed rules are redundant.

JavaScript source inventory:

| File | Lines | Named function/arrow declarations detected | Listener registrations detected |
|---|---:|---:|---:|
| `app.js` | 375 | 25 | 13 |
| `binary-controls.js` | 287 | 11 | 1 |
| `word-toggles.js` | 313 | 23 | 15 |

Distinct listener event names observed include change, pointerdown, pointerup, pointercancel, click, focusin, focusout, keydown and toggle. Listener count alone does not imply duplicate registration; map each registration to its target and lifecycle.

Current test inventory:

| Test file | Lines | Test cases |
|---|---:|---:|
| `tests/binary-controls.test.mjs` | 188 | 16 |
| `tests/primitive-contract.test.mjs` | 670 | 57 |
| `tests/split-rail-geometry.test.mjs` | 30 | 4 |
| `tests/split-rail-single-grid.test.mjs` | 65 | 5 |
| `tests/visual-parity-regression.test.mjs` | 52 | 5 |
| `tests/word-toggles.test.mjs` | 72 | 6 |
| `tests/word-toggle-split-geometry.test.mjs` | 55 | 3 |
| `tests/stability-cleanup.test.mjs` | 36 | 4 |
| `tests/split-rail-icons.test.mjs` | 35 | 3 |
| **Total** | **1,203** | **103** |

The JavaScript counts are static source inventory counts, not runtime listener counts or a proof of dead code. A first target map shows two document-level `pointerdown` handlers in `app.js`—one closes open Legend Multi menus and one closes standard dropdowns. These are a candidate for one shared outside-dismiss handler, provided event ordering and both close paths remain covered. The other delegated click/keydown and pointer/focus handlers have distinct responsibilities and are not presumed duplicates.

## 5. Baseline status

| Check | Status | Evidence |
|---|---|---|
| Repository file inventory | Initial pass complete | Current main tree inventory |
| Architecture/ownership map | Initial pass complete | README and source file roles |
| Candidate CSS conflicts | Initial pass complete | Source inspection; not yet fully selector-mapped |
| JavaScript function/listener map | Partial | Static counts recorded; full listener target/lifecycle trace still pending |
| Test baseline run | **Resolved in stabilization PR #85** | Initial baseline: 94 tests, 74 passed, 20 failed. Current PR #85 head: 101 tests, 101 passed, 0 failed in both CI workflows. |
| Desktop screenshots | Pending | Browser baseline not captured in this pass |
| Mobile screenshots | Pending | Browser baseline not captured in this pass |
| Computed-style matrix | Pending | Must cover five tiers and all families |
| Keyboard/reduced-motion runtime checks | Pending | Must be browser-verified |
| Full removal ledger | Partial | PR #83 and #85 document verified removals/consolidations; full repository-wide ledger remains pending |

The original main-branch baseline was **94 tests, 74 passing and 20 failing**. That initial failure set was triaged and reconciled against current source/design contracts. PR #83 and #84 changed source/token ownership; PR #85 corrected the remaining side-toggle geometry and stacked-icon sizing, and updated the associated assertions. The current PR #85 head, including PR #86's merged Lucide icon tests, runs **103 tests, 103 passing and 0 failing** in both CI workflows. The original failure table is retained above as historical triage; it is not a statement of current test status. No test was deleted or weakened merely to make CI green.

The current Node suite is green, but this does not certify pixel parity. Browser screenshots and computed-style comparisons are still pending; visual parity remains explicitly unverified.

## 6. Preliminary triage of the 20 baseline failures

This is a first-pass classification from the CI assertion output and current source inspection. It is not a final determination that a test is wrong or that the implementation is visually correct.

| Test number | Failure area | Preliminary diagnosis | Next proof required |
|---:|---|---|---|
| 13 | Binary mobile matrix | Test expects one exact combined selector string for gap; CSS may express the same rule separately. | Inspect actual computed matrix gap at mobile widths and retain a behavior-level assertion. |
| 21, 26–28, 84 | Shared split-shell columns | Several tests require a legacy `var(--sc-height)` track string; current shell uses `--sc-split-rail-track` (inner rail face plus divider). | Compare actual track dimensions at all five tiers and align tests with the approved geometry contract. |
| 31 | Split face positioning | Test expects an absolute face with `inset:0`; current markup/CSS uses grid-cell positioning for the shared shell. | Browser-check centering and rail overlap, then test the resulting geometry rather than one implementation technique. |
| 42 | Floating/fixed label overflow | Test expects an older selector path without the `.sc-split-control` class. | Trace current markup and computed overflow; update selector-aware test only if output is equivalent. |
| 48 | Input label/rail stacking | Test expects rail z-index 2. PR #42 changes input-face z-index to 3 and adds a regression contract. | Reconcile PR #42, then verify label paint order and rail geometry in browser. |
| 49 | Two-line title/subtitle typography | Assertion reports that subtitle does not share the title typography contract. | Inspect both rules and compare rendered line metrics; may require a real correction. |
| 57 | Chevron drop/rise | Test searches the first matching keyframe and expects a 35% / 6px declaration; stylesheet defines the keyframe multiple times. | Determine the final effective keyframe and computed animation; consolidate only after visual verification. |
| 59 | Direct specimen copy | Test regex expects function parameter name `label`; current helper uses `_label` while emitted copy is still “STUDIO UI”. | Assert rendered specimen output, not an irrelevant parameter identifier. |
| 60 | Text-input rail corners | Test's source extraction does not find the expected radius declaration in the selector shape it assumes. | Trace the effective rail radius rule and compare corner screenshots. |
| 61 | Inner rail token | Test expects obsolete `--sc-inner-height`; current token authority defines `--sc-rail-size`. | Confirm the intended canonical token and update the test to assert the current contract. |
| 65 | Module header height | Test expects full `--sc-height`; current split module header uses `--sc-rail-size`. | This is a potential design-contract discrepancy; compare against source library and browser before changing code or test. |
| 66, 77–78 | Split rail sizing | Tests expect direct `--sc-height` or `--sc-rail-size` declarations; current shell track is explicitly `--sc-split-rail-track`. | Verify visible rail face, divider thickness and outer control height independently. |
| 69 | Legend Multi Dropdown | Test expects a `.sc-legend-trigger` height rule not found in current stylesheet. | Trace current renderer/class names and check whether the family is still rendered and styled. |
| 81 | Chevron rail icon size | Test regex for `width:` also matches the substring in `stroke-width:`, creating a likely false positive. | Fix the test property-boundary regex and retain a genuine no-explicit-size assertion. |

The categories overlap; the list contains all 20 failing test numbers. The initial pattern suggests a mixture of stale implementation-specific assertions, real contract gaps and at least one test-regex false positive. Do not bulk-update tests or code based on this classification alone.

### Triage decision

The original suite mixed stale implementation-specific expectations with real source-contract gaps. Those were reconciled against the current global token model and upstream design contract. No design assertion was weakened to make CI green: tests now verify the shared `--sc-split-rail-track` token, divider-inclusive square face, effective chevron cascade, and source-backed stacked icon sizing. The current PR #85 head passes all 101 tests. The initial 20-failure table above is historical and its test numbers refer to the original 94-test run.

## 7. Concurrent pull requests

At the latest recheck after PRs #82–#84 and #86 were merged, PR #85 remained open as a draft. The two older requests remained open and unmerged:

- PR #71 — Match binary controls to library x2. Head `77065f5c427648f01144bbcaf10356d396a93334`; touches `binary-controls.js`, `studio-controls.css` and `tests/binary-controls.test.mjs`.
- PR #42 — test: assert split rail stacking contract. Head `57c1e4483df24ec7f2ed0ca6edb54aad083ce11f`; touches `studio-controls.css` and `tests/primitive-contract.test.mjs`.

Both PRs currently report mergeability as false/unknown in the GitHub API snapshot, so do not assume they can be merged as-is. Their base commits differ from the cleanup PR's initial base. Resolve/reconcile them before changing overlapping files. Recheck live status again before implementation; this snapshot is not permanent.

## 8. Next audit actions

1. Capture desktop/mobile screenshots and computed styles for all five tiers, split variants and control families; keep visual parity unverified until this is done.
2. Complete the selector-to-winning-declaration map for the remaining repeated CSS selectors and keyframe/state families.
3. Complete the JavaScript function, initializer, listener and event map for `app.js`, `binary-controls.js` and `word-toggles.js`.
4. Review the two CI workflows: both run `npm test` on pull requests but have different push-branch filters. Do not consolidate until required-check/branch-protection intent is confirmed.
5. Recheck PR #71 and #42 and selectively reconcile any still-relevant changes.
6. Continue with one low-risk, evidence-backed cleanup batch at a time; preserve a ledger entry and test evidence for each.

## 9. Change log

- Initial audit register created as part of the stability initiative. No runtime code or visual design was changed.
- Added static CSS/JavaScript/test inventory and exact candidate selector locations. The inventory is a locator aid, not a declaration that repeated rules are removable.
- Recorded PR #82's first CI result: 94 tests, 74 passed, 20 failed on unchanged runtime source. Classified baseline test reconciliation as a prerequisite to source cleanup.
- Added preliminary per-test failure triage; no failing test or runtime rule was modified.
- PR #82 merged the stability plan, initial audit register and reusable skill resource into `main`.
- PR #83 merged the first behavior-preserving source cleanup: duplicate text-input rail-radius overrides removed; ignored `splitLabel` arguments removed; duplicate chevron transition correction consolidated.
- PR #84 moved `--sc-split-rail-track` to the global token owner in `tokens.css` and added shared word-toggle geometry coverage.
- PR #85 continues the cleanup: one chevron base transition, one effective drop-rise keyframe, one generic open-state rule and one press-state rule; shared split-rail token assertions; side-toggle rail tracks and stacked icon sizing reconciled to the source contract.
- PR #85 CI result after PR #86 reconciliation: 103 tests, 103 passed, 0 failed in both workflows. Browser screenshots/computed-style parity remain pending.
- PR #86's centralized Lucide registry superseded the earlier shared Settings2 rail assertion; the test was removed because the new per-primitive icon test is more specific and complete.
