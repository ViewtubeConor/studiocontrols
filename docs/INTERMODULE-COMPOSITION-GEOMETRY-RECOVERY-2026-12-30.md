# Intermodule and Composition Geometry Recovery — 2026-12-30

## Scope
Recover the group/subgroup intermodule rails and the Thumbnail + Text Area + Segmented composition after the malformed composition implementation was merged in PR #509.

## Findings confirmed in source
- The composition CSS contained invalid trailing-comma selector lists, causing its title-reveal rules to be discarded by the browser.
- The composition rebuilt multi-section headers and rails manually instead of using the canonical `.sc-inner-section`, `.sc-inner-section-head`, `.sc-inner-section-body`, and `StudioIcon.innerRail` contracts.
- Its title-face lookup did not clearly preserve the canonical split-header contract; the factory's visible title face is `.sc-split-label`.
- The library organizer's intermodule and subgroup rails used separate, fixed glyph dimensions while header titles were allowed to grow to multiple lines. The rails were not explicitly constrained to the resulting header row.

## Recovery changes
- Rebuilt the composition around the existing `StudioModuleCompositions.collapsingTopSplit("double")` outer module factory.
- Reused the existing thumbnail preview, text-area field, segmented controls and segmented content from their canonical specimens.
- Replaced hand-built section buttons with native independently collapsible `details.sc-inner-section` sections and canonical `StudioIcon.innerRail` rails.
- Kept the title input as an absolutely positioned overlay over the Standard header face; it no longer participates in the outer module's grid rows.
- Removed custom section rail dimensions and custom disclosure state code from the composition stylesheet.
- Constrained primary intermodule and subgroup rail glyphs to their square rail faces and made rails stretch with multi-line header rows.
- Preserved the existing 12-group inventory and cross-reference.

## Verification
The recovery branch adds tests for:
- Native disclosure and canonical rail usage in the composition.
- No invalid trailing-comma selectors in composition CSS.
- Primary and subgroup rail containment across dynamic header heights.
- Independent subgroup closed/open grid rows.

Run the repository test command: `node --test tests/*.test.mjs`.

Browser verification remains required before merge: inspect the Modules and Compositions groups at Standard and all other global tiers, verify group/subgroup collapse, and verify all three composition sections independently on desktop and mobile.
