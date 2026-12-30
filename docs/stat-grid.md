# C5 — Stat Grid Badge Composition

## Status
Implemented on the C5 feature branch. Four focused C5 contract tests pass in CI. Browser review and all-tier visual verification remain open.

## Classification
C5 is a **Badge composition**, not a general-purpose dashboard module. It is a responsive arrangement of four coordinated informational stat badges.

## Global badge inheritance
Each stat cell is a canonical Studio badge shell (\`sc-control sc-button\`). Its height, font size, weight, line height, case, tracking, text stroke, perimeter, radius, face and icon sizing inherit from the selected global size tier and shared badge/button foundation. No child-specific font scaling, height, stroke, radius or typography values are allowed.

The value and label are two text roles inside one badge. Both inherit the same global tier typography and the active global Text Format setting. The component may arrange the roles vertically but must not independently shrink or restyle either role.

## Composition blueprint
- Composition ID: \`StudioStatGrid\` (C5).
- Immutable reference tier: **Standard**.
- Scaling policy: **preserve-ratios**.
- Four equal columns at desktop widths, two columns on compact/tablet widths, and one column on very narrow screens.
- Composition owns grid allocation, gaps, perimeter, and responsive reflow only.
- Each child stat badge shell has immutable Standard origin and `follow-base` scaling.\n- The value has immutable Compact origin; the label has immutable Micro origin. Both use `preserve-ratio` scaling.\n- All scaling is recalculated from immutable origins by the global `applyTier` mechanism; never calculate from a previously resolved value.

## Default badges and pair zones
| Icon | Value | Label | Primary zone | Secondary zone |
|---|---:|---|---:|---:|
| Layers | 11 | Total cards | Cyan (7) | Coral (1) |
| Video | 6 | In production | Royal (8) | Orange (2) |
| Alert | 2 | Overdue | Rose (0) | Teal (6) |
| Badge check | 1 | Published | Green (5) | Pink (11) |

All color values come from \`StudioSpectrumTag.VT_SPECTRUM_PALETTE_06\`; C5 defines no local palette.

## Ownership
- Composition structure/API: \`stat-grid.js\`
- Composition layout: \`stat-grid.css\`
- Canonical badge shell and typography: \`studio-controls.css\`
- Global tier metrics: \`tokens.css\`
- Canonical spectrum pair palette: \`spectrum-tags.js\`
- Canonical icon rails: \`studio-rail-elements.js\`
- Library placement: Badges → Stat Grid in \`library-groups.js\`
- Tests: \`tests/stat-grid.test.mjs\`

## Verification
- [x] Badge family classification and global typography inheritance.
- [x] Immutable Standard composition and badge-shell origins.\n- [x] Immutable Compact value and Micro label origins with preserve-ratio resolution.
- [x] Canonical palette and icon rail reuse.
- [x] Responsive grid source and focused tests authored.
- [x] Four focused C5 source-contract tests pass in CI.\n- [ ] Full repository suite: 48 existing failures remain (current-main baseline was 49).
- [ ] Eight-tier reversible sizing and browser visual QA.
- [ ] Desktop, tablet and narrow-mobile layout review.
