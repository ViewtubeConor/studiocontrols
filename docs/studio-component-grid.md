# Studio Component Grid

A 2 x 2 composition of real Studio primitives, ported from ViewTube's `StudioComponentGrid` (`src/studio-ui/primitives/StudioComponentGrid.tsx`, `src/styles/studio-component-grid.css`, `src/styles/studio-component-grid-final-contract.css`).

## Ownership

- Grid CSS owns placement, the outer frame, single-stroke dividers and equal-height rows only. A black background plus stroke-sized gaps draws the frame and dividers between white cells.
- Primitive CSS keeps owning faces, rails, chevrons and interaction. Cells hold the library's own primitives, built by `app.js`, not demo copies.
- Corners are square inside the grid, and the grid draws no secondary focus ring.
- The grid follows the global size tier. Rows are one tier height tall. Because the grid owns the perimeter, rails inside it are full-height squares.

## Cell pickers

Four compact dropdowns under the grid choose the primitive for each cell (top-left, top-right, bottom-left, bottom-right):

| Option | Primitive |
|---|---|
| Empty | no control |
| Button, left, right, double | StudioSplitButton |
| Input, left | StudioTextInput (simple) |
| Dropdown, left | StudioDropdown |

Modules, text areas and other multi-row families are not offered because a grid row is exactly one tier tall.

## Files

- `studio-component-grid.css`: grid, cell and picker styles, plus tier tokens scoped to an element (`.sc-scope[data-size]`) so the grid and the compact pickers can sit at different tiers.
- `component-grid.js`: builds the grid and pickers, handles selection and keyboard control. It must load after `app.js`.
- `tests/component-grid.test.mjs`: source-contract tests.

ViewTube's grid supports 1-5 columns and 1-3 rows. This library page renders the 2 x 2 case; the CSS reads `--scg-cols` and `--scg-rows`.
