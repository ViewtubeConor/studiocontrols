# Studio Pagination Composition

**Status:** Implemented on `feat/studio-pagination-composition-2026-12-29`; pending review and runtime verification.

## Placement
The Pagination Button Group is a Composition in **Buttons**. It is not a standalone Element. Its First/Last actions reuse the canonical Double Chevron Rail Button Elements in Elements → Rail Elements. Previous/Next reuse the canonical single-chevron rail factory.

## Anatomy
One continuous horizontal segmented shell: First, Previous, dynamic page window, Next, Last. The ellipsis is a noninteractive separator. The current page uses `aria-current="page"` and persistent Secondary fill. Chevron faces use Secondary fill only while pressed/held.

## API
`StudioPagination.create({ totalPages, currentPage, onChange, label, size })` returns a native `nav` element. The returned element exposes `setPage(page)`, `setTotalPages(total)`, `getPage()`, `getTotalPages()` and `render()`.

A bubbling `pagechange` CustomEvent is emitted only when the page changes. Its detail is `{ page, totalPages }`.

## Page window
- 0 pages: no page numbers; all navigation actions disabled.
- 1–7 pages: all pages.
- Beginning: pages 1–4, ellipsis, final page.
- Middle: first page, ellipsis, current ±1, ellipsis, final page.
- End: first page, ellipsis, final four pages.

Invalid values are normalized and page requests are clamped. The group never wraps; narrow containers scroll horizontally.

## Styling ownership
The composition consumes global tokens for tier height, rail geometry, typography, stroke, radius, palette and focus. It does not define a local font-size ladder. Page faces and navigation controls share the segmented shell and divider system.

## Verification
Run `npm test`. Browser QA must cover all eight tiers, first/middle/end/compact/zero-page states, keyboard and pointer interaction, disabled boundaries, focus continuity, and narrow-width overflow.
