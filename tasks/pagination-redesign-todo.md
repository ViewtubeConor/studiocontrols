# Studio Pagination — New Design Todo

**Status:** Implementation files and standalone HTML reference have been created on `feat/studio-pagination-composition-2026-12-29`; verification remains pending.  
**Plan:** [pagination-redesign-plan.md](./pagination-redesign-plan.md)  
**Removal prerequisite:** PR #387 must merge before implementation begins.

## Phase 1 — Source and design contract
- [x] Confirm the old Pagination implementation was removed from `main` before the new component branch was created.
- [ ] Re-read the current `tokens.css`, shared segmented-control styles, `segmented-controls.js`, `studio-rail-elements.js` and `studio-rail-elements.css`.
- [ ] Confirm the exact active segmented selectors and avoid introducing duplicate styling authority.
- [ ] Finalize the First/Previous/Page numbers/Ellipses/Next/Last anatomy.
- [ ] Specify the double-chevron SVG proportions and API as additive Rail Elements variants.
- [ ] Confirm the Primary-rest / Secondary-current / Secondary-pressed state table.

## Phase 2 — Canonical double-chevron rail elements
- [x] Add left/right double-chevron rendering to `StudioRailElements`.
- [x] Expose accessible First page / Last page button factories.
- [ ] Reuse canonical rail dimensions, strokes, focus and disabled treatment.
- [x] Add the two variants to the Elements → Rail Elements specimen/catalog.
- [ ] Add focused tests for direction, glyph bounds, tier sizing, labels and disabled state.
- [ ] Verify existing single-direction chevron controls are unchanged.

## Phase 3 — Pagination composition
- [x] Implement pure page-window calculation in `studio-pagination.js`.
- [x] Implement a single-row segmented-style shell with one shared outer border.
- [x] Compose first/last from the new double-chevron rail variants.
- [x] Compose previous/next from canonical single-chevron rail variants.
- [x] Render page-number buttons using global typography tokens only.
- [x] Render ellipses as noninteractive separators.
- [x] Apply Secondary fill to the current page.
- [x] Apply Secondary fill to the entire chevron button face only while pressed/held; clear state on every release/cancel/lost-capture path.
- [x] Implement boundary disabling, keyboard activation, focus retention and the page-change event.
- [x] Handle zero pages and invalid page inputs deterministically.

## Phase 4 — Reference and inventory
- [x] Create `reference-html/buttons/studio-pagination-control-v2.html` as a standalone working reference.
- [ ] Demonstrate first, middle, last, compact and zero-page states.
- [ ] Demonstrate all eight global size tiers and current/pressed/disabled states.
- [x] Add the reference to `reference-html/README.md`.
- [x] Add Pagination to the Buttons inventory once, with no duplicate Elements specimen.
- [x] Add the double-chevron variants to Elements → Rail Elements.
- [x] Add `docs/studio-pagination.md` and update the root README/index loading only after source files exist.

## Phase 5 — Verification and handoff
- [x] Add pure algorithm and DOM/source-contract tests.
- [ ] Run the complete repository test suite.
- [ ] Run all relevant CI checks.
- [ ] Verify mouse, touch, keyboard, focus, disabled, reduced-motion and narrow-width behavior.
- [ ] Confirm no Pagination files from the previous design were restored.
- [ ] Confirm Studio Overlays & Feedback plan/todo files were not changed.
- [ ] Submit implementation on its own feature branch and PR; do not merge without explicit approval.
