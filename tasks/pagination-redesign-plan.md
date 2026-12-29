# Studio Pagination — New Design Plan

**Status:** Implementation created on `feat/studio-pagination-composition-mainline-2026-12-29`; automated and browser verification pending.  
**Date:** 2026-12-29  
**Implementation baseline:** The old Pagination implementation has been removed from `main`; the new implementation is built on current `main`.  
**Scope:** A new, source-led Pagination composition built from the canonical Studio rail elements and segmented-button design language.

## 1. Design intent

Build Pagination as one continuous, horizontal segmented-style control group. It should look and behave like a native Studio Controls composition: one shared outer perimeter, consistent square navigation faces, globally sized page-number typography, canonical dividers, and explicit current/pressed states.

This is a new design. Do not restore or copy the previous `pagination-controls.js`, `pagination-controls.css`, tests, plan, or reference HTML. Reuse only the existing canonical donor systems identified below.

## 2. Target anatomy

The normal middle-page arrangement is:

`[ first « ] [ previous ‹ ] [ 1 ] [ … ] [ 49 ] [ 50 ] [ 51 ] [ … ] [ 99 ] [ next › ] [ last » ]`

- **First page:** new square double-left-chevron button.
- **Previous page:** existing single-left-chevron rail button.
- **Page numbers:** one or more square page-number faces using the global typography contract.
- **Ellipsis:** noninteractive separator, never a button and never keyboard-focusable.
- **Next page:** existing single-right-chevron rail button.
- **Last page:** new square double-right-chevron button.

The group remains one horizontal row. Do not wrap it into multiple rows. On narrow containers, preserve control dimensions and use a horizontal overflow treatment rather than shrinking or distorting the buttons.

## 3. Canonical visual contract

### 3.1 Shared segmented shell

- Use the existing segmented-button group as the structural/visual donor for the continuous segmented face system.
- Maintain one shared outer black perimeter around the entire composition; do not create individually outlined nested buttons.
- Use the canonical border, stroke, radius, height, divider and rail-size tokens.
- All navigation buttons and page faces align to the same selected global tier.
- Keep the group at the selected global tier; do not invent a Pagination-only size ladder or hardcoded pixel dimensions.
- Use the existing eight tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic.

### 3.2 Page-number typography

Page-number labels must inherit the global text defaults directly. Use the canonical font family, font size, weight, line height, tracking, case, text stroke and alignment tokens. Do not hardcode a font size, weight, uppercase rule, text stroke, or per-tier number scale in Pagination CSS.

Numbers are centered in their faces. The current page is identified semantically with `aria-current="page"` and visually with the Secondary fill.

### 3.3 Fill and interaction states

- **Resting page numbers:** Primary fill, black text.
- **Current page:** Secondary fill, black text; this is a persistent selected state.
- **Resting chevron buttons:** Primary fill, black glyph.
- **Chevron pressed/held:** Secondary fill for the entire square button section while the pointer or activation is held; return to Primary immediately on release, cancellation or loss of pointer capture.
- **Chevron keyboard activation:** provide an equivalent visible pressed state during native keyboard activation where supported.
- **Hover:** do not introduce a persistent Secondary hover fill. The requested Secondary treatment is for click/hold, not merely pointer hover.
- **Focus:** use the canonical global focus outline and Secondary focus color; do not substitute a custom glow or local focus token.
- **Disabled boundary actions:** use the canonical disabled rail foreground treatment; do not dim the entire button with opacity.

Pressed state must be applied to the complete button face, not only to the SVG glyph. Pointer state must be cleared on `pointerup`, `pointercancel` and `lostpointercapture`; native `:active` remains the CSS fallback. Do not let a held state remain stuck after a touch interruption or pointer leaves the control.

### 3.4 First/last double-chevron elements

Create two new directional rail-button variants for this composition:

- `double-chevron-left` — two left-facing chevrons, centered as one glyph for First page.
- `double-chevron-right` — two right-facing chevrons, centered as one glyph for Last page.

Design rules:

- Both are square, 1:1 rail buttons using the same face dimensions, perimeter, divider, radius and focus treatment as the existing directional rail buttons.
- Reuse the canonical chevron path proportions, stroke tokens, currentColor behavior and icon alignment.
- Draw both chevrons within one centered SVG/viewBox; do not use a text glyph such as « or » as the production icon.
- Keep spacing between the two chevrons optically even and ensure neither line touches the other or the outer border at any of the eight tiers.
- Add these as additive variants to the canonical Rail Elements API/catalog. Do not change existing left, right, up or down chevron geometry or behavior.
- The new variants must use the same Primary-rest / Secondary-pressed interaction contract as the single chevrons.

The implementation exposes a canonical double-chevron renderer/button factory through `StudioRailElements`, with direction validation, accessible labels, disabled support and no duplicated local rail geometry in Pagination.

## 4. Dynamic page-number window

Keep the outer first/previous/next/last controls fixed. The middle page-number sequence adapts to the current page and total:

- If total pages are 0, render a clear empty state and no enabled navigation actions.
- If total pages are 1–7, show every page number with no ellipses.
- Near the beginning, show pages 1–4, one ellipsis, and the final page.
- In the middle, show page 1, an ellipsis, current − 1 / current / current + 1, another ellipsis, and the final page.
- Near the end, show page 1, one ellipsis, and the final four pages.
- Never render duplicate page numbers, adjacent ellipses, an ellipsis where the gap is exactly one page, or an ellipsis as an interactive control.
- Clamp requested page values to the valid range. Normalize numeric inputs safely and handle invalid, negative, fractional and non-finite values deterministically.
- Do not create a page-number face for a page outside the current computed window.

The page-window helper must be pure and independently testable. Keep window calculation separate from DOM rendering and navigation state.

## 5. Donor/source strategy

Use existing code as donors, not as a template to clone wholesale:

| Source | Reuse |
|---|---|
| `segmented-controls.js` | Segment markup conventions, selected-value synchronization, event delegation and native button semantics. Adapt to one current page; do not copy the responsive row-packing algorithm because Pagination must remain one row. |
| Segmented Button Group styling in the current shared stylesheet | Shared outer shell, segment faces, dividers, selected face treatment and global text-token consumption. Inspect the active selectors at implementation time; do not invent a second segmented styling authority. |
| Segmented Icon Button Group | Icon-face alignment, glyph centering and button anatomy for the four navigation controls. Do not reuse its content/category icon set. |
| `StudioRailElements.chevronSvg` / `createChevronRail` | Canonical left/right chevron paths, stroke, sizing and rail button behavior for Previous and Next. Prefer the existing factory when its wrapper anatomy fits; otherwise consume the canonical SVG renderer and retain the same token/state contract. |
| `tokens.css` | The sole executable authority for global typography, eight size tiers, rail size, split track, border, focus, primary and secondary palette roles. |
| `element-chevron-rail-system.md` | Normative rail anatomy, geometry, disabled treatment and element ownership. |

Do not duplicate the left/right chevron path, token values, focus rules, or square-rail geometry inside Pagination. Any required double-chevron addition belongs to the canonical Rail Elements owner.

## 6. Interaction and accessibility contract

- Use native `button type="button"` elements for First, Previous, each visible page, Next and Last.
- Use a `nav` landmark with an accessible Pagination label.
- Give each action a clear accessible name: First page, Previous page, Page N, Next page and Last page.
- Mark only the current number with `aria-current="page"`. Do not use `aria-pressed` as a substitute for current-page semantics.
- Ellipses are decorative/noninteractive separators with no tab stop.
- Disable First and Previous on page 1; disable Next and Last on the final page. For zero pages, disable all actions or render the agreed empty state without actionable controls.
- Keyboard users must be able to reach and activate every visible action. Preserve focus on the equivalent action after a page update; if the focused page disappears from the recomputed window, move focus to the newly current page.
- Dispatch one documented page-change event after a real page change, with current page and total pages in its detail. Do not dispatch for a no-op or invalid unchanged request.
- Keep focus indication distinct from persistent selected fill and transient pressed fill.
- Respect `prefers-reduced-motion`; no required animation is part of this design.

## 7. Proposed implementation files

Create new files rather than restoring the removed names:

- `studio-pagination.js` — pure page-window logic, renderer, state/event handling and specimen registration.
- `studio-pagination.css` — composition-only layout/state selectors consuming canonical tokens and shared element classes.
- `tests/studio-pagination.test.mjs` — pure algorithm, markup, semantics, boundary and state-contract tests.
- `reference-html/buttons/studio-pagination-control-v2.html` — standalone, self-contained design reference with working page changes, edge states and tier previews.
- `docs/studio-pagination.md` — component anatomy, API, event contract, donor ownership and QA rules.
- Update `index.html`, `library-groups.js`, `README.md`, `reference-html/README.md` and `reference-html/buttons/README.md` only after the removal PR is merged and the new source/reference files exist.

The new Pagination composition belongs in **Buttons** as a composition built from button and rail elements. Its double-chevron controls also appear in **Elements → Rail Elements** because those are reusable rail variants. Do not create a duplicate Pagination specimen in the Elements inventory.

## 8. Verification plan

### Automated tests
1. Page-window outputs for zero, one, seven, eight, beginning, middle, end and very large totals.
2. No duplicate pages, adjacent ellipses, out-of-range values or missing required endpoints.
3. Invalid, fractional, negative, null-like and non-finite input normalization.
4. Correct first/previous/next/last destination and disabled boundaries.
5. Correct current-page `aria-current`, labels, nav landmark and noninteractive ellipses.
6. One page-change event per real change; none for no-op or invalid unchanged requests.
7. Focus retention when the page window is recomputed.
8. Double-chevron left/right direction, shared SVG geometry tokens, accessible labels and disabled support.
9. CSS source-contract checks proving page text uses global typography tokens and selected/pressed fills use `--sc-secondary`.
10. Pressed-state cleanup for pointerup, pointercancel and lostpointercapture.

### Visual and manual QA
- Preview all eight global tiers.
- Verify the number glyphs inherit global typography without custom per-tier overrides.
- Check current-page fill and all four chevron controls at rest, click, sustained hold, release and disabled boundaries.
- Test mouse, touch and keyboard activation.
- Test first page, last page, compact totals, beginning, middle and end windows.
- Test narrow containers and horizontal overflow without wrapping or squashing.
- Verify the shared perimeter and all dividers are single, aligned strokes.
- Check reduced-motion behavior and focus contrast.

## 9. Scope boundaries

- This plan does not implement the component or alter any production code.
- Do not edit `tasks/plan.md` or `tasks/todo.md`; those belong to Studio Overlays & Feedback.
- Do not merge, close, or modify PR #387 as part of Pagination design work.
- Do not restore the old Pagination files from PR #384.
- Do not add a second global typography, color, focus, rail or size-token system.
- Do not redesign the existing single-chevron elements; only add the double-chevron variants.
- Implementation starts only after PR #387 has removed the previous component from `main`.
