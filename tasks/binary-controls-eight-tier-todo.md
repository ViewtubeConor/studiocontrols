# Binary Controls — Eight-Tier Integration Task List

**Plan:** [binary-controls-eight-tier-plan.md](./binary-controls-eight-tier-plan.md)  
**Repository:** `ViewtubeConor/studiocontrols`  
**Target:** `feat/binary-controls-eight-tier-integration-rebased-2026-12-29` (branched from `main`)  
**Status:** Implementation committed; draft PR #402 open. Native tests and visual QA pending.

## Phase 1 — Global integration

- [ ] **Task 1 — Audit global tier propagation**
  - [x] Trace the active `index.html` load graph.
  - [x] Identify the canonical GLOBAL SIZE change handler and how root `data-size` reaches family controls.
  - [x] Inspect initial and dynamic specimen creation paths.
  - [x] Decide whether inheritance is automatic or needs a narrowly scoped family registration.
  - **Verify:** all eight root tier values resolve to the expected `--sc-*` variables; no binary-only selector or registry.

- [ ] **Task 2 — Connect binary specimens to global sizing**
  - [x] Remove the Standard 44px-only family assumption.
  - [x] Ensure round switches, rectangular switches, radios, checkboxes, and X checkboxes inherit the active tier.
  - [x] Ensure controls created after a tier change inherit the current tier.
  - [x] Preserve checked state, radio animation state, and accessible attributes across tier changes.
  - **Verify:** create specimens at each tier and change tiers after creation; inspect computed styles and interaction state.

## Phase 2 — Family geometry and density

- [ ] **Task 3 — Verify and complete eight-tier geometry**
  - [x] Use canonical `--sc-height`, `--sc-stroke`, `--sc-radius`, and `--sc-focus`.
  - [x] Verify switch width/handle/inset/travel proportions.
  - [x] Verify checkbox/radio footprints and mark alignment.
  - [x] Verify selected, resting, disabled, and focus states.
  - **Verify:** geometry tests at all eight tiers, with special visual checks at Micro and Titanic.

- [ ] **Task 4 — Implement 4/2/1 tier-dependent specimen density**
  - [x] Micro, Mini, Compact, Medium, Standard: four skin variants per row.
  - [x] Supreme: two skin variants per row.
  - [x] Macro, Titanic: one skin variant per row.
  - [x] Keep headings aligned with the specimen grid.
  - [x] Retain all five component designs and all four skins.
  - **Verify:** layout contract tests and viewport checks; no missing specimens, overflow, or clipping.

## Phase 3 — Documentation and reference

- [ ] **Task 5 — Document binary family contract**
  - [x] Add `docs/binary-controls-eight-tier-contract.md`.
  - [x] Record inherited global properties, family-derived geometry, density rules, and explicit exceptions.
  - [x] Link to the global source-of-truth document rather than duplicating global tier values.
  - Update global source-of-truth only if a genuinely missing normative rule is found.
  - **Verify:** one canonical source for global tiers; no contradictory five-tier family documentation.

- [ ] **Task 6 — Create standalone reference HTML**
  - [x] Show all five designs and four skins across all eight tiers.
  - [x] Provide direct tier selection within the reference only, clearly marked as a demonstration control and not a second production setting.
  - [x] Keep CSS and JavaScript self-contained where practical.
  - [x] Update `reference-html/README.md` and the relevant index.
  - **Verify:** open the artifact directly from disk and exercise every tier and control.

## Phase 4 — Test and release readiness

**Current validation note (before the scope correction below):** The repository's `package.json` defines `npm test` as `node --test tests/*.test.mjs`. GitHub Actions did not report a workflow run for the push or pull-request event, and a local checkout could not be obtained because GitHub DNS resolution was unavailable. GitHub Actions executed the native Node test runner. All 20 Binary Controls tests passed (tests 24–43 in the run). The complete repository suite ran 734 tests: 700 passed and 34 failed in other existing component families (rail elements, dropdowns, segmented controls, text inputs, thumbnails, word toggles, and related primitive contracts). None of the 20 Binary Controls tests failed. The same 34 failures appeared in both repository workflows. Focused in-memory checks also passed: 20/20 binary-control assertions and 27/27 related global-tier/composition assertions. Visual browser QA remains pending.

- [x] **Task 7 — Update automated tests first**
  - [x] Replace stale five-tier and fixed four-column assumptions with eight-tier and 4/2/1 contract assertions.
  - [x] Add assertions for proportional mark/radio stroke geometry and specimen count.
  - [x] Native CI binary-controls tests: 20/20 passed.
  - [x] Related global tier/composition assertions: 27/27 passed in an in-memory harness.
  - [x] Run native `npm test` through both GitHub Actions workflows; all 20 binary tests passed.
  - [ ] Triage the 34 failing tests in unrelated component families before merge.
  - [x] Rebase safely onto current `main`; branch is one commit ahead and zero commits behind.
  - [x] Open draft PR #402; GitHub reports it mergeable.
  - [x] Remove stale five-tier assertions where they conflict with the canonical eight-tier contract.
  - [x] Replace four-column-at-all-widths assertions with the 4/2/1 tier-density contract.
  - [x] Add all-eight-tier propagation and geometry tests.
  - [x] Add a dedicated live tier scope to the Binary Controls family; the parent `#direct-primitives` scope was freezing inherited primitive geometry at Standard.
  - [x] Scope matrix density to the family's active `data-size` rather than the root selector.
  - [x] Add a regression test that requires the family scope and all tier-specific layout selectors.
  - [ ] Verify the actual rendered dimensions in a browser across all eight tiers.
  - [x] Add specimen-count, skin-count, heading alignment, and responsive behavior tests.
  - **Verify:** binary tests pass natively; full-suite status remains blocked by 34 failures outside the Binary Controls tests.

- [ ] **Task 8 — Regression and visual verification**
  - Run `node --test tests/binary-controls.test.mjs tests/eight-tier-global-sizing.test.mjs tests/size-tier-contract.test.mjs tests/size-tier-ladder.test.mjs tests/composition-tier-coverage.test.mjs`.
  - Run full `npm test`; current CI result is 700 passed / 34 failed out of 734.
  - Inspect all eight tiers and the 4/2/1 layout at desktop and narrow mobile widths.
  - Verify the reference in a browser at Micro, Standard, Supreme, Macro and Titanic.
  - Confirm radio animations, X-check draw behavior, focus, disabled, and selected states.
  - Confirm unrelated families are unchanged.
  - **Verify:** record test results and visual evidence in the implementation report before requesting review.

## Completion gate

- [ ] All acceptance criteria in the plan are met.
- [ ] All targeted and full tests pass.
- [ ] Reference artifact and indexes are complete.
- [ ] No unrelated files or existing task plans were overwritten.
- [ ] Changes are committed on this feature branch and ready for a PR; do not merge to `main` without explicit approval.


## Follow-up correction — live tier scope

- [x] Identified that Binary Controls was mounted beneath `#direct-primitives`, whose Standard scope prevented root-tier token inheritance from reaching the controls.
- [x] Made the family section a `.sc-tier-scope` managed by the existing global `applyTier()` traversal.
- [x] Changed Supreme, Macro, Titanic, and narrow-Standard matrix selectors to use the family's active tier.
- [x] Added a regression test for the live scope and local tier selectors.
- [ ] Re-run targeted and full native tests on this follow-up commit.
- [ ] Complete browser QA at Micro, Standard, Supreme, Macro, and Titanic; confirm actual control heights of 12, 44, 60, 76, and 92 CSS pixels respectively.
