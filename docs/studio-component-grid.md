# Studio Component Grid

A 2-column composition of real Studio primitives, 2 or 3 rows tall, ported from ViewTube's `StudioComponentGrid` (`src/studio-ui/primitives/StudioComponentGrid.tsx`, `src/styles/studio-component-grid.css`, `src/styles/studio-component-grid-final-contract.css`).

## Ownership

- Grid CSS owns placement, the outer frame, single-stroke dividers and equal-height rows only. A black background plus stroke-sized gaps draws the frame and dividers between white cells.
- Primitive CSS keeps owning faces, rails, chevrons and interaction. Cells hold the library's own primitives, not demo copies.
- Corners are square inside the grid, and the grid draws no secondary focus ring.
- The grid follows the global size tier. Rows are one tier height tall. Because the grid owns the perimeter, rails inside it are full-height squares.

## Layout controls

Compact dropdowns under the grid set the layout:

- **Grid rows:** 2 rows or 3 rows.
- **Row 1, row 2, row 3 cells:** two half cells, or one full cell. A full cell spans both columns (`grid-column: 1 / -1`, as ViewTube's `StudioComponentGridRow` does). The third row control only shows with 3 rows.

Each cell keeps its primitive choice when a row is switched between full and half, so switching back restores the right-hand cell.

## Cell pickers

One compact dropdown per cell, grouped by row, chooses its primitive:

| Option | Primitive |
|---|---|
| Empty | no control |
| Button (none, left, right, double) | StudioSplitButton |
| Input (none, left) | StudioTextInput (simple) |
| Dropdown (none, left) | StudioDropdown |
| Slider (left, right, left reset) | StudioSlider |
| Word (left side, right side, arrow, double side, labeled double) | word toggles |
| Counter (left side, right side, arrow, double side, labeled double) | number counters |
| Bar toggle | bar toggle |

Modules, text areas and other multi-row families are not offered because a grid row is exactly one tier tall.

## Files

- `studio-component-grid.css`: grid, cell, layout-control and picker styles, plus tier tokens scoped to an element (`.sc-scope[data-size]`) so the grid and the compact controls can sit at different tiers.
- `component-grid.js`: builds the grid and controls and handles selection and keyboard control. It must load after `app.js`, `word-toggles.js`, `number-controls.js` and `slider-controls.js`.
- `word-toggles.js` exports `window.StudioWordToggles` (word controls, double side toggles, bar toggle). `number-controls.js` exports `window.StudioNumberControls`. `slider-controls.js` already exported `window.StudioSlider`.
- `tests/component-grid.test.mjs`: source-contract tests.
