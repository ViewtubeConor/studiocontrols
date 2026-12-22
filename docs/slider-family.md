# StudioSlider family

## Canonical primitive
- **Component:** `StudioSlider`
- **Source:** `slider-controls.js`
- **Styles:** `studio-controls.css`
- **Catalog entry:** `08 / Sliders` in the standalone Confirmed Primitive Library.
- **Intended use:** bounded numeric or proportional values with direct range selection and optional step adjustment.

## Confirmed layouts
- **Slider Split Left:** decrement and increment controls share the left split rail; the range track and live value occupy the right field.
- **Slider Split Right:** mirrored layout; range track and value precede the right-side step rail.
- **Slider Double Split:** decrement and increment controls occupy independent left and right rails around the range field.

## Shared behavior
- Native accessible range input with keyboard support.
- Configurable `min`, `max`, `step`, initial `value`, and decimal `precision`.
- Values clamp to bounds and step buttons disable at the corresponding limit.
- `input` updates the value output and dispatches bubbling `sliderchange`; native `change` dispatches `slidercommit`.
- Programmatic `setValue(value)` and `getValue()` methods are exposed on each instance.
- Disabled state applies to the range and step buttons.
- Value formatting uses fixed decimal precision derived from the step/range unless explicitly supplied.

## Global design contract
All three layouts inherit the five global size tiers (Supreme, Standard, Compact, Mini, Micro), shared stroke/radius/rail geometry, primary/secondary palette, focus treatment, and reduced-motion preference. No slider-specific size or color palette is introduced.

## Migration
The unified family supersedes the former Left Word Slider and consolidates the former Double Split Slider behavior into the canonical Split Left layout. Split Right is its mirrored counterpart; Double Split remains the two-rail composition.
