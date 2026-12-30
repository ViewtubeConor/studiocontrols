# StudioFillBar

**Primitive family:** StudioFillBar  
**Primary inventory:** Buttons → Studio Fill Bar  
**Foundation:** the canonical StudioSplitButton outer shell, split rails, focus behavior and global eight-tier tokens.

## Anatomy

StudioFillBar replaces the center text face of StudioSplitButton with a progress track. The track has no internal divider: its filled segment is 100% `var(--sc-primary)`, while the empty segment remains white so the two states are visibly distinct. The outer perimeter and any split-rail boundaries continue to inherit the shared Studio split-button geometry.

Every specimen starts at 50%. Activating a standard specimen resets it to empty and transitions the fill to 100% over 3000ms. The progress track exposes `role="progressbar"`, minimum, maximum and current values.

## Variants

| Variant | Anatomy |
|---|---|
| Standard | One uninterrupted progress track; no rails. |
| Slider Split Left | The same slider up/down counter rail on the left and canonical slider numeric readout on the right; the center slider track is replaced by the FillBar progress action. |
| Slider Split Right | The canonical slider numeric readout on the left and the same slider up/down counter rail on the right; the center slider track is replaced by the FillBar progress action. |
| Split Left | Download icon rail on the left; progress track to its right. |
| Split Right | Progress track on the left; check icon rail on the right. |
| Download | Download icon rail on the left; DOWNLOAD label overlays the progress track. On activation, the label becomes DOWNLOADING… while the fill animates, then DOWNLOADED at completion. |

The first five are the initial progress-bar layouts. Download is the additional action variant.

## Interaction and accessibility

- Progress animation uses a three-second width transition from 0% to 100%.
- Re-activating a standard specimen restarts the animation from empty.
- Re-activating Download restarts its download state and progress.
- Progress values are reflected in the progressbar `aria-valuenow` and in the exact shared `.sc-slider-readout` Element on slider-split variants.
- Slider-split variants use the same `StudioChevronButtons.createRail` source, hold-repeat behavior, 1.75:1 readout Element, and `slider-geometry.css` left/right grid definitions as Slider Split Left and Slider Split Right. Chevron actions adjust the progress value; the center action animates it to full.
- The Download label remains layered above the progress fill.
- Reduced-motion preferences disable the CSS transition while preserving the state change.
- Controls use native buttons and retain the shared visible focus treatment.

## Sizing and ownership

The outer control declares the canonical `data-size="standard"` reference and inherits the active global tier through the library's existing tier application. The implementation does not create a private size scale. Rail dimensions, outer height, perimeter stroke, radius, typography and focus treatment use shared Studio tokens. The progress fill and empty track own only their progress-specific color and animation properties.

## Sources

- `studio-fillbar.js` — one renderer and variant registry.
- `studio-fillbar.css` — progress track and icon-only split styling; numeric split geometry remains owned by the shared slider styles.
- `slider-controls.js` — canonical slider value split/readout factory shared with FillBar.
- `slider-geometry.css` — canonical left/right value split geometry.
- `index.html` — stylesheet and renderer load order.
- `library-groups.js` — Buttons subgroup placement.
- `tests/studio-fillbar.test.mjs` — source-contract and syntax checks.
