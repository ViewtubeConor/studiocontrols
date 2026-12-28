# Repository map

**Repository:** ViewtubeConor/studiocontrols  
**Purpose:** Standalone, source-led reconstruction and catalog of ViewTube Studio Controls.  
**Runtime:** Static HTML, CSS, and classic JavaScript; no build step or runtime dependency is declared.  
**Test command:** npm test, using Node's built-in test runner over tests/*.test.mjs.

This map is a starting point, not a substitute for inspecting the current target branch. Update it when ownership or load order changes.

## Top-level architecture

| Path | Current responsibility | Authority |
|---|---|---|
| README.md | Project scope, family summary, run/test instructions, architecture summary | Project entry point; reconcile when architecture changes |
| index.html | Page composition, global settings controls, stylesheet and script load order | Active browser entry and load-order authority |
| tokens.css | Local shared tokens, tier values/mappings, pair fallbacks and geometry variables | Canonical local token source |
| studio-controls.css | Shared control geometry, family styles, states, responsive rules, motion and cascade refinements | Shared stylesheet; inspect final cascade |
| app.js | Direct primitive specimen markup, core direct interactions, palette/tier controls | Direct primitive renderer |
| binary-controls.js | Switch/radio/checkbox/X-checkbox specimens and interactions | Binary-control family |
| word-toggles.js | Word-toggle and bar-toggle specimens/behavior | Word/bar toggle family |
| segmented-controls.js | Text and icon segmented controls, packing, selection and keyboard behavior | Segmented-control family |
| spectrum-tags.js | Spectrum palette, alphabetical resolver, tag renderer and selection | Spectrum tag behavior and resolver |
| spectrum-tags.css | Spectrum tag geometry and specimen layout | Spectrum tag styling |
| tests/ | Source-contract, geometry, behavior, visual-parity and family regression tests | Executable contract evidence |
| docs/ | Research, design contracts, audits, plans, skill docs and delivery evidence | Documentation; does not override executable source |

## Active browser entry and load order

The inspected index.html links stylesheets in this order:
1. studio-controls.css
2. text-box-controls.css
3. module-controls.css
4. module-body-typography.css
5. spectrum-tags.css
6. spectrum-tag-dropdowns.css
7. closeable-badges.css
8. tag-editor.css
9. field-labels.css
10. upload-frame.css
11. video-catalog-dropdown.css
12. studio-component-grid.css
13. module-header-geometry.css

It loads scripts with defer in this order:
1. app.js
2. word-toggles.js
3. number-controls.js
4. binary-controls.js
5. segmented-controls.js
6. slider-controls.js
7. spectrum-tags.js
8. spectrum-tag-dropdowns.js
9. closeable-badges.js
10. tag-editor.js
11. field-labels.js
12. video-catalog.js
13. component-grid.js

This is the observed load order on the inspected branch. Re-read index.html before changing or documenting it.

## Normative design-system documents

- docs/studio-controls-design-system-foundation.md — system identity, taxonomy, architecture and source ownership.
- docs/studio-controls-global-defaults-and-exception-index.md — shared values, eight-tier metrics and family exceptions.
- docs/studio-controls-authoring-guide.md — authoring, repair, consolidation and verification workflow.
- docs/skills/studio-controls-intelligence/references/composition-architecture.md — composition reference router; load its specialist references.

## Documentation map

- docs/source-research-and-implementation-blueprint.md: upstream research and initial implementation contract.
- docs/confirmed-primitive-library-rebuild.md: rebuild scope, source-backed component distinctions and acceptance criteria.
- docs/studio-controls-stability-plan.md: staged behavior-preserving cleanup plan.
- docs/studio-controls-stability-audit.md: initial inventory, risk classifications and baseline evidence.
- docs/studio-spectrum-tag-system.md: StudioSpectrumTag source contract and named geometry exception.
- docs/skills/studio-controls-stabilization/SKILL.md: specialist skill for behavior-preserving stabilization.
- docs/skills/studio-controls-intelligence/SKILL.md: master adaptive engineering and creative skill.

## Observed documentation drift

The README architecture list is shorter than the actual stylesheet/script list in index.html. The active entry point wins for load order; reconcile README when the discrepancy is resolved.

The current tokens.css and index.html define/expose eight global tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. README's older five-tier statement is stale and must not be used to restrict the current contract. The Foundation and Global Defaults & Exception Index document the current ladder; family support remains source-specific.

The README describes app.js as the main renderer, but several newer families have dedicated scripts. Keep family ownership explicit rather than moving all rendering into one file or treating the older summary as exhaustive.
