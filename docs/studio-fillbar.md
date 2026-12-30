# StudioFillBar

**Primitive family:** StudioFillBar  
**Primary inventory:** Buttons → Studio Fill Bar  
**Foundation:** the canonical StudioSplitButton outer shell, split rails, focus behavior and global eight-tier tokens.

## Anatomy

StudioFillBar replaces the center text face of StudioSplitButton with a progress track. The track has no internal divider: its left fill is 100% `var(--sc-primary)`, and its unfilled right side is `var(--sc-primary)` at 25% opacity. The outer perimeter and any split-rail boundaries continue to inherit the shared Studio split-button geometry.

Every specimen starts at 50%. Activating a standard specimen resets it to empty and transitions the fill to 100% over 3000ms. The progress track exposes `role="progressbar"`, minimum, maximum and current values.

## Variants

| Variant | Anatomy |
|---|---|
| Standard | One uninterrupted progress track; no rails. |
| Double Split | Chart icon rail on the left; slider/counter-style percentage value rail on the right. |
| Reverse Double Split | Percentage value rail on the left; distinct layers icon rail on the right. |
| Split Left | Download icon rail on the left; progress track to its right. |
| Split Right | Progress track on the left; check icon rail on the right. |
| Download | Download icon rail on the left; DOWNLOAD label overlays the progress track. On activation, the label becomes DOWNLOADING… while the fill animates, then DOWNLOADED at completion. |

The first five are the initial progress-bar layouts. Download is the additional action variant.

## Interaction and accessibility

- Progress animation uses a three-second width transition from 0% to 100%.
- Re-activating a standard specimen restarts the animation from empty.
- Re-activating Download restarts its download state and progress.
- Progress values are reflected in `aria-valuenow` and the value rail where present.
- The Download label remains layered above the progress fill.
- Reduced-motion preferences disable the CSS transition while preserving the state change.
- Controls use native buttons and retain the shared visible focus treatment.

## Sizing and ownership

The outer control does not pin a local `data-size`; it inherits the active global tier. The value rail is the same native `output.sc-slider-readout` Element used by Slider Split Left/Right, including the `slider-value-readout` identity and `wide-readout-1-75` geometry exception. Split columns use the slider geometry source: `--sc-split-rail-track` for icon rails and a tier-scaled 1.75× height readout for percentage rails. Individual specimens are unboxed; their labels and stages do not introduce private control surfaces. The progress fill and empty track own only their progress-specific color and animation properties.

## Sources

- `studio-fillbar.js` — one renderer and variant registry.
- `studio-fillbar.css` — progress track and unboxed specimen presentation.
- `slider-geometry.css` — shared split-track and wide-readout geometry.
- `studio-controls.css` — shared slider readout Element styling.
- `index.html` — stylesheet and renderer load order.
- `library-groups.js` — Buttons subgroup placement.
- `tests/studio-fillbar.test.mjs` — source-contract and syntax checks.
