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

## 2. Ten Vol IV clip designs × four layouts

The experimental gallery follows the original four rows. Each of the ten source-derived treatments is independently rendered in none, left, right and double layouts (40 controls total):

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

The existing Studio split rails are reused for all four arrangements. In glossy variants:
- The face occupies only the available center track: column 1 for none/right and column 2 for left/double.
- Rails never cover the trim handles, title, metadata or waveform.
- Rails use the same variant gradient as the face.
- Each rail receives the same translucent white 40% upper gloss.
- The existing divider stroke and rail geometry remain canonical.
- Inset edge lighting and the icon highlight give the rails a matching raised/glass material.

The one-button-per-row specimen rows are transparent layout wrappers only. There are no card backgrounds, borders or nested specimen stages around the buttons.

## 6. Tier behavior and accessibility

- Face, shell and rail continue to use the global eight-tier geometry.
- Trim, chapter marker, thumbnail, status marker, waveform spacing, metadata and keyframe dimensions scale from the active tier where applicable.
- Each button's accessible name matches its visible clip title; the treatment name is provided as its description.
- Selected and focus states remain visible and preserve native button semantics.

## 7. Files and verification

- `app.js`: canonical base factory, ten face treatments, accessible names and 4 × 10 rendering.
- `studio-controls.css`: global type inheritance, correct face track placement, source perimeter, glass face and matching rails.
- `reference-html/buttons/studio-split-glass-variants.html`: standalone comparison of four original and forty experimental layouts.
- `tests/studio-split-glass-buttons.test.mjs`: regression coverage for ordering, layout coverage, typography, text formatting, accessibility, border, gloss and rail placement.

Automated CI and browser visual QA must be reported separately. The browser check should inspect all four arrangements, the rail/face boundary, audio waveform spacing, and typography at multiple size tiers.
