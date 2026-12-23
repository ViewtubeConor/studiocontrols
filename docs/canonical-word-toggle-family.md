# Canonical Word Toggle Family

## Source contract

This library port follows the production ViewTube implementations:

- `StudioWordToggle` / `Studiotoggle` and `StudioVerticalWordToggle` in `src/studio-ui/primitives/StudioControls.tsx`.
- Their geometry, text styling, color variants and focus rules in `src/styles/studio-control-system.css`.
- The standalone Studio Controls global size and color-pair tokens in `tokens.css`.

The X2 source is `docs/domains/studio-controls/libraryx 2.html`. Its original proportions and visual construction are reconciled with the production implementation in `src/studio-ui/primitives/StudioControls.tsx` and `src/styles/studio-control-system.css`.

## One specimen per primitive

The library renders exactly one horizontal and one vertical word toggle. Both use the currently selected GLOBAL SIZE tier. No 20- or 40-item variant matrix is rendered. Each specimen owns its own state.

## Global defaults vs. preserved design

Global Studio tokens supply the Inter family, 1000 weight, tracking, size-tier font/stroke/radius defaults where compatible, primary/secondary color pair, and focus outline behavior.

The X2 and ViewTube toggle designs remain authoritative for:

- Horizontal intrinsic two-word width, label padding, measured active-word handle width and inset ratios.
- Vertical content-driven height, two stacked word blocks, per-tier spacing, padding and handle inset.
- Variant-specific handle and face colors.
- Measured handle expansion/release animation and overlay behavior.

The vertical control intentionally does not collapse to the ordinary one-row 60/44/28/20/12px height lattice: it is a two-word content-driven stack.

## Motion contract

Both controls alternate the original motion sequence:

- Late Silk: 1,350 ms; reach phase ends at 70%; release begins at 84%.
- Velvet Release: 1,500 ms; reach phase ends at 58%; release begins at 72%.

The handle expands to the combined source/destination bounds, then releases to the measured destination word. The vertical control uses the original vertical expansion and color wipe; the horizontal control uses the original horizontal travel and its skin-specific blend/wipe behavior. Reduced-motion preference settles immediately. Resize and font readiness remeasure the handle.

## Integration

- `word-toggle-controls.js` exports `window.StudioWordToggle` and `window.StudioVerticalWordToggle`.
- `word-toggle-controls.css` contains isolated family styles.
- `index.html` loads both assets.
- The existing Arrow / Side / Double Side / Bar Toggle family remains unchanged.
- The existing GLOBAL SIZE selector updates both specimens.

## Verification

Run `npm test`. The dedicated `tests/word-toggle-family-port.test.mjs` checks source motion constants, measured geometry, global tier integration, one specimen per family, reduced-motion behavior and preservation of legacy toggles.
