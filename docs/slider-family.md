# StudioSlider family

The slider family is rebuilt against the final slider rules in `ViewtubeConor/Viewtube/docs/domains/studio-controls/libraryx 2.html` (the final catalog override, not the earlier pill-thumb draft).

## Reference implementation copied

- Outer shell: one global control-height tall, three-column grid with a full-height leading rail, center field and trailing value cell; left/right layouts omit the unused cell.
- Rail cells: exactly one global control height wide, secondary-color fill, black split divider.
- Trailing value: exactly one global control height wide; secondary fill; black text; 72% of the global control font size; -0.055em tracking; 1000 weight and .8 line height. It does not inherit the old white-mixed counter-number color or text stroke.
- Center inset: 18% of global control height on each side; field-rest fill and field-focus fill.
- Track: a filled primary-to-white horizontal gradient, with the active percentage supplied by the slider value; rounded track and inset global black stroke.
- Handle: square white thumb, width and height both max(14px, 38% of global control height), with no border and no shadow. This intentionally replaces the old tall rounded primary-color thumb.
- Native range input keeps keyboard, pointer, accessibility and change/commit behavior.

## Layouts

- Split Left: leading shared up/down action rail + center slider.
- Split Right: center slider + trailing shared up/down action rail.
- Double Split: leading shared up/down action rail + center slider + trailing numeric output cell.

The adjustment rail still reuses the unified `.sc-word-rail` and `.sc-side-action` controls; the slider has no duplicate action-button skin.

## Verification

Regression tests assert the final HTML geometry, fill, thumb and output contracts. Full repository tests and browser rendering must be run before merge.
