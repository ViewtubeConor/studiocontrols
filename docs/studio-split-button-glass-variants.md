# StudioSplitButton — Canonical Base + Vol IV Gloss Experiments

**Status:** Follow-up implementation in review.  
**Library placement:** Buttons → Split button.  
**Visual source:** `ViewTube_Editor_Glass_Component_Library_V3_VOL4_BASE.html`.

## 1. Restore the original StudioSplitButton designs first

The first four examples in the family are the original canonical StudioSplitButton, with no glass-variant overrides:

1. None — no rail.
2. Left — leading rail.
3. Right — trailing rail.
4. Double — leading and trailing rails.

These remain the canonical control, not a fifth or new style. They inherit the shared Studio source of truth for:
- Eight global size tiers and canonical split geometry.
- Border/stroke, radius, focus and disabled behavior.
- Global font family, weight, size, line-height, case, tracking and text stroke.
- Global text formatting and alignment.
- Primary/secondary palette pair and rail divider geometry.

The four base arrangements appear before the experimental designs in the Buttons → Split button family.

## 2. Ten source-derived glossy designs × four layouts

Each of the ten Vol IV clip-face designs is shown in all four arrangements (40 experimental controls total):

1. Vol IV Canon — cyan gradient and INTRO.MP4.
2. Dark Trim Pro — purple gradient, B-roll and duration.
3. Spectrum Montage — full-spectrum gradient and shot metadata.
4. Audio Wave — pink gradient, MUSIC label and waveform.
5. Chapter Clip — warm gradient, chapter number and title.
6. Thumbnail Clip — green gradient, thumbnail inset and title.
7. Status Clip — rose gradient, status dot, approval label and duration.
8. Range Clip — cyan gradient, in/out time labels and title.
9. Keyframe Clip — purple gradient, title and keyframe diamonds.
10. Minimal Glass — spectrum gradient and minimal label.

For every design the layouts are independently rendered as none, left, right and double. The rail is the existing Studio split rail—not a separate primitive or a second decorative button.

## 3. Source material and dimensional experiments

The source clip material is retained:
- Saturated Vol IV gradient face.
- Translucent white upper gloss, 40% of face height and 28% opacity.
- Crisp horizontal gloss boundary with no separate divider stroke.
- Dark 5px trim handles at the clip face ends.
- Original content motifs: waveform, chapter marker, thumbnail, status dot, range labels and keyframes.
- Source perimeter: canonical configurable Studio border/stroke and radius tokens (not a private 2px override).
- Subtle dimensional experiment: 2px cast shadow plus restrained inset top highlight and lower edge shade.

The split rails share the same variant gradient and 40% translucent white top gloss. Their existing shared split dividers, tier geometry and icon stroke remain intact. The rail also experiments with a subtle inset highlight/shadow to make it read as a matching raised face rather than an unrelated flat block.

The dimensional treatment is scoped to the ten experimental variants. It does not alter global control defaults or the original four base designs.

## 4. Global typography and alignment contract

Experimental face labels use the same live global tokens as other Studio controls:
- `--sc-font`
- `--sc-font-size`
- `--sc-weight`
- `--sc-line`
- `--sc-case`
- `--sc-tracking`
- `--sc-text-stroke`

The primary label uses the existing `data-text-base` / `sc-face` text-format pathway, so one-line, two-line and title/subtitle modes remain connected. Center alignment is the default inherited button-face alignment; no private fixed weight, zero text stroke or left-aligned text override is introduced. The canonical base label and glossy label both consume `--sc-font`, `--sc-font-size`, `--sc-weight`, `--sc-line`, `--sc-case`, `--sc-tracking` and `--sc-text-stroke`. Metadata and small visual markers remain secondary information, not the primary label style.

## 5. Layout and library organization

- The original four canonical arrangements appear at the top of the family.
- The ten experimental designs follow, each with all four split layouts.
- One full-width button per transparent specimen row.
- No cards or bordered showcase containers around buttons.
- The family remains Buttons → Split button; no new primitive or subgroup is created.

## 6. Files

- `app.js`: canonical base mode, ten variant faces, and 4 × 10 rendering.
- `studio-controls.css`: token-based typography, source perimeter, glossy face and matching rail material.
- `reference-html/buttons/studio-split-glass-variants.html`: standalone comparison of four original and forty experimental controls.
- `tests/studio-split-glass-buttons.test.mjs`: regression tests for ordering, layout coverage, global typography and border/material contracts.

## 7. Verification status

Automated tests are authored for the new contracts. Confirm the focused test and full `npm test` suite in CI before merging. Browser visual inspection is still required to judge the dimensional effects and rail/face balance across all four layouts.
