# StudioSlider family

The slider family is rebuilt against the final slider rules in `ViewtubeConor/Viewtube/docs/domains/studio-controls/libraryx 2.html` (the final catalog override, not the earlier pill-thumb draft).

## Reference implementation copied

- Outer shell: one global control-height tall; Split Left uses a leading square split rail, center field and trailing wide value readout, while Split Right mirrors the readout and action-rail positions.
- Action rail cells: one divider-inclusive `--sc-split-rail-track` wide, with a canonical square `--sc-rail-size` face, secondary-color fill and black split divider.
- Trailing value readout: a deliberate 7:4 (1.75:1) Element geometry exception, with width `calc(var(--sc-height) * 1.75)` and height equal to the active global tier height. At Standard this is 77 × 44px. The width comfortably fits `100` without reducing typography. It uses the secondary fill; default text uses the global 50%-white mix and global text stroke, while focus uses the global active text and stroke colors. Font family, size, weight, tracking, transform, line height and text stroke all inherit the complete global tier defaults—no slider-specific typography scale.
- Center inset: 18% of global control height on each side; field-rest fill and field-focus fill.
- Track: a filled primary-to-white horizontal gradient, with the active percentage supplied by the slider value; the visible track is two-thirds of the available center field, centered, and uses the global rounded-rectangle radius with an inset border using the exact global `--sc-stroke` width.
- Handle: tall rectangular primary-color thumb, 28% of global control height wide and 78% high, with the global border stroke, border color and radius.
- Native range input keeps keyboard, pointer, accessibility and change/commit behavior.

## Reusable Elements

The two value sections are registered in the Elements intermodule as separate canonical Elements:

- **Slider Value Readout** (`slider-value-readout`) — read-only `<output>` created by `StudioSlider`; owner: `slider-controls.js` + `slider-geometry.css` + the shared slider typography rules in `studio-controls.css`.
- **Slider Input Value Readout** (`slider-value-input-readout`) — editable numeric input created by `StudioSliderInput`; owner: `slider-input-controls.js` + `studio-slider-input.css`, sharing the exact geometry contract from `slider-geometry.css`.

Both use the same tier-scaled 1.75:1 footprint and global typography. The Elements gallery composes the real production factories; it does not create a parallel readout implementation. All eight tiers are supported by the proportional width/height rule.

## Layouts

- Split Left: leading shared up/down action rail + center slider + trailing wide value readout.
- Split Right: leading wide value readout + center slider + trailing shared up/down action rail.
- Split Left Reset: leading circular animated reset action + shared up/down action rail + center slider + trailing wide value readout. Reset returns to the configured reset value and respects reduced-motion preferences.

The adjustment rail still reuses the unified `.sc-word-rail` and `.sc-side-action` controls; the slider has no duplicate action-button skin. The reset cell is a separate circular icon button with its own short spin animation.

## Verification

Regression tests assert the final HTML geometry, fill, thumb and output contracts. Full repository tests and browser rendering must be run before merge.
