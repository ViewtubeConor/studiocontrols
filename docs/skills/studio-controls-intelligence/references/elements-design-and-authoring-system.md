# Studio Controls — Elements Design & Authoring System

**Status:** Foundational design specification  
**Scope:** Element identity, taxonomy, ownership, reuse, variants, sizing, accessibility, implementation and maintenance.  
**Applies to:** The canonical eight-tier Studio Controls system.

## 1. Purpose

This document defines how reusable Elements are identified, designed, authored, consumed, tested and maintained.

An Element is a reusable design or interaction feature that can appear inside more than one primitive, component, module or composition. It may be visual (an icon glyph), structural (a rail or label wrapper), informational (a tooltip treatment), or interaction-bearing (a disclosure control).

The Elements system exists to prevent repeated features from drifting into slightly different implementations. It provides shared contracts while allowing each consuming control to retain its own semantics and behavior.

This is an intended system contract. It does not imply that every element has a standalone factory, complete metadata registry, all-tier support or browser certification today. Inspect the current target branch and label evidence honestly.

## 2. Authority and source-of-truth hierarchy

Resolve conflicts using this order:

1. **Global Studio Controls source of truth:** global defaults, eight-tier ladder, geometry, color, typography, focus and interaction-state rules.
2. **Canonical executable tokens and metrics:** tokens.css and any existing verified family metric owner.
3. **Element contract and canonical element source:** element anatomy, public factory/API, variants and element-owned behavior.
4. **Primitive/component family contract:** semantic control behavior and family-owned anatomy.
5. **Consumer or composition contract:** how a consumer positions, configures and orchestrates the element.
6. **Rendered specimen and tests:** evidence of current behavior, not independent sources of defaults.

A consumer may configure an element only through its declared API. It must not fork the element's path data, geometry, tokens, focus treatment or interaction logic. A composition may own the location and available space around an element; it does not silently own the element's internal design.

If source, documentation and rendered output disagree, identify the canonical owner and correct the discrepancy. Do not hide it with a second override.

## 3. Taxonomy and boundaries

### 3.1 What qualifies as an Element

A candidate qualifies when it:
- Has a stable, reusable visual, structural or interaction identity.
- Appears, or is expected to appear, in multiple valid contexts.
- Has a clearly defined owner and contract.
- Can be consumed without copying its implementation.
- Has meaningful anatomy, configuration or behavior worth keeping consistent.
- Can be tested at its own level and through its consumers.

Examples include:
- Field-label treatments and label placement.
- Directional chevron glyphs and shared rail construction.
- Icon glyphs and icon-bearing rail faces.
- Tooltip surface treatments.
- Reusable value cells, track sections, reset faces, text cells and other extracted structural details.

### 3.2 What is not automatically an Element

- A complete interactive control with its own task, value, state and accessibility contract is normally a primitive or component.
- A group of controls with coordinated state and layout is normally a module or composition.
- A decorative fragment used once and not intended for reuse is ordinary internal markup.
- A gallery card or screenshot is a specimen, not an Element implementation.
- A CSS class name alone does not establish an element API or ownership boundary.

### 3.3 Layer relationships

| Layer | Owns | Does not own |
|---|---|---|
| Token | Shared values and canonical metrics | Element semantics |
| Element | Reusable feature anatomy, variants and element-specific behavior | Consumer task/state unless explicitly delegated |
| Primitive | Complete control task, value, interaction and semantics | Private copies of shared element geometry |
| Component | Stable implementation/API and composed control behavior | Global defaults |
| Family | Shared control contract and family-specific variation | Unrelated element source |
| Module | Functional grouping and module-level structure | Child internal control geometry |
| Composition | Arrangement, orchestration and declared composition-owned properties | Element/child internal semantics and geometry |

**Important distinction:** an icon glyph is an element; a square icon button is a button component with an icon child. A chevron rail can be a reusable structural/interaction element; a number counter consuming it remains a Number Control. A field-label treatment is an element; the input it labels remains a Text Field.

## 4. Element contract

Every maintained element must have a record, even if the record is initially documented rather than machine-readable.

| Field | Required meaning |
|---|---|
| Stable ID | Unique, durable element identity |
| Display name | Human-readable name |
| Purpose | Why the element exists and when to use it |
| Category | Visual, structural, informational or interaction-bearing |
| Canonical owner | One JS/CSS/token source or an explicit source set with non-overlapping responsibilities |
| Public API | Factory, markup function, class contract or documented composition interface |
| Anatomy | Required parts and their roles |
| Variant axes | Supported configuration dimensions and allowed values |
| Tier support | Explicit supported tiers or verified inherited behavior |
| Geometry owner | Canonical tokens/family metrics that determine dimensions |
| State model | Applicable states and their source |
| Accessibility | Role, name, labeling, keyboard and decorative semantics |
| Dependencies | Required tokens, factories and load order |
| Consumers | Known primitives, families, modules and compositions |
| Exceptions | Exact property, scope, reason and evidence |
| Tests | Unit/source, integration and visual test references |
| Status | Implemented/verified, implemented/unverified, planned, deprecated or historical |

Do not invent a field value to make the record appear complete. Mark unknowns as unverified and assign the correct source audit.

## 5. Ownership and single-source rules

1. Each element has one canonical implementation owner.
2. Shared geometry is implemented in the element's canonical source or in a more global owner where appropriate.
3. Consumers call/import the element API or use its canonical class/token contract.
4. Consumers may provide configuration such as side, direction, label, disabled predicate, selected value or size only where the API supports it.
5. Consumers must not reproduce SVG paths, rail markup, label markup, tooltip CSS or state timers.
6. A thin adapter may preserve a consumer-facing API, but it must delegate to the canonical owner and must not become another implementation.
7. A specimen/gallery may compose existing factories; its own CSS owns gallery layout only.
8. When two elements share a genuine contract, extract the common owner once. Do not force unrelated shapes into a generic abstraction merely because they look similar.
9. If an element is retired or renamed, migrate every consumer and test before removing the old API.

### Current canonical examples

- StudioRailElements in studio-rail-elements.js owns chevron SVG creation, directional rail construction, icon/disclosure rail markup, and disclosure/reset/icon button factories.
- StudioChevronButtons in chevron-buttons.js is a compatibility/consumer adapter to StudioRailElements.createChevronRail; it is not a second chevron implementation.
- StudioSideLabels in side-labels.js exposes the selectable side-label treatment registry. The Field Labels specimen owns its settings and live preview.
- Four-Arrow Attention Toggle (`toolbox-transform-toggle-rail-button`) is the default interactive gallery specimen created by `StudioRailElements.createToolboxTransformButton`. It is one accessible disclosure button with `aria-expanded`, paired decorative four-arrow SVG states, reversible 600ms spin/fade motion and reduced-motion support. It is stationary until clicked.
- Four-Arrow Continuous Animation (`toolbox-transform-spin-rail-button`) is a separate explicitly labelled looping specimen created by `StudioRailElements.createToolboxTransformSpinButton`; it must not replace the interactive toggle.
- Download Split Icon & Animation (`download-arrow-rail-button`) is created by `StudioRailElements.createDownloadButton`. Its arrow motion runs three 1.5-second cycles (4.5 seconds total); the Fill Bar keeps its independent 3-second infinite animation.
- StudioReusableElements is a gallery/specimen registry; it reuses existing factories and does not own their internal behavior.
- Slider Value Readout (`slider-value-readout`) and Slider Input Value Readout (`slider-value-input-readout`) are paired informational / interaction-bearing Elements. Their canonical geometry is a 7:4 footprint: width `calc(var(--sc-height) * 1.75)`, height `var(--sc-height)`. The width is a property-scoped exception to square rail geometry; all typography, stroke, fill, focus and tier values remain sourced from the global defaults and slider family owner. The read-only output is created by StudioSlider; the editable input is created by StudioSliderInput. Both are registered in the Elements gallery and share the same width contract.
- StudioImageDisplay in studio-image-display.js owns the reusable black image/thumbnail frame and its validated 16:9, 1:1 and 9:16 aspect-ratio variants; studio-image-display.css owns only that element's frame/media treatment.

## 6. Inheritance and size tiers

Elements inherit the Global Source of Truth unless an explicit element-owned rule exists.

The canonical global tiers are:

| Tier | Reference height |
|---|---:|
| Titanic | 92px |
| Macro | 76px |
| Supreme | 60px |
| Standard | 44px |
| Medium | 36px |
| Compact | 28px |
| Mini | 20px |
| Micro | 12px |

These are global reference heights, not a promise that every element is square or supports all eight tiers. Element families may use:
- Full control height.
- Square rail face.
- Divider-inclusive split track.
- Icon glyph size derived from height.
- A family-specific metric.
- A property-scoped fixed value.

Use canonical tokens and family metrics. Do not calculate and hardcode a second set of dimensions in each consumer.

### 6.1 Geometry inheritance

- Use the shared tier stroke, radius, focus and spacing tokens.
- A square icon/rail face uses its canonical 1:1 face metric; a full-width split shell may allocate space around it.
- A split rail track includes the shared divider relationship; do not substitute control height for track width.
- Chevron glyph size and stroke use the canonical rail-chevron tokens, not generic icon stroke guesses.
- A component's internal dimensions remain component-owned even when the element is used inside it.
- Responsive layout is separate from global tier selection.

### 6.2 Property-scoped geometry exceptions

An Element may explicitly break a general geometry default when its reusable purpose requires a different shape. The exception must be narrow and measurable, and must not create a parallel typography or visual-default system.

**Slider numeric readouts** are the canonical wide-value example:
- Height remains the selected global tier height.
- Width is exactly 1.75 times that height (7:4 width-to-height ratio).
- The geometry exception applies only to the readout's footprint; text size, weight, family, line height, tracking, case, text stroke, colors, radius and focus continue to use their global tier tokens and slider family defaults.
- The same dimensions apply to the read-only output and editable input variants.
- Do not reduce the text size to preserve a square. Do not let the exception leak to adjacent action rails, which remain canonical square split tracks.

### 6.3 Tier support

For every element, explicitly record one of:
- **All eight:** verified at all canonical tiers.
- **Supported subset:** list exact supported tiers.
- **Inherits:** uses canonical consumer tier without independent tier behavior.
- **Fixed:** property-scoped fixed value and reason.
- **Unverified:** no tier-support claim yet.

Do not infer element support from the global ladder or from a single screenshot.

## 7. Variants and settings

Variant axes must describe real differences in anatomy, behavior or meaning. They must not expose impossible combinations.

For every axis:
- List valid values.
- Define a default only if the canonical source establishes one.
- Define interactions with other axes.
- Explain incompatible combinations.
- Identify whether the choice changes markup, style, behavior, or only content.
- Keep settings in the owner that can enforce valid combinations.

Example: Field Labels has different option sets for single-row controls and multiline/container controls. A side label is not merely hidden with CSS for single-row controls; it is excluded from that family's valid configuration.

Do not turn every permutation into a separate catalog specimen. Prefer one settings-driven specimen when the variants are mutually exclusive options of one element contract.

## 8. State and interaction contract

Elements may be decorative, informative or interactive. Do not assign every state to every element.

Applicable state vocabulary includes:
- Rest.
- Hover.
- Focus-visible.
- Pressed/active.
- Selected/checked.
- Disabled.
- Expanded/collapsed.
- Error/status where semantically applicable.
- Loading where the owner explicitly supports it.

Rules:
- Decorative elements are not keyboard stops and are hidden from assistive technology when their meaning is already conveyed by the parent.
- Interactive elements use native controls where possible and expose accessible names and state.
- Disabled state must be conveyed through actual disabled semantics for buttons/inputs, not color alone.
- Focus must remain visible and must not be simulated only by hover.
- Parent/child interaction ownership must be explicit; clicking a label wrapper must not unexpectedly activate a nested action.
- Nonessential motion respects reduced-motion preferences.
- Do not add click handlers to a decorative glyph or non-interactive rail wrapper.

## 9. Accessibility contract

Every element record must answer:
1. Is it decorative or meaningful?
2. If meaningful, where is its accessible name or description supplied?
3. Does it have a native interactive element?
4. What role/state attributes are required?
5. Is the element independently focusable?
6. What happens to keyboard focus when its configuration changes?
7. Does it remain understandable without color or animation?
8. Does it respect reduced motion and zoom/reflow?

Use aria-hidden="true" for decorative SVG/glyph content when the parent already supplies the accessible name. Use a real label association for editable controls when the element is functioning as their label. Use an aria-hidden span for purely visual label text attached to a non-editable/read-only surface unless the surface has a separate semantic labeling requirement.

## 10. Authoring workflow

### Create

1. Search the existing element, primitive, component and family sources.
2. Identify all similar implementations and their consumers.
3. Decide whether the feature is an Element, a component variant, or local markup.
4. Write the element contract and compatibility matrix before implementation.
5. Select one canonical owner and its dependencies.
6. Reuse canonical tokens, factories and markup.
7. Implement only the smallest reusable API.
8. Add unit/source tests and consumer regression tests.
9. Add a catalog specimen only when it improves inspection or comparison.
10. Update the Elements index, source map, Intelligence routes and relevant family/composition docs.

### Adjust

- Preserve element identity and public API unless a deliberate migration is approved.
- Change the narrowest owner.
- Inspect all consumers and family variants.
- Preserve unrelated inherited properties and state semantics.
- Add/update tests for the changed contract and affected consumers.
- Update docs and specimens with the same commit.

### Redesign

- State why the existing contract cannot satisfy the need.
- Compare reuse, extension and replacement.
- Record compatibility and migration implications.
- Preserve consumers until a tested migration is complete.
- Do not silently redefine a shared element because one composition needs a different layout.

## 11. Consumer integration

A consumer is responsible for:
- Choosing a supported element variant.
- Supplying required content, labels and configuration.
- Providing its own semantic control/action where appropriate.
- Allocating layout space and placement.
- Mapping consumer state to the element's supported state inputs.
- Ensuring the resulting control is accessible in context.

An element is responsible for:
- Rendering its declared anatomy.
- Applying canonical element-owned geometry and visual treatment.
- Enforcing valid variant combinations.
- Exposing its documented state and accessibility hooks.
- Remaining consistent across consumers.

A composition can position a rail or label and reserve its column width. It cannot redefine the rail's square face, icon stroke or keyboard behavior. The component consuming the rail still owns its value/action and accessible semantics.

## 12. Anti-patterns

- Rebuilding the same chevron SVG in each consumer.
- Copying a rail's border, dimensions or divider CSS into a family stylesheet.
- Treating a thin adapter as a second canonical implementation.
- Creating separate catalog entries for variants that belong in one settings-driven specimen.
- Calling a full interactive button an icon element.
- Making a composition own child geometry to solve spacing.
- Inferring all-tier support from a single Standard specimen.
- Adding an unsupported variant to a selector because it seems visually possible.
- Creating a new global token for one consumer's local spacing.
- Using !important, transforms or arbitrary offsets to compensate for a broken shared metric.
- Claiming a tooltip delay, touch dismissal or keyboard contract that has not been implemented and tested.

## 13. Maintenance and change gates

A change to a shared element requires:
- Current source and import/consumer audit.
- Contract update when the public API, variant set, state or geometry changes.
- Tests for the element and every direct consumer family.
- Eight-tier coverage where the element claims global tier support.
- Visual/browser verification for changes to geometry, positioning, clipping or motion.
- Accessibility verification for role, name, focus, state or keyboard changes.
- Update to the Elements index and source references.
- Explicit status for unresolved drift or unsupported behavior.

The Global Source of Truth remains the only normative global-defaults authority. This document is normative only for element-specific contracts and authoring.


### Rail Elements library registration

The canonical rail factories mount a dedicated direct-child section with `data-primitive="StudioRailElements"` and `data-subgroup="03"` inside `#direct-primitives`. The Elements group consumes it as **03 Rail Elements**. Every specimen is a standalone row built with the shared `sc-reusable-element` copy/stage structure and canonical rail factory; preserve the shared black border/separator, typography and spacing treatment. The subgroup includes the Download Split Icon, Four-Arrow Attention Toggle and Four-Arrow Continuous Animation. Do not move these specimens into the general Reusable Elements gallery or wrap them in invented split-rail compositions.

## 14. Element identity within the building-block taxonomy

An Element is a reusable feature classification; **building block** describes its contextual reuse role. An Element can be consumed by many primitives, components, modules, and compositions without changing its identity or canonical owner. It is intended to be a recurring part of a larger design, not a complete task-oriented control. Showing an Element by itself in a catalog is an inspection specimen, not proof of a standalone control API.

Keep the taxonomy boundaries explicit:
- A complete control with its own task, value/state, interaction, and accessibility contract is a primitive/component, even when it contains Elements.
- A family groups related components by shared task, interaction model, anatomy, or source ownership.
- A module groups related content or controls under a module-level contract.
- A composition arranges/orchestrates multiple building blocks and may contain mixed child tiers.
- A Compound is the strict assembly pattern of exactly two existing same-tier components connected with one continuous shared outer perimeter; it is not a new Element or generic composition class.

Use [Building Blocks](./building-blocks.md) for the full crosswalk and terminology decisions. Keep version lineage, variants, runtime states, canonical tiers, and composition reference tiers separate. Do not promote a consumer-specific feature into a new Element unless it passes the existing admission test and has one reusable contract/source owner.
