# StudioSlider family

The slider family is rebuilt against the final slider rules in `ViewtubeConor/Viewtube/docs/domains/studio-controls/libraryx 2.html` (the final catalog override, not the earlier pill-thumb draft).

## Reference implementation copied

- Outer shell: one global control-height tall, three-column grid with a full-height leading rail, center field and trailing value cell; left/right layouts omit the unused cell.
- Rail cells: exactly one global control height wide, secondary-color fill, black split divider.
- Trailing value: exactly one global control height wide with secondary fill; default text uses the global 50%-white mix and global text stroke, while focus uses the global active text and stroke colors. It inherits the complete global typography (family, size, weight, tracking, transform and line height) without a slider-specific scale override.
- Center inset: 18% of global control height on each side; field-rest fill and field-focus fill.
- Track: a filled primary-to-white horizontal gradient, with the active percentage supplied by the slider value; the visible track is two-thirds of the available center field, centered, and uses the global rounded-rectangle radius with an inset border using the exact global `--sc-stroke` width.
- Handle: tall rectangular primary-color thumb, 28% of global control height wide and 78% high, with the global border stroke, border color and radius.
- Native range input keeps keyboard, pointer, accessibility and change/commit behavior.

## Layouts

- Split Left: leading shared up/down action rail + center slider.
- Split Right: center slider + trailing shared up/down action rail.
- Double Split: leading shared up/down action rail + center slider + trailing numeric output cell.
- Double Split Reset: leading circular animated reset button + shared up/down action rail + center slider + trailing numeric output cell. Reset returns to the slider minimum and respects reduced-motion preferences.

The adjustment rail still reuses the unified `.sc-word-rail` and `.sc-side-action` controls; the slider has no duplicate action-button skin. The reset cell is a separate circular icon button with its own short spin animation.

## Verification

Regression tests assert the final HTML geometry, fill, thumb and output contracts. Full repository tests and browser rendering must be run before merge.
