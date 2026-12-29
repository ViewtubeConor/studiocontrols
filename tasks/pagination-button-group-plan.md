# Pagination Button Group — Implementation Plan

**Repository:** `ViewtubeConor/studiocontrols`  
**Branch:** `feat/pagination-button-group-2026-12-28`  
**Status:** Implementation in progress; test suite and review verification pending.

## Goal

Add `StudioPagination`, a reusable pagination button-group composition in the existing **Buttons** inventory group. Keep this work isolated from the active Studio Overlays & Feedback plan and task list.

## Architecture

- Reuse the library's canonical Studio global tokens for height, inner rail height, stroke, border, focus, typography, and primary/secondary pair colors.
- Keep square first/previous/next/last navigation controls.
- Render page numbers as selectable buttons, with the current page exposed through `aria-current="page"`.
- Render ellipses as non-interactive spans, never buttons.
- Use a dynamic page window: all page numbers for ranges of seven or fewer; a four-page leading window near the beginning; a four-page trailing window near the end; otherwise first page, ellipsis, three consecutive pages centered on the current page, ellipsis, last page.
- Clamp the current page to the valid range and handle empty totals without emitting invalid controls.
- Preserve a small public API: `getPageItems`, `createPaginationMarkup`, and `setPage`. Emit `studio-page-change` with `{ page, totalPages }` after interaction.
- The standalone reference is design evidence, not a substitute for the production specimen or tests.

## Task list

### 1. Contract and tests
- [x] Create focused behavior tests before implementation.
- [x] Cover compact ranges, beginning, middle, end, invalid inputs, uniqueness, and accessible markup.
- [ ] Execute tests against the feature branch and fix any failures.

### 2. Production implementation
- [x] Add pagination logic and reusable markup.
- [x] Add global-token-driven CSS.
- [x] Add interactive library specimen in the direct-primitives host.
- [x] Register stylesheet and script in `index.html`.
- [x] Inventory under Buttons in `library-groups.js`.

### 3. Reference and documentation
- [x] Add self-contained HTML under `reference-html/buttons/`.
- [x] Update root reference index and Buttons domain index.
- [x] Document component contract and integration.
- [ ] Verify reference behavior and responsive overflow.

### 4. Verification and handoff
- [ ] Run `npm test` and confirm pagination tests plus existing suite.
- [ ] Verify all eight canonical global tiers in the production library.
- [ ] Verify A/B palette, focus, disabled, selected and border geometry.
- [ ] Verify first/previous disabled on first page and next/last disabled on last page.
- [ ] Verify keyboard operation, accessible names and screen-reader current-page announcement.
- [ ] Review diff for unrelated changes and preserve the Overlays plan untouched.
- [ ] Open a PR against `main`; do not merge without user review.

## Acceptance criteria

- Pagination appears exactly once in Buttons.
- Navigation actions always clamp to valid pages.
- No duplicate page numbers, invalid page numbers, or unnecessary ellipses.
- Ellipsis is not focusable or clickable.
- Current page remains visible and semantically selected.
- Navigation boundaries are correctly disabled.
- Geometry and appearance derive from shared Studio tokens; no duplicated tier table in production CSS.
- Component is responsive and usable at narrow widths without compressing square controls.
- Existing library tests and unrelated primitive families remain unaffected.
