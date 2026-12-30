# StudioSpectrumTag — alphabetical spectrum

## Source contract

Ported from the production ViewTube implementation:

- Component source: `src/studio-ui/primitives/StudioControls.tsx`
- Color resolver and palette: `src/styles/toolboxPalette.ts`
- Tag stylesheet: `src/styles/studio-control-system.css`
- Consumer reference: `src/components/subtoolbox/VaultAssetModule.tsx`

The standalone library is vanilla JavaScript, so this implementation preserves the source behavior and DOM contract without adding React or importing the ViewTube runtime.

## Geometry exception

This is a named Vault metadata-tag exception, not part of the generic five-tier control ladder.

| Property | Default | Expanded |
| --- | ---: | ---: |
| Height | 16px | 20px |
| Border | 2px | 2px |
| Radius | 4px | 5px |
| Type | 10px | 16px |
| Weight | 900 | 900 |
| Fill | Spectrum color mixed 35% with white | Same |
| Tracking | 0 | 0 |

The border is a 50/50 mix of the spectrum text color and its 35%-white fill. Selected tags use the full spectrum color as the fill, black text, and no transform, shadow, or glow.

Static tags render as `span` elements so they can safely sit inside another interactive control. Interactive tags render as native `button` elements with `aria-pressed`.

## Alphabetical color identity

The resolver is a direct port of `resolveAlphabeticalSpectrumPosition` and `getAlphabeticalSpectrumColor`:

1. Trim and uppercase the identity key.
2. Extract A–Z letters. Empty/non-letter identities resolve to the first stop.
3. Convert the first letter and suffix into a continuous normalized alphabetic position. Suffix characters subdivide each letter interval in base 27 (A–Z plus the string terminator).
4. Map that position across the 12-stop ViewTube spectrum with per-channel RGB interpolation.

This means two labels between palette stops receive smoothly interpolated colors; color is deterministic and independent of the global primary/secondary pair. `spectrumKey` can keep a stable color when the visible label contains an action prefix or suffix.

## Files

- `spectrum-tags.js` — palette, alphabetical resolver, tag markup, and interactive specimen.
- `spectrum-tags.css` — donor geometry and isolated specimen layout.
- `tests/spectrum-tags.test.mjs` — palette, interpolation, markup, accessibility, and geometry contracts.

## Library specimens

The direct primitive catalog presents the complete 50-label alphabetical set twice:

- **16px default** — the original dense metadata bracket.
- **20px expanded** — the ViewTube expanded bracket, using 20px height, 16px type, 2px border, 5px radius, and 4px horizontal padding.

Both rows use the same normalized label and spectrum identity, the same 12-color interpolation, and the same independent selectable state. Selecting a tag fills it with its full spectrum color and switches the text to black; toggling it off restores the 35%-white tint. The 20px version is a named Spectrum Tag size variant, not the global Mini tier applied to a generic badge.
