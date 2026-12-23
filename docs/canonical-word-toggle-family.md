# Canonical Word Toggle Family

## Source authority

This standalone implementation is a fidelity port of the X2 HTML design at `ViewtubeConor/Viewtube/docs/domains/studio-controls/libraryx 2.html` and the production primitives in:

- `src/studio-ui/primitives/StudioControls.tsx` — `Studiotoggle` / `StudioWordToggle` and `StudioVerticalWordToggle`
- `src/styles/studio-control-system.css` — original handle geometry, typography, color variants and focus treatment
- `src/studio-ui/tokens.ts` — global size, type, spacing and focus contracts

## Library presentation

The library displays exactly one live horizontal Word Toggle and one live Vertical Word Toggle. Both begin at Standard and follow the single Global Size selector. The page does not render a matrix of size/skin/variant specimens. The legacy Arrow, Side, Double Side and Bar Toggle family remains separate and unchanged.

- Horizontal default: OFF / ON, Solid skin.
- Vertical default: WRITE / CREATE, Primary / Secondary variant.
- Both have independent state.

## Shared system defaults

The controls consume the Studio global palette pair, Inter font family, 1000 weight, uppercase casing, zero tracking, size-tier font/stroke/radius tokens, border color, focus color/width, and reduced-motion preference. The horizontal 0.86 line-height and the vertical 1.0 line-height are retained from their original source designs. Vertical height remains content-driven.

The global selector supports Titanic 92, Macro 76, Supreme 60, Standard 44, Medium 36, Compact 28, Mini 20 and Micro 12. The original source's specific vertical compact/mini/micro geometry remains an explicit family exception.

## Original motion retained

Both controls measure the active word block from the rendered DOM and move the handle through the original expand-and-release path. Motion alternates in two-click pairs:

- Late Silk: 1,350 ms; reach completes at 70%; release begins at 84%.
- Velvet Release: 1,500 ms; reach completes at 58%; release begins at 72%; the destination color wipes across the expanded handle during the release.

Horizontal handle width remains derived from the selected word's measured width, the original size-specific inset, and the source minimum-width ratio (0.272727 × size). Vertical handle height follows the exact measured word-block height; its horizontal inset is size-specific. Original vertical color variants remain available through the primitive factory: Primary / Secondary, Black Fill, Primary + White Handle, and White Fill.

Reduced motion settles immediately. Resize/font changes remeasure the handle without changing its proportions.

## Integration and verification

- `word-toggle-controls.js` exports `window.StudioWordToggle` and `window.StudioVerticalWordToggle`.
- `word-toggle-controls.css` uses the shared Studio tokens while retaining source-specific word-toggle geometry.
- `index.html` loads the family after the existing app and legacy toggle scripts.
- `tests/word-toggle-family-port.test.mjs` checks one specimen per family, global-tier propagation, source handle measurements, timing constants, variants and integration.
