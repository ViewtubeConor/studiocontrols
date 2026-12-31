# StudioSplitButton — Canonical Base + Vol IV Gloss Experiments

**Library placement:** Buttons → Split button  
**Source treatment:** `ViewTube_Editor_Glass_Component_Library_V3_VOL4_BASE.html`  
**Implementation:** PR #541 restored the four base arrangements and introduced the ten source-derived treatments. This follow-up corrects global typography inheritance, rail-track placement, accessible names, and tier-scaled clip details.

## 1. Canonical StudioSplitButton base designs

The first four rows are the original primitive, with no glossy-variant attributes or material overrides:

1. None — no rail.
2. Split left — leading rail.
3. Split right — trailing rail.
4. Double split — leading and trailing rails.

These continue to use the shared Studio shell, primary/secondary palette, border, radius, rail tracks and dividers, focus/selected behavior, and eight size tiers. The base label consumes the global font, font size, weight, line height, case, tracking, and text-stroke tokens.

## 2. Selected Vol IV clip designs and layouts

The gallery now keeps only the fourteen requested combinations. Layout letters are stable aliases: A = none, B = left, C = right, D = double. The retained set is: 1B, 2B, 3A, 3B, 3D, 4B, 5B, 6B, 7B, 8D, 9A, 10A, 10B and 10D.

1. Vol IV Canon — cyan gradient and INTRO.MP4.
2. Dark Trim Pro — purple gradient, B-roll and duration.
3. Spectrum Montage — spectrum gradient and shot metadata.
4. Audio Wave — pink gradient, MUSIC tag and waveform.
5. Chapter Clip — warm gradient, chapter marker and title.
6. Thumbnail Clip — green gradient, thumbnail inset and title.
7. Status Clip — rose gradient, status marker, approval label and duration.
8. Range Clip — cyan gradient, in/out labels and title.
9. Keyframe Clip — purple gradient, title and keyframe diamonds.
10. Minimal Glass — spectrum gradient and minimal label.

The original four arrangements are not replaced or restyled by these experiments.

## 3. Source face and perimeter treatment

- Saturated Vol IV gradient face.
- Translucent white upper highlight: 40% of face height at 28% opacity.
- Crisp hard horizontal lower edge; no separate border or stroke is applied to the highlight.
- Source perimeter restored: 2px black border and 7px radius.
- Restrained 2px cast shadow plus inset top highlight and lower edge shade.
- Dark trim handles remain within the face's content track.
- Clip motifs (waveform, chapter marker, thumbnail, status, range and keyframes) remain variant-specific.

The source border and radius are intentionally scoped to glossy variants. They do not alter the canonical base buttons or global control defaults.

## 4. Global typography and text formatting

The base label and glossy primary labels inherit the canonical Studio tokens:

- `--sc-font`
- `--sc-font-size`
- `--sc-weight`
- `--sc-line`
- `--sc-case`
- `--sc-tracking`
- `--sc-text-stroke`

Primary labels remain on the existing `data-text-base` / `sc-face` pathway. The global one-line, two-line, and title/subtitle formatter remains active, including the Vol IV subtitle mapping. Primary alignment remains centered, matching the Studio button-face default. The primary label CSS does not hardcode an alternate weight, stroke, typeface, tracking, or alignment.

Small duration, time-range and MUSIC metadata remain secondary details and use a tier-scaled metadata size rather than replacing the primary text treatment.

## 5. Split rails and correct content tracks

The existing Studio split rails are reused for the retained arrangements. In glossy variants:
- The face occupies only the available text track; rails never cover trim, title, metadata or waveform.
- Icon rails use the global secondary pair while the text face retains its own glossy fill, creating a deliberate two-material split.
- Spectrum designs 03 and 10 remain exceptions: their rails retain the full spectrum gradient.
- The vertical rail/text divider remains a fixed 2px black structural seam in every focus mode and selected state.
- Focus mode decorates the outside of the glossy shell only; it does not recolor rail dividers or replace the glossy inset lighting.
- Inset edge lighting and the icon highlight give the rails a matching raised/glass material.

The one-button-per-row specimen rows are transparent layout wrappers only. There are no card backgrounds, borders or nested specimen stages around the buttons.

## 6. Tier behavior and accessibility

- Face, shell and rail continue to use the global eight-tier geometry.
- Trim, chapter marker, thumbnail, status marker, waveform spacing, metadata and keyframe dimensions scale from the active tier where applicable.
- Each button's accessible name matches its visible clip title; the treatment name is provided as its description.
- Selected and focus states remain visible and preserve native button semantics.

## 7. Glossy editable badge input

StudioTextInput now includes a glossy badge-style edit affordance. The resting state looks like a raised Vol IV badge; activating it moves the glossy cover left underneath the persistent search rail and reveals the canonical Studio input beneath it. Blur returns the cover to its resting position. The motion uses a shared easing/duration token and disables animation when reduced motion is requested.

## 8. Four glossy fill bars

StudioGlossyFillBar adds four interactive progress treatments: Prism, Segmented, Liquid Glass and Sweep. Each has an accessible progress value and toggles between empty and full when activated, animating in either direction with the same motion curve as the badge reveal. Reduced-motion preferences disable the transitions and sweep animation.

## 9. Files and verification

- `app.js`: canonical base factory, ten source treatments with fourteen selected layouts, accessible names, reveal input and four fill bars.
- `studio-controls.css`: global type inheritance, focus isolation, fixed black dividers, contrasting rails, source perimeter, reveal animation and fill-bar animations.
- `reference-html/buttons/studio-split-glass-variants.html`: standalone comparison of four original layouts and the fourteen selected glossy combinations.
- `tests/studio-split-glass-buttons.test.mjs`: regression coverage for selected layout inventory, focus/divider isolation, typography, accessibility, reveal behavior and progress-bar state.

Automated CI and browser visual QA must be reported separately. Browser QA should inspect the four original layouts, all fourteen selected combinations, focus modes, reveal/blur behavior, progress fill/empty motion, audio waveform spacing and typography at multiple size tiers.
