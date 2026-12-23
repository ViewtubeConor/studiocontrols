# Canonical Word Toggle Family

## Source authority

Ported from the Confirmed Primitive Library in ViewTube:

- `StudioWordToggle` (public alias of `Studiotoggle`)
- `StudioVerticalWordToggle`
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`
- `src/styles/studio-control-system.css`

This family is separate from the legacy Arrow Toggle, Side Toggle, Double Side Toggle and Bar Toggle family in `word-toggles.js`. Those existing controls remain unchanged.

## Horizontal Word Toggle

The horizontal family contains five canonical size tiers (Supreme 60, Standard 44, Compact 28, Mini 20, Micro 12) and four source-defined skins:

1. Solid — primary face and secondary indicator.
2. Color Swap — primary/secondary indicator color swap.
3. White Indicator.
4. Black Indicator.

Each specimen has independent boolean state, two word labels, a measured active-word handle, keyboard activation, change events and reduced-motion handling. Width is intrinsic to the two labels and padding.

## Vertical Word Toggle

The vertical family contains five canonical size tiers and four source-defined variants:

1. Primary / Secondary.
2. Black Fill.
3. Primary + White Handle.
4. White Fill.

Height is content-driven from the two stacked words. Width is intrinsic to the longest word plus horizontal padding. Each specimen owns independent state.

## Integration

- `word-toggle-controls.js` exports `window.StudioWordToggle` and `window.StudioVerticalWordToggle`.
- `word-toggle-controls.css` owns only these new family styles.
- `index.html` loads the stylesheet and script after the existing library styles and legacy value-toggle script.
- The existing legacy toggle family is not renamed, replaced, or modified.

## Verification

Run `npm test`. The dedicated `tests/word-toggle-family-port.test.mjs` checks family tiers, skins/variants, integration and interaction contracts.
