# C5 — Stat Grid Composition

## Status
Implemented on the C5 feature branch. Automated contract tests are included; runtime and visual verification across all eight tiers remain pending.

## Purpose
A four-cell, full-width Kanban overview composition replacing the four stat tiles above the board. Each cell contains a square icon rail and a two-line value/label face. The four cells have independent pair zones.

## Immutable composition blueprint
- Composition ID: `StudioStatGrid` (C5).
- Immutable reference tier: **Standard**.
- Scaling policy: **preserve-ratios**.
- Composition layout: four equal columns at desktop widths, two columns on compact/tablet widths, and one column on very narrow screens.
- Outer perimeter, grid gaps, responsive reflow and grid allocation are composition-owned.
- Child geometry, typography, icon sizing and pair colors remain child/token-owned.

## Child origins and scaling
| Child | Original tier | Policy | Ownership |
|---|---|---|---|
| Stat cell shell | Standard | follow-base | Child geometry follows the active composition tier |
| Value | Compact | preserve-ratio | Typography resolves from immutable Compact origin |
| Label | Micro | preserve-ratio | Typography resolves from immutable Micro origin |
| Icon rail | Follows its stat cell | Child-owned | Canonical square rail and icon source |

All tier changes resolve from the immutable Standard composition blueprint and each child's original tier through the existing `StudioChecklistSizing` resolver. Never calculate from a previously resolved tier. Only canonical Studio tiers may be assigned.

## Default cells and pair zones
| Icon | Value | Label | Primary zone | Secondary zone |
|---|---:|---|---:|---:|
| Layers | 11 | Total cards | Cyan (7) | Coral (1) |
| Video | 6 | In production | Royal (8) | Orange (2) |
| Alert | 2 | Overdue | Rose (0) | Teal (6) |
| Badge check | 1 | Published | Green (5) | Pink (11) |

Pair colors are read from the existing `StudioSpectrumTag.VT_SPECTRUM_PALETTE_06` source; C5 does not create a second palette or local color table.

## Implementation contract
`StudioStatGrid.create({ stats })` creates a four-cell composition. Each stat requires an allowed icon, a non-empty value and label, and a palette zone from 0 through 11. The default specimen uses the four source-defined cells above.

## Ownership
- Composition structure and API: `stat-grid.js`
- Composition layout: `stat-grid.css`
- Canonical tiers and geometry: `tokens.css`
- Immutable child-tier resolver: `interactive-checklist-sizing.js`
- Canonical 12-color palette: `spectrum-tags.js`
- Library placement: Compositions → Stat Grid in `library-groups.js`
- Tests: `tests/stat-grid.test.mjs`

## Verification
- [x] Explicit Standard reference and preserve-ratios metadata.
- [x] Immutable Compact value and Micro label origins.
- [x] Canonical palette reuse and four source pair zones.
- [x] Composition registration and source-contract tests authored.
- [ ] Focused and full Node test suite run.
- [ ] Eight-tier reversible sizing and browser visual QA.
- [ ] Desktop, tablet and narrow-mobile layout review.
