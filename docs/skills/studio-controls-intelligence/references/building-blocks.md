# Building blocks and component families

Use this as a reuse index, not proof that an API or variant is currently implemented. Verify source and tests before claiming support. For global rules, see `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`; for authoring workflow, see `docs/studio-controls-authoring-guide.md` and `references/agent-operating-manual.md`. Elements, primitives, implementation components, component families, modules and compositions have distinct responsibilities; do not create a duplicate merely to obtain a different presentation.

## Badge family references

- **C4 Initials Rail:** a non-interactive owner-identity badge, not an Element. The square footprint is tier-aware; height, typography, text formatting, stroke, radius and pair colors inherit the canonical global badge/button defaults. See [C4 contract](../../../initials-rail.md).
- **C5 Stat Grid:** a responsive composition of four stat badges. Badge shells follow the composition tier; value and label retain immutable Compact and Micro origins and resolve through the global tier system. See [C5 contract](../../../stat-grid.md).
- **A10 Divided Cell Buttons:** a button-family design, not a badge. See [A10 contract](../../../divided-cell-buttons.md).

## Integrated compositions

- **StudioKanbanComposition:** consumes A10 Divided Cell Buttons for card priority, C4 Initials Rail for owner identity, and C5 Stat Grid for live pipeline metrics. It owns board columns, card layout, responsive scrolling and movement interactions. See [Kanban contract](../../../kanban-composition.md).

## Direct browser-entry controls and modules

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

## Composition note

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

## Taxonomy crosswalk: type versus reuse role

**Building block is a reuse role, not an additional taxonomy level.** An existing Element, primitive, component, module, or composition becomes a building block when it is deliberately reused as a part of a larger design. Reuse does not change the source object's identity, API, tier origin, ownership, or classification.

Use this crosswalk with the Global Source of Truth and specialist contracts. It clarifies terminology and routes work; it does not create a second normative hierarchy.

| Term | Classification or role | Working definition | Boundary |
|---|---|---|---|
| **Element** | Reusable feature | A recurring visual, structural, informational, or interaction feature intended to be consumed within larger controls or layouts. | Not a complete task-oriented control merely because a gallery can display it alone. See element-architecture.md. |
| **Primitive** | Complete control | The smallest independently meaningful control with its own task, value/state, interaction, and accessibility contract. | Do not split a complete control into a primitive and a duplicate element just to expose its anatomy. |
| **Component** | Implemented contract | A stable implementation/API that realizes a control or reusable structure. | The word component may describe implementation form; it does not by itself decide whether the design is a primitive, module, or composition. |
| **Component family** | Related contract group | Components grouped by shared task, interaction model, anatomy, or source ownership. | Visual resemblance alone is insufficient. |
| **Compound** | Specific assembly pattern | Exactly two existing components assigned the same canonical tier, connected as one adjacent assembly and sharing a continuous outer perimeter. | A compound is not a new primitive/component tier or a generic name for every multi-part design. Preserve each component's identity and interaction contract. |
| **Module** | Functional grouping | A reusable structural/functional grouping of content or controls, with a defined module-level contract. | It may be a building block inside a larger composition. |
| **Composition** | Coordinated arrangement | Two or more Elements, primitives, components, modules, or compounds arranged into an intentional layout or coordinated experience. | Children may use different tiers. Composition tier expresses structural identity, not the largest child tier. |
| **Tool** | Task-oriented experience | A user-facing experience organized around completing a task, commonly assembled from modules and compositions. | Tool is an experience/product role, not a primitive size or a synonym for component. |
| **Version** | Design lineage | A redesign that retains the same essential function while changing its design or implementation approach. | Record lineage and migration implications; do not treat a redesign as a mere setting. |
| **Variant** | Supported configuration | A deliberate setting or option within one stable contract, such as a shape treatment, V1–V4 choice, or colorway. | Only expose combinations the canonical owner supports. |
| **State** | Runtime condition | A condition such as rest, hover, focus, pressed, selected, disabled, expanded, error, or loading. | State is not a version or variant. |
| **Specimen** | Inspection artifact | A gallery row, screenshot, demo, or standalone HTML example used to inspect a design. | A specimen is evidence or presentation, not proof of a production API or a new taxonomy class. |

### Compound qualification and ownership

Classify a pair as a **Compound** only when all of the following are true:
1. Both parts already exist as independently identified components; do not invent component identities solely to satisfy the pattern.
2. Both parts use the same canonical tier assignment in the compound's reference configuration.
3. They are directly connected as one assembly and share a continuous outer perimeter, rather than merely appearing near one another.
4. The shared perimeter and seam/divider have one explicit owner; avoid doubled borders or competing perimeter rules.
5. Each component retains its own semantics, value, interaction, accessibility, and internal geometry unless an explicit shared contract says otherwise.

If any condition is absent, classify the design using its actual primitive, module, or composition contract instead. A composition may contain a compound, but not every composition is a compound. Consult composition-ownership-and-layout.md for perimeter and divider ownership.

### Composition identity and mixed-tier children

A composition can intentionally combine different child tiers. Its reference tier is chosen from the composition's structural identity and intended design baseline; it is never inferred from the largest, most visually prominent, or most numerous child. Each child keeps its immutable original tier. Any scaling relationship must be declared in the composition blueprint and resolved by the existing canonical resolver. See composition-design-and-scaling-system.md and composition-sizing-resolver.md.

### Building-block relationship record

When a building block is reused, record or link (where known):
- stable identity and classification;
- canonical source and source revision/provenance;
- parent composition/module and the relationship type (contains, consumes, pairs, shares-perimeter-with, depends-on, or adapts);
- child original tier, parent reference tier, and the applicable existing scaling policy;
- ownership boundary, fixed/property-scoped exceptions, and supported variants/states;
- known consumers, dependencies, tests, maturity/evidence status, and deprecation/supersession links.

Use the canonical source registry for ownership and dependency records. Do not copy token values, CSS declarations, resolver calculations, or API definitions into this index. Unknown fields stay explicitly unknown or unverified.

## Terminology decision rules

- **Version** answers: “Which design lineage or redesign is this?”
- **Variant** answers: “Which supported configuration of this contract is selected?”
- **State** answers: “What condition is the control in right now?”
- **Tier** answers: “Which canonical size assignment applies?”
- **Composition reference tier** answers: “What is the structural size identity of this composition?”
- **Building-block role** answers: “Where and how is this existing design reused?”

Do not encode one dimension as another (for example, a colorway as a version, a selected state as a variant, or the largest child as the composition tier).
