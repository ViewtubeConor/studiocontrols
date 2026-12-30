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

## Taxonomy crosswalk: design identity versus reuse role

**Building block is a reuse role, not an additional taxonomy level.** An existing Element, primitive, component, module, or composition becomes a building block when deliberately reused as part of a larger design. Reuse does not change its identity, API, canonical source, original tier, ownership, or lifecycle.

| Term | Meaning | Boundary |
|---|---|---|
| **Element** | A recurring visual, structural, informational, or interaction feature intended for use within larger controls or layouts. | Not a complete task-oriented control merely because a gallery can display it alone. See element-architecture.md. |
| **Primitive** | A complete, independently meaningful control with its own task, value/state model, interaction, and accessibility contract. | Do not split a complete control into a primitive plus a duplicate Element merely to expose its anatomy. |
| **Component** | An implemented unit with a stable API, markup, lifecycle, or behavior contract. | Component describes implementation form; it does not automatically determine the design's primary taxonomy. |
| **Component family** | Related components sharing a meaningful task, interaction model, anatomy, or canonical source contract. | Visual resemblance alone is insufficient. |
| **Compound** | A constrained assembly pattern: exactly two existing same-tier components directly connected under one continuous shared outer perimeter. | Not a generic synonym for a split control, family, module, or composition. Both child identities remain intact. |
| **Module** | A reusable functional/content grouping with a defined module-level contract. | May itself be reused as a building block in a larger composition. |
| **Composition** | An intentional arrangement or coordinated experience made from two or more Elements, primitives, components, modules, or compounds. | Children may use mixed tiers. Its reference tier is structural identity, not the largest child. |
| **Tool** | A task-oriented user experience assembled from modules, compositions, controls, and supporting information. | Experience/product role, not a primitive or size tier. |
| **Specimen** | A gallery row, screenshot, standalone HTML demo, or test fixture used to inspect a design. | Evidence/presentation artifact, not proof of a production API or a new design class. |
| **Version** | A redesign or implementation lineage that retains the same essential function. | Record compatibility, migration, and supersession. |
| **Variant** | A supported configuration within one stable contract, such as an allowed shape, colorway, or V1–V4 setting. | Expose only combinations supported by the canonical owner. |
| **State** | A runtime condition such as rest, hover, focus-visible, pressed, selected, disabled, expanded, error, or loading. | Not a version, variant, or tier. |
| **Tier** | A canonical size assignment for a design. | Not a version or variant. |
| **Composition reference tier** | The explicit structural size identity of the complete composition. | Never infer it from the largest child or current rendered dimensions. |

### Compound qualification and ownership

Use the Compound assembly label only when every condition is true:

1. Both component identities already exist independently.
2. Both use the same canonical tier in the compound's reference configuration.
3. They connect directly as one assembly; proximity alone does not qualify.
4. They share one continuous outer perimeter.
5. Exactly one explicit owner controls the shared perimeter and seam/divider.
6. Each component retains its own semantics, value, internal geometry, focus, accessibility, and interaction contract unless a named shared contract delegates a specific property.

If any condition is missing, classify the result according to its actual component, module, or composition contract. A composition may contain a Compound, but not every two-part arrangement is one. See composition-ownership-and-layout.md for perimeter and divider ownership.

### Composition identity and mixed-tier children

Choose a composition reference tier from the intended structural identity and design baseline of the whole arrangement. It is not the maximum, most prominent, or most numerous child tier. A composition may have a Standard reference tier while containing Supreme and Compact children.

Each child's original tier remains immutable. Any proportional sizing must be explicitly opted into, declared in the composition blueprint, and resolved through the existing canonical resolver using original metrics. Never chain from a previous resolved tier. Layout, ordering, grouping, alignment, and responsive reflow are composition-owned structural decisions; they do not create a new scaling policy.

### Relationship metadata

When a design is reused or assembled, record or link the stable design identity and primary classification, canonical implementation/document owner and source revision, parent module/composition and direct consumers, relationship type, immutable child original tier and composition reference tier where applicable, existing sizing policy, property ownership, scoped exceptions, dependencies, tests, evidence status, and lifecycle links.

Use source-registry-template.md for ownership and relationship records. Do not copy token values, CSS declarations, resolver calculations, or API definitions into this index. Unknown relationships remain explicitly unverified.
