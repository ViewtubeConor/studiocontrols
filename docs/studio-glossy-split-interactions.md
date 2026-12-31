# Studio Glossy Split Interactions

## Scope

This implementation extends the merged StudioSplitButton Vol IV family without replacing the four canonical split arrangements or global Studio defaults.

## Selected glossy specimens

Keep exactly these combinations in the interactive library gallery:

| Specimen | Layout |
|---|---|
| 1B | Left rail |
| 2B | Left rail |
| 3A | No rail |
| 3B | Left rail |
| 3D | Double rail |
| 4B | Left rail |
| 5B | Left rail |
| 6B | Left rail |
| 7B | Left rail |
| 8D | Double rail |
| 9A | No rail |
| 10A | No rail |
| 10B | Left rail |
| 10D | Double rail |

Layout aliases are stable: A = none, B = left, C = right, D = double. The original four canonical buttons remain shown first.

## Split material and focus contract

- Non-spectrum glossy variants use the global secondary color for their icon rail and retain their own glossy treatment on the text face.
- Spectrum treatment 03 and rainbow treatment 10 retain the full-spectrum treatment across both sections.
- The vertical boundary between each rail and the text track is always a 2px black divider.
- Focus modes affect the outer shell only. They must not recolor the divider, replace the source perimeter, or erase the glossy 3D inset/cast shadows.
- The glossy rail and text face continue to use the shared split geometry and active Studio size tier.

## Glossy editable badge door

StudioTextInput includes two glossy badge-door variants: a clean reveal and a cartoon-smoke reveal. Both use the canonical `sc-control sc-split-shell sc-split-control` contract and inherit the active global size tier, stroke, radius, split-rail geometry, icon sizing/placement, and text defaults. They intentionally do not declare a local `data-size` or duplicate rail geometry.

On activation, a small LED flashes briefly while the door remains still for 220ms, then the glossy cover slides left over 760ms to reveal the canonical Studio input. The smoke variant releases five soft cartoon cloud puffs from beneath the opening cover. Blurring returns the door to its resting state. Reduced-motion preferences remove the spatial motion, LED flash, and smoke animation.

## Four glossy fill-bar finishes

The four glossy finishes are treatments of the canonical `StudioFillBar` primitive, not separate button implementations. They are rendered by the shared `StudioFillBar` factory and retain the Studio button shell, global eight-tier geometry, canonical split rails, and Slider numeric readout Element.

The visual foundation follows the original `.slx-p` progress-bar source in `reference-html/VIEWTUBE_TOOLBOX-Button:Modules.html`:
- A left play rail, a centered pill-shaped progress track, and a right numeric readout.
- A white track with a global-stroke black outline and a 20px Standard-tier track height, proportionally scaled from the active `--sc-height`.
- A secondary-pair fill with the source's diagonal stripe treatment.
- The outer button height, perimeter stroke, corner radius, icon size/placement, rail width, and numeric readout width remain owned by Studio's global tokens and shared geometry.

Prism, Segmented, Liquid Glass, and Sweep alter only the fill's surface finish. They do not replace the source track, change the outer Studio button geometry, introduce independent colors, or own separate progress logic.

### Interaction contract

- Each specimen starts empty.
- Activating the control starts a three-second fill and updates the live percentage and `aria-valuenow`.
- Activating while running pauses at the current progress; activating while paused resumes from that progress.
- Activating after completion restarts from empty.
- The left rail changes from Play to Pause while running and Replay when complete.
- The diagonal stripe motion runs only while progress is active.
- Reduced-motion preferences suppress visual transitions and decorative animation while preserving the progress state and accessible values.

## Source files

- `app.js`: selected gallery inventory, editable reveal input, fill bar markup and interactions.
- `studio-controls.css`: fixed divider/focus behavior, contrasting rails, sliding badge cover, and four fill treatments.
- `reference-html/buttons/studio-split-glass-variants.html`: standalone preview of the original four and selected fourteen glossy split specimens.
- `tests/studio-split-glass-buttons.test.mjs`: regression checks for the selected inventory, focus isolation, reveal motion and accessible fill behavior.

## Verification checklist

- Confirm the four original layouts remain first and unchanged.
- Confirm only the fourteen selected glossy combinations render.
- Test focus modes Stroke, Glow and Both; the interior divider must remain black.
- Confirm variant 03 and variant 10 preserve their spectrum exceptions.
- Activate the glossy badge, edit the revealed input, then blur to confirm the cover returns.
- Activate all four fill bars twice to confirm fill and empty transitions and updated accessible values.
- Check all animations with reduced motion enabled.
- Inspect at multiple Studio size tiers and on a narrow mobile viewport.
