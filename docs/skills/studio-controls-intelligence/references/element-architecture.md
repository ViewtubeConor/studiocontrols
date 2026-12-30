# Elements Architecture — Intelligence Reference Index

**Status:** System reference and task router  
**Scope:** Reusable visual, structural and interaction building blocks used by Studio Controls primitives, components, modules and compositions.  
**Implementation baseline:** Repository main, inspected 2026-12-29.

This is the entry point for all Elements work in the Studio Controls Intelligence System. It routes to focused normative references; it does not duplicate their detailed rules.

## Core principle

**An Element is a reusable design or interaction building block with one canonical owner and many consumers.**

Elements can be used inside multiple primitives, components, families, modules and compositions. An Element is not automatically a standalone control, a component, or a separate library specimen. Its identity comes from its reusable contract and canonical source—not from the number of places it appears.

Examples include:
- Field-label treatments and label placement behavior.
- Directional chevrons and shared icon rails.
- Icon glyphs and icon-bearing structural regions.
- Tooltip treatments.
- Reusable value cells, track sections, reset faces, text cells and other extracted structural details.

An element may itself be assembled from canonical primitives or components. That does not make its consumers responsible for reimplementing it.

## Reference map

- [Elements Design & Authoring System](./elements-design-and-authoring-system.md) — foundational contract: taxonomy, admission, ownership, inheritance, variants, tier behavior, source architecture, authoring, maintenance and governance.
- [Element Label System](./element-label-system.md) — Field Labels settings, single-row and multiline compatibility, Floating / Fixed Floating / Fixed / Side Label treatments, placement, accessibility and the L7 SPINE / L24 EDGE TAPE variants.
- [Element Chevron & Rail System](./element-chevron-rail-system.md) — canonical directional glyphs, rail anatomy, square faces, split tracks, divider ownership, reset/disclosure/icon rail factories, shared consumers and state behavior.
- [Element Icon System](./element-icon-system.md) — icon glyphs, semantic versus decorative use, icon containers, square icon-button boundary, sizing, stroke, alignment and selected state.
- [Element Tooltip System](./element-tooltip-system.md) — currently implemented tooltip treatments, their owners and consumer rules; separates verified specimens from behavior that still requires a dedicated contract.
- [Elements Testing & Visual QA](./element-testing-and-visual-qa.md) — source tests, consumer regression, tier coverage, interaction/accessibility checks, browser evidence and change gates.

## System boundaries

| Layer | Responsibility | Example |
|---|---|---|
| Token | Shared value or metric | Tier height, icon stroke, rail glyph ratio |
| Element | Reusable visual/structural/interaction feature | Chevron rail, field label, tooltip treatment |
| Primitive | Complete semantic control with a core interaction | Button, text input, checkbox |
| Component | Stable implementation/API for a control or grouped control | Square icon button, dropdown |
| Family | Related controls with shared task/anatomy rules | Buttons, Text Fields, Number Controls |
| Module | Functional section containing related controls/content | Panel module |
| Composition | Coordinated arrangement and orchestration of child systems | Interactive Checklist |

A square icon button is a complete interactive control, not merely an icon element. The glyph and square icon container may be reusable elements; the button owns its action, accessible name and pressed state. A field-label treatment is an element; the Text Input or Text Area remains the semantic control.

## Which reference to load

| Assignment | Read |
|---|---|
| Create, classify or redesign an element | Design & Authoring System + relevant specialist reference |
| Change Field Labels or their settings | Label System + Design & Authoring System |
| Change chevrons, directional rails, reset or disclosure rails | Chevron & Rail System + Testing & Visual QA |
| Change icon glyphs or icon containers | Icon System + Chevron & Rail System where rails are involved |
| Change tooltip appearance or behavior | Tooltip System + relevant consumer contract |
| Change shared element source or API | Design & Authoring System + Testing & Visual QA + all consumer tests |
| Add an element to the Elements catalog | Design & Authoring System + Testing & Visual QA |
| Use an element inside a composition | Relevant element reference + composition ownership/scaling references |

## Protected architecture rules

- Global defaults and canonical tokens remain authoritative; element references specialize only explicitly owned properties.
- Every element has one canonical source for its implementation and shared behavior.
- Consumers reuse the canonical source; they do not copy its markup, SVG path, CSS geometry, state logic or configuration.
- An Elements catalog specimen is a demonstration, not an alternate implementation.
- Element identity, semantic responsibility and supported variant axes are explicit.
- Global size tiers are the eight canonical tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. Family support must be verified, not inferred.
- Element geometry uses canonical family metrics and tokens; no private tier ladder or custom intermediate size.
- Composition layout may position or allocate space for an element, but must not take ownership of the element's internal geometry or semantics.
- Exceptions are narrow, property-scoped, source-grounded and tested.
- Source facts, intended policy, planned behavior and unresolved drift are labeled separately.
- Shared-source changes require regression checks for all direct consumers.

## Current implementation map

| Element area | Canonical source / owner | Current evidence |
|---|---|---|
| Directional chevrons, disclosure/reset/icon rail factories | studio-rail-elements.js → StudioRailElements | Implemented; shared-source and geometry tests exist |
| Four-Arrow Attention Toggle | studio-rail-elements.js → StudioRailElements.createToolboxTransformButton; studio-rail-elements.css | Default stationary square disclosure button; reversible 600ms outward/inward four-arrow spin/fade, reduced-motion support; O3 specimen `toolbox-transform-toggle-rail-button` |
| Four-Arrow Continuous Animation | studio-rail-elements.js → StudioRailElements.createToolboxTransformSpinButton; studio-rail-elements.css | Separate explicitly labelled looping four-arrow specimen; O3 specimen `toolbox-transform-spin-rail-button` |
| Download Split Icon & Animation | studio-rail-elements.js → StudioRailElements.createDownloadButton; studio-rail-elements.css | Three 1.5-second arrow cycles (4.5 seconds total), separate from Fill Bar's 3-second infinite loop; O3 specimen `download-arrow-rail-button` |
| Chevron consumer adapter | chevron-buttons.js → StudioChevronButtons | Thin adapter to StudioRailElements.createChevronRail; not a second implementation |
| Field Labels settings and live preview | field-labels.js, field-labels.css | Implemented; two independently configured families |
| Side-label treatments | side-labels.js, side-labels.css | Implemented; L7 SPINE and L24 EDGE TAPE |
| Reusable element specimens | studio-reusable-elements.js, studio-reusable-elements.css | Implemented; gallery layout only, factories own element internals |
| Slider Value Readout / Slider Input Value Readout | slider-controls.js, slider-input-controls.js, slider-geometry.css, studio-controls.css, studio-slider-input.css | Implemented Elements; shared 1.75:1 tier-height geometry exception; global typography; read-only and editable variants |
| Tooltip specimen registrations | app.js design registry | Implemented specimens; see Tooltip System for limits |
| Bar and panel tooltip styling | studio-controls.css, module-controls.css | Implemented class treatments |
| Icon glyph and button renderers | app.js and StudioRailElements consumers | Implemented; verify exact glyph owner before editing |

The current source load order in index.html places studio-rail-elements.js before chevron-buttons.js, and both before control consumers. Field-label and side-label sources load after app.js; library-groups.js runs after the relevant specimens. Preserve and test dependency order.

## Catalog and classification rules

The Elements group is a place to inspect reusable building blocks and their supported settings. It must not become a second inventory of complete primitives or duplicate family variants. Standalone image containers with an independent public factory belong in Modules, not Elements; see `module-thumbnail-container-system.md`.

- Field Labels is one configurable Elements specimen with two independent families and one live preview per family.
- Colored and black side labels are selectable Field Label treatments, not separate standalone Elements entries.
- Rail element buttons are one combined subgroup backed by StudioRailElements; do not create a separate Chevron Buttons catalog entry.
- Tooltip designs show the standalone bar-value and panel-icon treatments; they do not authorize a new tooltip engine.
- Reusable Elements gallery entries extract parts from canonical factories. The gallery stylesheet owns only specimen layout.
- A visual feature that belongs to a primitive's own API should remain a primitive/component variant unless it has a genuinely independent reusable contract.

## Change discipline

Before modifying an element:
1. Inspect this index and the relevant specialist contract.
2. Read the current canonical source and all direct consumers.
3. Confirm whether the requested change belongs to the element, its consumer, or a higher-level owner.
4. Record supported variants, tiers, states, accessibility semantics and known exceptions.
5. Change the canonical owner once.
6. Run the element tests and every affected consumer/family test.
7. Update source maps and this reference set when ownership or behavior changes.
8. Report exactly what was inspected and verified.

Do not add a parallel source, duplicate registry, wrapper, or compatibility alias without a concrete need and documented migration plan.


### Rail Elements library registration

The canonical rail factories mount a dedicated direct-child section with `data-primitive="StudioRailElements"` and `data-subgroup="03"` inside `#direct-primitives`. The Elements group consumes it as **03 Rail Elements**. Every specimen is a standalone row using the shared reusable-element copy/stage structure and canonical black border/separator treatment. The Download Split Icon, Four-Arrow Attention Toggle and Four-Arrow Continuous Animation belong here—not in the general Reusable Elements gallery or an invented split-rail composition.

## Building-block taxonomy boundary

An Element is one reusable feature classification in the system taxonomy. **Building block** is the role an existing Element, primitive, component, module, or composition plays when reused inside a larger design; it is not another layer. Elements are recurring features intended for use within larger controls or layouts, not complete task-oriented controls merely because a gallery can display them independently. A gallery entry remains a specimen, not a new implementation.

For the full taxonomy crosswalk—including the strict two-component Compound pattern, tools, specimens, version/variant/state distinctions, and tier terminology—use [Building Blocks](./building-blocks.md). Preserve the Element-specific source, API, consumer, and admission contracts in [Elements Design & Authoring System](./elements-design-and-authoring-system.md). A complete interactive control remains a primitive/component; a coordinated arrangement remains a module/composition.
