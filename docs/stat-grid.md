# C5 — Stat Grid Badge Composition

## Status
Merged via PR #447. Four focused C5 source-contract tests passed in CI. Browser visual review and eight-tier runtime QA remain open.

## Classification
C5 is a **Badge composition**, not a general-purpose dashboard module. It arranges four coordinated informational badges in a responsive grid.

## Global badge inheritance
Each stat cell is a canonical Studio badge shell (`sc-control sc-button`) whose individual perimeter is suppressed inside the grid; the composition draws one outer frame and one shared separator between adjacent cells. The shell's height, border, radius, face and icon rail inherit from the selected global composition tier and shared badge/button foundation. The shell has an immutable Standard origin and follows the selected composition base.

The value and label preserve the source design's distinct immutable origins:
- Value: Compact origin, `preserve-ratio`.
- Label: Micro origin, `preserve-ratio`.

The global `applyTier` mechanism recalculates each text role from its immutable origin and the selected composition tier. Each role receives the complete canonical typography and text-stroke tokens for its resolved tier, including the global Text Format setting. Never derive a new tier from a previously resolved value. Do not add local font-size, weight, line-height, tracking, case, or stroke values.

## Composition blueprint
- Composition ID: `StudioStatGrid` (C5).
- Immutable reference tier: **Standard**.
- Scaling policy: **preserve-ratios**.
- Four equal columns at desktop widths, two columns at compact/tablet widths, and one column on very narrow screens.
- Composition owns grid allocation, its single outer perimeter, shared internal divider lines, and responsive reflow only. The grid has zero gap; child badges do not draw their own perimeters. Each non-final row uses the shared split-rail track (square inner face plus one divider); the final row uses the inner rail height because its lower divider is supplied by the composition perimeter. Each icon rail uses the shared split-rail track (square inner face plus one divider). Each internal divider is rendered once, with the final row and column sharing the outer composition edge.
- Child badge shells follow the composition base; child text roles retain their own immutable origins.

## Default badges and pair zones
| Icon | Value | Label | Primary zone | Secondary zone |
|---|---:|---|---:|---:|
| Layers | 11 | Total cards | Cyan (7) | Coral (1) |
| Video | 6 | In production | Royal (8) | Orange (2) |
| Alert | 2 | Overdue | Rose (0) | Teal (6) |
| Badge check | 1 | Published | Green (5) | Pink (11) |

All color values come from `StudioSpectrumTag.VT_SPECTRUM_PALETTE_06`; C5 defines no local palette.

## API
`StudioStatGrid.create({ stats, size })` creates the four-badge composition. Each stat requires an icon, value, label and palette zone (0–11). The caller may provide live values; the composition still enforces exactly four cells.

## Ownership
- Composition structure/API: `stat-grid.js`
- Composition layout: `stat-grid.css`
- Canonical badge shell and typography: `studio-controls.css`
- Global tier metrics and application: `tokens.css`, `interactive-checklist-sizing.js`, and `app.js`
- Canonical spectrum pair palette: `spectrum-tags.js`
- Canonical icon rails: `studio-rail-elements.js`
- Library placement: Badges → Stat Grid in `library-groups.js`
- Tests: `tests/stat-grid.test.mjs`

## Verification
- [x] Badge family classification and canonical badge shell.
- [x] Immutable Standard shell origin with follow-base behavior.
- [x] Immutable Compact value and Micro label origins with preserve-ratio resolution.
- [x] Canonical palette and icon rail reuse.
- [x] Responsive grid source and four focused source-contract tests passed in CI.
- [ ] Full repository suite: 48 existing failures remain; the recorded current-main baseline was 49.
- [ ] Eight-tier runtime sizing and browser visual QA.
- [ ] Desktop, tablet and narrow-mobile visual comparison against the pinned C5 source.
