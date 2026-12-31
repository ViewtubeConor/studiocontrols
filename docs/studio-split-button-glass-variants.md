# StudioSplitButton — Vol IV Glass Variants

**Status:** Corrected on `feature/studio-split-glass-button-variants`; PR review pending.  
**Classification:** Existing StudioSplitButton primitive; ten source-derived face treatments.  
**Library placement:** Buttons → Split button.  
**Visual source:** `ViewTube_Editor_Glass_Component_Library_V3_VOL4_BASE.html`, section 01 · 10 clip designs.

## Source fidelity

The earlier implementation was not faithful: it invented face concepts, added a dark stroke to the gloss divide, and displayed the buttons inside card-like specimen containers. This correction replaces those choices with the actual ten Vol IV clip treatments:

1. Vol IV Canon — cyan gradient, label, dark trim handles.
2. Dark Trim Pro — purple gradient, duration metadata, dark trim handles.
3. Spectrum Montage — full spectrum gradient and metadata rail.
4. Audio Wave — pink gradient, MUSIC label and waveform.
5. Chapter Clip — warm gradient, chapter number block and title.
6. Thumbnail Clip — green gradient, thumbnail inset and title.
7. Status Clip — rose gradient, status dot, approval label and duration.
8. Range Clip — cyan gradient, in/out time labels and title.
9. Keyframe Clip — purple gradient, title and keyframe diamonds.
10. Minimal Glass — spectrum gradient with only trim handles and label.

## Exact glass treatment

- One translucent white overlay across the upper 40% of the face.
- Overlay fill: `rgba(255,255,255,.28)`.
- The lower edge is a crisp, un-stroked horizontal edge: **no border, no border-bottom, no outline and no faux bevel**.
- The face is clipped by the shared rounded shell.
- Original 5px dark trim handles are preserved at the face edges.
- The visual source's gradient palette and variant-specific content are retained.
- The split action rail remains the existing Studio rail element, not an extra outline.

## Row layout

- One standalone StudioSplitButton per row.
- Full available row width.
- No cards, specimen panels, bordered wrappers, background containers or nested stage containers around the buttons.
- Variant label sits immediately above its button within the same transparent row.
- No extra split-layout showcase row is appended to the family.

## Shared Studio contracts

The existing native button, split rail, eight global size tiers, shared radius, typography, focus handling and selected/disabled behavior remain inherited. The face has no private size tier or perimeter stroke. This remains one primitive family under Buttons → Split button, not ten separate primitives.

## Ownership

- `app.js`: source-derived variant content and standalone one-per-row rendering.
- `studio-controls.css`: transparent gloss, no-stroke face, trim handles and source-derived face styling.
- `reference-html/buttons/studio-split-glass-variants.html`: standalone visual comparison reference.

## Verification

The source-contract tests verify the ten original Vol IV labels, one standalone button per row, absence of showcase cards, the 40% translucent overlay, absence of a gloss stroke, and inherited shared split geometry. Browser visual inspection is reported separately from automated tests.
