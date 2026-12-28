# Studio Overlays & Feedback — Task List

**Plan:** [tasks/plan.md](./plan.md)  
**Target:** `ViewtubeConor/studiocontrols` `feat/studio-overlays-feedback-current-main-2026-12-28`  
**Status:** In progress; runtime, dedicated inventory group, source contract and reference artifact committed. Current-head verification remains open.

## Phase 1 — Source and host contract

- [x] **Task 1 — Reconcile five-tier overlay contract**
  - [ ] Confirm Supreme / Standard / Compact / Mini / Micro map to existing canonical `--sc-*` variables.
  - [ ] Resolve the README/index five-tier vs eight-tier discrepancy without changing unrelated families.
  - [ ] Add contract checks for the five allowed overlay tiers.
  - **Verify:** computed token values and overlay variant allowlist.

- [x] **Task 2 — Define overlay API and accessibility contracts**
  - [ ] Document source-to-target mapping, namespaced classes, token mapping, width behavior, and z-index plan.
  - [ ] Define semantic roles, ARIA relationships, focus, dismissal, and timeout contracts.
  - **Verify:** review selector specificity and contract tests before implementation.

## Checkpoint — Contract approved

- [ ] Five tiers and token sources recorded.
- [ ] No unrelated global primitive or tier behavior changed.
- [ ] All six designs have explicit acceptance criteria.

## Phase 2 — Core interactive designs

- [x] **Task 3 — Tooltip and popover**
  - [ ] Hover/focus tooltip with accessible description and top/bottom placement.
  - [ ] Click popover with start/end alignment, outside click, Escape, and expanded state.
  - **Verify:** pointer, keyboard, ARIA, alignment, and five-tier tests.

- [x] **Task 4 — Modal and drawer**
  - [ ] Shared dialog chrome with centered modal and left/right drawer.
  - [ ] Focus trap/restoration, Escape, scrim click, close rail, danger alertdialog role.
  - **Verify:** keyboard/focus edge cases and responsive layout.

- [x] **Task 5 — Alert and toast stack**
  - [ ] Four alert tones, optional action/dismiss, semantic roles.
  - [ ] Toast queue, newest-five cap, 5s default, persistent duration 0, timer cleanup.
  - **Verify:** tone, action, timeout, persistence, queue, and cleanup tests.

## Checkpoint — Interaction complete

- [ ] All six designs pass focused behavior tests.
- [ ] Keyboard, focus restoration, dismissal, and timer edge cases pass.
- [ ] Existing controls remain unchanged.

## Phase 3 — Catalog, reference artifact, and verification

- [x] **Task 6 — Add Overlays & Feedback catalog family**
  - [ ] Add one family entry containing all six designs and source provenance.
  - [ ] Update navigation and catalog contract tests.
  - **Verify:** no duplicate IDs; responsive catalog check.

- [x] **Task 7 — Add standalone reference HTML**
  - [ ] Add self-contained artifact under `reference-html/overlays-feedback/`.
  - [ ] Update `reference-html/README.md` and relevant domain index.
  - **Verify:** open directly from disk; no dev server or external runtime.

- [ ] **Task 8 — Five-tier, accessibility, and regression verification**
  - [x] Add source-contract, runtime-syntax, reference-index, and inventory tests.
  - [ ] Re-run Actions on the latest PR head and reconcile against the base branch's existing failures.
  - [ ] Verify keyboard focus, dismissal, responsive layouts, five tiers and palette behavior in a browser.
  - [ ] Run `npm test` and browser checks at desktop and 390px.
  - [ ] Compare all six designs across five tiers and active A/B pairs.
  - [ ] Record source revision, screenshots, computed styles, and intentional behavior fixes.
  - **Verify:** all acceptance criteria met; ready for user review.

## Checkpoint — Ready for review

- [ ] All tests pass.
- [ ] Reference artifact and indexes are committed.
- [ ] Five-tier visual and interaction checks are complete.
- [ ] No unrelated control regressions.
- [ ] User review completed before merge.
