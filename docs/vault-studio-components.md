# Vault Studio Components — Source Reconstruction

**Status:** Implementation specification and source-mapped reconstruction.  
**Source donor:** `reference-html/vault-studio-components.html` (repository root source specimen, sections 3, 6, 13, 17, 18 and 24).  
**Global authority:** [Studio Controls Global Source of Truth](./STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md).

## Scope

This change extracts the following source designs into reusable Studio Controls library entries:

| Donor section | Output | Primary inventory |
|---|---|---|
| 3 | Progress Bar family: upload, segmented, completed, queued | Unique Designs |
| 6 | Drop Zone and Import composition | Unique Designs / Compositions |
| 18 | Workbench adjustment slider bars | Unique Designs; cross-referenced from Number Controls |
| 18 | Rounded aspect-ratio segmented button group | Buttons |
| 17 | Individual numbered 16:9 storyboard thumbnail | Modules |
| 17 | Multi-thumbnail storyboard reel | Compositions |
| 24 | Twelve-choice horizontal Color Picker Row and Standard-shell Color Picker compositions | Unique Designs → Color Components |
| 13 | Twelve-cell continuous Spectrum Strip only | Unique Designs → Color Components |

## Ownership and reuse

- `StudioVaultComponents.createProgressBar(kind, value, label)` is the canonical Progress Bar factory. Import uses the same factory; it must not fork its track or value rendering.
- The Drop Zone surface is a standalone element and is reused in the Import composition. The import workflow owns orchestration, selected-file summary, skipped count and retry behavior.
- Workbench Slider Bar is one canonical library design. Its five named adjustments are instances within one specimen, not separate library entries. The same design exposes a standard value face and a split-rail value variant; both reuse the `.sc-number-face` value element.
- The aspect-ratio selector reuses the exact existing `.sc-segmented-group` / `.sc-segmented-row` / `.sc-segment-option` structure, global typography, selected/focus states, shared divider borders, responsive row packing and keyboard behavior. Its only visual exception is `data-segment-variant="rounded-shared-divider"`, which applies the canonical inset corner radius to every segment. Do not create a second segmented-control implementation.
- A Storyboard Thumbnail is a module. The reel only arranges thumbnail modules and owns horizontal overflow/reordering if that behavior is added.
- Color Picker Row and Spectrum Strip are intentionally distinct: each picker choice reuses the canonical `.sc-square-icon-button` square shell and active-tier dimensions; the row scrolls horizontally rather than shrinking the buttons. The Spectrum Strip reuses the full-width `.sc-control` perimeter and exact `var(--sc-height)` control height, with flush adjoining cells inside. Each cell is filled directly from the twelve-color palette; there are no internal dividers, gray default fills or selected-cell outlines.
- The Color Picker Composition variants reuse the original twelve square Color Picker buttons inside a Standard-height black split shell. The black viewport has no horizontal inset, and the swatch row distributes its buttons across the available width so the first and last swatches meet the shell's inner left and right edges. When the available width is insufficient, the row remains horizontally scrollable. The button row remains horizontally scrollable and each swatch is fixed to the canonical Medium tier; the shell itself retains the shared split-shell geometry and global composition sizing.
- The split-left Color Picker Composition adds the canonical Studio eyedropper icon rail on the left. It is an icon-rail variant of the same composition, not a second picker implementation or a new icon/button primitive.
- The Spectrum Strip excludes tag groups and drop-tag surfaces from donor section 13.
- Vault-specific designs are catalogued under the dedicated **Unique Designs** primary group, not generic Elements. Its **Color Components** subgroup contains both the Color Picker Row and Spectrum Strip.

## Global system inheritance

All production surfaces inherit the canonical eight named tiers and tokens from `tokens.css`, shared geometry from `studio-controls.css`, and the global source-of-truth document. No new tier values or parallel palette tokens are permitted.

Component-specific limits must be declared, not silently clamped. The current donor specimens are shown at Compact/Standard-like dimensions; implementation must be verified at Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. Composition sizing follows the immutable reference-tier and explicit scaling-policy rules. Child source tiers remain immutable.

## Interaction contracts

### Progress Bar
Inputs: `kind: upload | segmented | done | queued`, `value: 0..100`, optional accessible label. Output: progressbar with min/max/now and a visible status. The completed state is 100/DONE; queued is 0/0%; segmented is a discrete 12-cell representation. Values must be clamped to the valid range.

### Drop Zone
Supports keyboard activation, file selection and drag/drop feedback. File/folder/ZIP acceptance must be wired to the consuming upload workflow; browsers may expose folder paths only when the user explicitly selects a directory using supported directory-picker behavior. Do not claim recursive folder import unless implemented and tested. Drag/drop must not navigate away from the page.

### Workbench Slider Bar
One canonical tier-height bar design, with the five named adjustments shown as instances inside the single specimen. The outer control height is exactly `var(--sc-height)`. Standard variant uses label, range track and value face. Split-rail variant moves the value face into the end rail. Both variants reuse the `.sc-number-face` element and inherit canonical tier stroke, radius, typography and geometry. Range is -100..100, step 1, and the displayed value synchronizes on input.

### Aspect-Ratio Segmented Buttons
Exclusive values: `free`, `16:9`, `1:1`, `9:16`. Use native buttons and `aria-pressed`. Reuse the existing segmented-control DOM and behavior exactly. Keep its shared vertical separators and apply only the rounded individual segment corner treatment. Do not overlap borders with negative margins or introduce double-thickness dividers. Preserve global tier sizing, selected/focus states, responsive packing and keyboard behavior.

### Storyboard Thumbnail
Inputs: beat number, media content/URL, optional label. The media window is always 16:9. The module does not own reel layout. The reel may arrange multiple modules and scroll horizontally on narrow screens.

### Color Picker Row
Exactly twelve palette choices in one horizontal row. Each button has an independent hit target, accessible name and selected state. The selected choice is exclusive.

### Color Picker Composition
The standard variant uses one black Standard-tier shell interior with the Medium-tier square palette row inside. The viewport has no horizontal inset, and the row distributes swatches across the available width to meet the shell's inner left and right edges. When the available width is insufficient, it remains horizontally scrollable. The row scrolls horizontally and does not shrink its buttons. The split-left variant adds the shared eyedropper icon rail using canonical split geometry; the viewport and swatches remain identical to the standard version.

### Spectrum Strip
Exactly twelve ordered spectrum cells, one continuous horizontal strip. Keep cell order and hue identity stable. Selection is exclusive and does not turn the strip into tags.

## Acceptance gates

1. The standalone elements render outside their compositions.
2. Import reuses the same Drop Zone and Progress Bar factories.
3. Existing segmented controls are unchanged.
4. All eight global tiers change actual control geometry.
5. Palette colors derive from the canonical twelve-color Studio palette.
6. Keyboard and screen-reader state is exposed for interactive controls.
7. Library placement follows the dedicated Unique Designs group for Vault-specific designs; Color Picker Row, both Color Picker Composition variants, and Spectrum Strip share its Color Components subgroup. Generic Elements is reserved for reusable primitive elements.
8. Source specimen is preserved; new reference HTML is independently openable and indexed.
9. Add source-contract tests and run `npm test` (Node 18+).
10. Do not claim production parity until browser-level behavior and all-tier geometry have been verified.
