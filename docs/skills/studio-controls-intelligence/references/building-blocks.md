# Building blocks and component families

Use this as a reuse index, not proof that an API or variant is currently implemented. Verify source and tests before claiming support. For system taxonomy and authoring, see docs/studio-controls-design-system-foundation.md and docs/studio-controls-authoring-guide.md. Elements, primitives, component families, modules and Compositions are distinct levels; do not create a duplicate merely to obtain a different presentation.

## Badge family references

- **C4 Initials Rail:** a non-interactive owner-identity badge, not an Element. The square footprint is tier-aware; height, typography, text formatting, stroke, radius and pair colors inherit the canonical global badge/button defaults. See [C4 contract](../../../initials-rail.md).
- **C5 Stat Grid:** a responsive composition of four stat badges. Badge shells follow the composition tier; value and label retain immutable Compact and Micro origins and resolve through the global tier system. See [C5 contract](../../../stat-grid.md).
- **A10 Divided Cell Buttons:** a button-family design, not a badge. See [A10 contract](../../../divided-cell-buttons.md).

## Integrated compositions

- **StudioKanbanComposition:** consumes A10 Divided Cell Buttons for card priority, C4 Initials Rail for owner identity, and C5 Stat Grid for live pipeline metrics. It owns board columns, card layout, responsive scrolling and movement interactions. See [Kanban contract](../../../kanban-composition.md).

## Direct primitive family

The README and current app.js describe these core direct primitives:

- **StudioSplitButton:** native button owns the outer perimeter; split face/rails are internal regions, not nested interactive buttons.
- **StudioTextInput:** native input family with simple, floating-label and fixed-label presentations in the source contract; local specimen split arrangements must not be mistaken for new upstream API variants.
- **StudioTextArea:** native multiline writing surface.
- **StudioDropdown:** single-select listbox with keyboard navigation, selection and outside-dismiss behavior.
- **StudioTopSplitModule:** non-collapsing header/body module with supported header arrangements and tone variants.
- **StudioCollapsingTopSplitModule:** native disclosure structure using details/summary, not a custom imitation of native disclosure semantics.

The current app.js may not expose every newer family or variant listed elsewhere. Inspect the actual entry point and relevant family file.

## Additional families in the current browser entry

| Family | Main file(s) | Reuse/verification notes |
|---|---|---|
| Word and bar toggles | word-toggles.js, studio-controls.css | Preserve established state transitions and shared rail behavior |
| Number controls | number-controls.js | Inspect current API and tests before reuse |
| Binary controls | binary-controls.js | Radio, checkbox, X-checkbox and switch specimens; four skins; radio build/orbit/spiral motions |
| Segmented controls | segmented-controls.js | Text and icon groups, selection, measured row packing and keyboard behavior |
| **A10 Divided Cell Buttons** | divided-cell-buttons.js, divided-cell-buttons.css | Five-cell default; none/left/right/double split rails; ordered selection; eight-tier global token inheritance. See [A10 contract](../../../divided-cell-buttons.md). |
| Slider controls | slider-controls.js | Inspect current implementation and tier support; do not infer from filename |
| Spectrum tags | spectrum-tags.js, spectrum-tags.css | Alphabetical spectrum resolver and tag state; 16px/20px named exception |
| Spectrum tag dropdowns | spectrum-tag-dropdowns.js, spectrum-tag-dropdowns.css | Separate family; inspect multi-select and menu behavior |
| Closeable badges | closeable-badges.js, closeable-badges.css | Distinct from spectrum tags; inspect close semantics |
| Tag editor | tag-editor.js, tag-editor.css | Reuse tag/badge parts only where contracts match |
| Field labels | field-labels.js, field-labels.css | Shared label behaviors; check current variants and ownership |
| Video catalog dropdown | video-catalog.js, video-catalog-dropdown.css | Family-specific media/catalog behavior |
| Component grid | component-grid.js, studio-component-grid.css | Composition/catalog grid; not a control primitive by itself |
| Text boxes/modules/upload frames | text-box-controls.css, module-controls.css, module-body-typography.css, upload-frame.css, module-header-geometry.css | Find current JS/markup consumers before editing |

## Reusable Elements\n\n- **StudioInitialsRail (C4):** non-interactive square owner marker with one to three uppercase initials; uses the global secondary pair, border, radius, height and typography. See [C4 contract](../../../initials-rail.md).\n\n## Composition note

Compositions coordinate existing primitives, components and Elements; they own layout/orchestration while children retain internal geometry and interaction. Use the composition reference index and specialist references for explicit reference tiers, immutable child origins, opt-in scaling policies, property ownership and canonical resolution. Interactive Checklist is a worked example, not a universal composition template.

## Reuse-first decision

1. Identify the intended job and interaction contract.
2. Search current source and tests for a matching primitive or family.
3. Check whether composition, configuration, or a supported variant can satisfy the need.
4. Identify exact gaps: anatomy, data contract, state, keyboard model, tier support, or geometry.
5. Reuse or compose when the contract matches. Extend only when the change belongs to the existing owner. Create a new family only when the gap is real and independently meaningful.

A lookalike built from local CSS is not a substitute for an existing primitive. A specimen or prototype is not proof of a public component API.

## DNA card

Component / source:
Function:
Purpose:
Data contract: input -> output/events
Anatomy: shell, faces, rails, labels, icons and ownership
States:
Tier support: supported / untested / unsupported / unknown
Accessibility: role, name, keyboard model, focus order
Pair behavior:
Must preserve:
Free to change:
Unknowns:

Unknowns remain unknown. Do not infer unsupported tiers or behavior from screenshots alone.
