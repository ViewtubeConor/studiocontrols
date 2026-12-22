# StudioSlider family

## Canonical primitive
- **Component:** `StudioSlider`
- **Implementation:** `slider-controls.js`
- **Styles:** `studio-controls.css`
- **Catalog entry:** `08 / Sliders` in the standalone Confirmed Primitive Library.
- **Intended use:** bounded numeric or proportional values with direct range selection and step adjustment.

## Source fidelity
The slider's center track and handle are copied from the middle control in the ViewTube library reference:
`ViewtubeConor/Viewtube/docs/domains/studio-controls/libraryx 2.html` — `.vt-complete-catalog .vt-catalog-slider`.

The vertical adjustment button markup follows `ViewtubeConor/Viewtube/src/studio-ui/primitives/StudioValueToggles.tsx`; the standalone implementation reuses the shared `.sc-word-rail` and `.sc-side-action` styles already used by Word Toggles and Number Counters. Their shared CSS source is `ViewtubeConor/Viewtube/src/styles/studio-control-system.css`. There is no separate slider-only chevron button skin.

## Confirmed layouts
- **Slider Split Left:** shared stacked up/down chevron rail on the left; range field on the right.
- **Slider Split Right:** mirrored layout; range field on the left and shared stacked up/down chevron rail on the right.
- **Slider Double Split:** shared stacked up/down chevron rail on the left, the exact library center track, and a numeric readout rail on the right.

## Middle track and handle
- Track height: 20% of the selected global control height.
- Range input hit area: 58% of the selected global control height.
- Thumb width: 28% of the selected global control height.
- Thumb height: 78% of the selected global control height.
- Thumb: primary-pair fill, black global stroke, inherited control radius.
- Track: secondary-pair mixed 62% with white, black global stroke, pill-shaped track.
- Center field: shared default field fill at rest and shared focus field fill while focused.

## Shared behavior and focus
- Native accessible range input with keyboard support.
- Configurable `min`, `max`, `step`, initial `value`, and decimal `precision`.
- Values clamp to bounds and snap to a min-anchored step grid.
- Up/down chevrons use the shared Word Toggle / Counter action styles, including press animation and press-and-hold repeat.
- `input` dispatches bubbling `sliderchange`; native `change` dispatches `slidercommit`.
- Programmatic `setValue(value)` and `getValue()` methods are exposed on each instance.
- The global secondary-pair focus outline uses the selected tier's focus width and zero offset.
- The right readout uses the shared counter-number default treatment (50% white mixed with its secondary value-area fill) and turns black during focus/interaction.
- Disabled states and reduced-motion preferences are respected.

## Global design contract
All three layouts inherit the five global size tiers (Supreme, Standard, Compact, Mini, Micro), shared split geometry, primary/secondary palette, and focus tokens. No independent slider palette or chevron design is introduced.

## Migration
The unified family supersedes the former Left Word Slider. Split Left and Split Right are mirrored layouts of the canonical primitive; Double Split pairs the left adjustment rail with the right-side value readout.
