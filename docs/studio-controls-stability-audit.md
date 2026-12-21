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

- CSS: 77,519 bytes / 1,630 lines; 28 occurrences of `!important`; 14 media-query blocks.
- Keyframes: 8 definitions across 5 names; `sc-chevron-drop-rise` is defined four times and `sc-chevron-pop` once. The other names belong to the counter and legend menu families. This is a high-risk candidate for cascade analysis, not a safe automatic deduplication.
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

Some selector rules are nested in compact one-line declarations and are not fully represented by this standalone-block list. This is a locator aid, not a complete CSS parser or a declaration that the listed rules are redundant.

JavaScript source inventory:

| File | Lines | Named function/arrow declarations detected | Listener registrations detected |
|---|---:|---:|---:|
| `app.js` | 368 | 24 | 13 |
| `binary-controls.js` | 287 | 11 | 1 |
| `word-toggles.js` | 313 | 23 | 14 |

Distinct listener event names observed include change, pointerdown, pointerup, pointercancel, click, focusin, focusout, keydown and toggle. Listener count alone does not imply duplicate registration; map each registration to its target and lifecycle.

Current test inventory:

| Test file | Lines |
|---|---:|---:|
| `tests/primitive-contract.test.mjs` | 684 |
| `tests/binary-controls.test.mjs` | 187 |
| `tests/split-rail-geometry.test.mjs` | 24 |
| `tests/split-rail-single-grid.test.mjs` | 64 |
| `tests/visual-parity-regression.test.mjs` | 52 |
| `tests/word-toggles.test.mjs` | 72 |
| **Total** | **1,083** |

The JavaScript counts are static source inventory counts, not runtime listener counts or a proof of dead code.

## 5. Baseline status

| Check | Status | Evidence |
|---|---|---|
| Repository file inventory | Initial pass complete | Current main tree inventory |
| Architecture/ownership map | Initial pass complete | README and source file roles |
| Candidate CSS conflicts | Initial pass complete | Source inspection; not yet fully selector-mapped |
| JavaScript function/listener map | Pending | Requires full source trace |
| Test baseline run | **Failed on documentation-only PR #82 base** | GitHub Actions ran 94 tests: 74 passed, 20 failed. No runtime source files were changed by this PR. |
| Desktop screenshots | Pending | Browser baseline not captured in this pass |
| Mobile screenshots | Pending | Browser baseline not captured in this pass |
| Computed-style matrix | Pending | Must cover five tiers and all families |
| Keyboard/reduced-motion runtime checks | Pending | Must be browser-verified |
| Full removal ledger | Pending | No removals authorized yet |

The initial PR #82 CI run executed the unchanged main-branch source and reported **94 tests, 74 passing and 20 failing** in both test workflows. Since this PR changed documentation only, these failures are an existing baseline problem rather than regressions introduced by the documentation commits. The 20 failing cases cluster around split-shell/rail geometry, module header height/seams, input label layering, two-line typography, chevron motion, binary mobile matrix layout, specimen copy, text-input rail corners and Legend Multi Dropdown coverage. This confirms that the current test suite is not green and must be reconciled before any source cleanup. Do not weaken or delete these assertions to obtain a green result; determine whether each assertion represents intended design, stale expectations or missing implementation, and use current reference evidence to decide.

A passing Node test suite alone does not certify pixel parity. If browser evidence is not available, visual parity remains explicitly unverified.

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

The test suite itself is currently a source of contradictory expectations: some assertions encode an earlier CSS implementation (for example, `--sc-inner-height` and `var(--sc-height)` grid tracks) while other tests encode the current split-shell token model. The next implementation stage must reconcile the tests against the confirmed source/design contract, preserving real visual requirements and replacing brittle implementation-string checks with meaningful computed/behavior contracts. No test should be deleted or weakened simply to make CI green.

## 7. Concurrent pull requests

At the latest recheck for this audit update, both were still open and not merged:

- PR #71 — Match binary controls to library x2. Head `77065f5c427648f01144bbcaf10356d396a93334`; touches `binary-controls.js`, `studio-controls.css` and `tests/binary-controls.test.mjs`.
- PR #42 — test: assert split rail stacking contract. Head `57c1e4483df24ec7f2ed0ca6edb54aad083ce11f`; touches `studio-controls.css` and `tests/primitive-contract.test.mjs`.

Both PRs currently report mergeability as false/unknown in the GitHub API snapshot, so do not assume they can be merged as-is. Their base commits differ from the cleanup PR's initial base. Resolve/reconcile them before changing overlapping files. Recheck live status again before implementation; this snapshot is not permanent.

## 8. Next audit actions

1. Re-fetch current main and open PR state.
2. Compare/absorb accepted PR #71 and #42 changes before touching overlapping source.
3. Reproduce and classify all 20 baseline CI failures without weakening their assertions.
4. Run npm test against the reconciled base and preserve the output.
5. Capture desktop/mobile screenshots and computed styles for the five tiers and all control families.
6. Build a complete CSS selector-to-winning-declaration map.
7. Build a JavaScript function, initializer, listener and event map.
8. Map each test assertion to the behavior it protects.
9. Only then select the first source-code consolidation and update this ledger with its evidence.

## 9. Change log

- Initial audit register created as part of the stability initiative. No runtime code or visual design was changed.
- Added static CSS/JavaScript/test inventory and exact candidate selector locations. The inventory is a locator aid, not a declaration that repeated rules are removable.
- Recorded PR #82's first CI result: 94 tests, 74 passed, 20 failed on unchanged runtime source. Classified baseline test reconciliation as a prerequisite to source cleanup.
- Added preliminary per-test failure triage; no failing test or runtime rule was modified.
