# Studio Controls — Confirmed Primitive Library

A standalone, source-led reconstruction of ViewTube Studio Controls primitives and separately catalogued control families. The upstream application is inspected for exact token, primitive and stylesheet contracts; this project does not import ViewTube runtime code.

## Phase 1: Direct Primitives only

- `StudioSplitButton` — native button perimeter with shared face-only split geometry. Ten named Vol IV glass face variants share the 40% translucent highlight and hard horizontal divide; see `docs/studio-split-button-glass-variants.md` and `reference-html/buttons/studio-split-glass-variants.html`.
- `StudioFillBar` — shared split-button foundation with five progress layouts, a non-split Standard inline-value variant, and an animated Download action.
- `StudioTextInput` — native simple, floating-label and fixed-label input variants.
- `StudioTextArea` — native multiline simple, floating-label and fixed-label writing surfaces.
- `StudioSliderInput` — reset-left slider with divided up/down chevrons and an editable numeric value cell sharing the slider value.
- `StudioDropdown` — single-select listbox and split-rail arrangements.
- `StudioLocationInput` — searchable location combobox with ranked local results, eight-tier field/menu sizing and injectable provider seam.
- `StudioTopSplitModule` — four header layouts, default/accent tone and separate white body.
- `StudioCollapsingTopSplitModule` — native `details/summary` disclosure module.
- `StudioSegmentedButton` — exclusive ALL / PROJECTS / CONTENT / DOCS / VIDEO / FAVORITES selection with measured, multi-row label fitting in standard and split-left layouts.
- `StudioSegmentedMultiSelect` — independent ALL / PROJECTS / CONTENT / DOCS / VIDEO / FAVORITES selection with measured, multi-row label fitting in standard and split-left layouts.
- `StudioSpectrumTag` — donor-backed 16px/20px metadata tag with continuous alphabetical spectrum color identity; intentionally separate from `StudioCloseableBadge`.

The eight global tiers, smallest to largest, are Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. Each family exposes only its source-supported variants; the project does not force every primitive into a generic split enum. StudioSpectrumTag is a documented Vault-specific geometry exception, not a sixth global size tier.

## Run

Open `index.html` in a browser or serve the repository root with a static file server. No build step or runtime dependency is required.

## Test

Requires Node.js 18 or newer:

```sh
npm test
```

## Architecture

- `tokens.css` — one local global token authority, pair variables, eight tiers and the explicitly scoped Location Input focus token
- `location-input.js` / `location-input.css` — searchable combobox, ranked local mock provider, keyboard navigation and shared dropdown-layer integration
- `docs/location-input.md` — Location Input ownership, behavior, provider and verification contract
- `tests/location-input.test.mjs` — Location Input filtering and ranking regression tests
- `studio-controls.css` — consolidated standalone geometry and states
- `studio-rail-elements.js` / `studio-rail-elements.css` — canonical square icon, disclosure, directional- and double-chevron, reset and AM/PM toggle rail factories/states, including the combined Rail element buttons specimen with a shared outer border
- `studio-fillbar.js` / `studio-fillbar.css` — canonical StudioFillBar renderer, seven variants, three-second progress animation and shared eight-tier split geometry
- `studio-rail-elements-specimen.js` — Rail Elements inventory specimen, including the standalone AM/PM Toggle Rail
- `docs/studio-ampm-toggle-rail-element.md` — AM/PM Toggle Rail anatomy, API, ownership and Publisher Bar integration contract
- `docs/double-chevron-rail-elements.md` — First/Last double-chevron Rail Elements and expandable rail-cell geometry
- `interactive-checklist.js` / `interactive-checklist.css` — source-backed interactive checklist composition and standalone completion-bar element
- `side-labels.js` / `side-labels.css` — colored L7 SPINE and black L24 EDGE TAPE side labels, shown in Field Labels and as text-area, text-box and container variants
- `spectrum-tags.css` — donor-exact StudioSpectrumTag geometry and specimen layout
- `spectrum-tags.js` — ViewTube alphabetical resolver, 12-color spectrum and standalone tag renderer
- `app.js` — six direct primitive specimens and interactions
- `binary-controls.js` — 20 Standard binary-control specimens with four skins and interaction animations
- `segmented-controls.js` — four six-option text segmented specimens plus an icon-only segmented button group, Lucide icon mapping, per-option split icon sections, measured row packing and keyboard navigation
- `index.html` — Direct Primitives library
- `studio-image-display.js` / `studio-image-display.css` — canonical reusable image/thumbnail frame with 16:9 landscape (default), 1:1 square and 9:16 vertical/Shorts variants
- `vault-asset-grid.js` / `vault-asset-grid.css` — existing seven-column Vault Asset Grid composition; retained unchanged alongside the additive Split Rail Grid
- `vault-split-grid.js` / `vault-split-grid.css` — six-column StudioVaultSplitGrid composition with mixed-tier children, pin strip, selection, thumbnail ratio, metadata and tags
- `docs/vault-asset-grid-composition.md` — existing Vault Asset Grid ownership, Standard reference tier, Supreme child origins and interaction contract
- `docs/vault-split-grid.md` — StudioVaultSplitGrid anatomy, geometry, building blocks and interaction contract
- `reference-html/vault/vault-asset-grid-standard.html` — approved standalone Standard composition reference
- `reference-html/vault/vault-asset-grid-split-rail-v4.html` — exploratory Split Rail Icon Grid design reference, created 2026-12-30
- `studio-reusable-elements.js` / `studio-reusable-elements.css` — reusable Elements subgroup, composed from canonical rail, slider, toggle, counter, button, module, badge, overlay and image-display sources
- `calendar-thumbnail-event-chip.js` / `calendar-thumbnail-event-chip.css` — ViewTube-derived thumbnail event chip Element; inherits all eight global tiers and uses a scoped 16:9 media-face exception
- `docs/calendar-thumbnail-event-chip-element.md` — event-chip anatomy, global-token inheritance, API and fixed media-ratio exception
- `vault-studio-components.js` / `vault-studio-components.css` — source-led Vault Progress Bar variants, Drop Zone, Workbench Slider Bars, aspect-ratio segmented buttons, Storyboard Thumbnail/Reel, Color Picker Row and Spectrum Strip
- `vault-card-field-toolbox-switches.js` / `vault-card-field-toolbox-switches.css` — Card Fields (TAGS, NOTES, SIZE, STAGE) and twelve Toolbox setting boxes; each reuses the canonical round Studio Binary Controls switch
- `docs/vault-card-field-toolbox-switches.md` — source mapping, composition ownership, eight-tier inheritance and interaction contract
- `reference-html/vault/vault-card-field-toolbox-switches.html` — standalone source-backed Card Fields and Toolboxes composition reference
- `docs/vault-studio-components.md` — Vault component source mapping, ownership, interaction contracts and acceptance gates
- `reference-html/vault/vault-studio-components-reconstruction.html` — standalone exploratory Vault component reconstruction
- `closeable-badges.js` / `closeable-badges.css` — canonical VIDEO badge specimen; X circle/glyph ratios and 2.34 stroke match the ViewTube application
- `editable-closeable-badges.js` / `editable-closeable-badges.css` — VIDEO editable/ranked variants; pencil glyph is slightly larger with a subtly lighter stroke, and five rank samples use the official rank-color resolver
- `docs/editable-closeable-badge.md` — VIDEO badge anatomy, ViewTube X parity, pencil refinement, rank variants, source reuse, API and verification contract
- `docs/studio-spectrum-tag-system.md` — source contract, alphabetical interpolation and exception geometry
- `docs/studio-badge-system.md` — badge primitives, split layouts and badge-switch composition
- `docs/interactive-checklist-composition.md` — checklist anatomy, source references and exact component size tiers
- `docs/source-research-and-implementation-blueprint.md` — source audit and implementation blueprint
- `docs/confirmed-primitive-library-rebuild.md` — project plan and acceptance criteria
- `docs/studio-controls-stability-plan.md` — behavior-preserving repository stabilization plan and audit gates
- `docs/studio-controls-stability-audit.md` — initial file inventory, candidate conflicts and audit status register
- `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` — single normative authority for global defaults, eight tiers, geometry, appearance, interaction, family defaults and exceptions
- `docs/studio-controls-design-system-foundation.md` and `docs/studio-controls-global-defaults-and-exception-index.md` — compatibility pointers to the consolidated source of truth
- `docs/skills/studio-controls-intelligence/references/element-image-display-system.md` — image/thumbnail frame contract, aspect ratios, API, ownership and visual QA
- `docs/studio-controls-authoring-guide.md` — source-first authoring and verification workflow
- `docs/skills/studio-controls-intelligence/SKILL.md` — master adaptive engineering and creative skill for repository maintenance, architecture, prototypes, and extensions
- `docs/skills/studio-controls-stabilization/SKILL.md` — specialist skill for behavior-preserving cleanup and maintenance work
- `tests/editable-closeable-badge.test.mjs` — source contract for subgroup placement, canonical clone reuse, identical action-circle styling and inline editing
- `tests/` — dependency-free source-contract tests

The library keeps direct primitives and related control families in one catalog. Segmented Controls are inventoried with Buttons; numeric counters, sliders and slider-input combinations are inventoried with Number Controls; binary controls and word toggles are inventoried with Switches and Toggles. These families consume the same eight global size tiers and shared geometry tokens.

## Vault Asset Grid replacement

The existing seven-column Vault Asset Grid remains active and unchanged. StudioVaultSplitGrid is a separate, additive six-column composition in Compositions; it does not replace or modify the existing grid. The former List + Filmstrip runtime remains removed from active imports and the Compositions selector. Historical Vault HTML donor files remain preserved and indexed under `reference-html/vault/`; the approved Standard reference for the existing grid is `reference-html/vault/vault-asset-grid-standard.html`.

## Inventory groups and cross-classification

The library inventory is organized by primary interaction family rather than by implementation file:

1. **Buttons** — standard/split/icon buttons and segmented button groups.
2. **Text fields** — text inputs, text areas and text boxes.
3. **Elements** — individual reusable split-rail faces, slider value/input readouts, bar-toggle cells, word-toggle label cells, counter value faces, button text faces and canonical badge elements; field labels, tooltips, status indicators and other element families are catalogued only when their standalone source renderers are verified.
4. **Overlays & Feedback** — tooltips, popovers, modals, drawers, alerts and toast stacks.
5. **Modules** — panels, toolbox/sub-toolbox modules, split modules and AI modules.
6. **Number controls** — numeric counters, sliders, and the combined Slider + Number Input.
7. **Switches and toggles** — binary controls and RectSwitch.
8. **Word controls and toggles** — word toggles and their source-faithful variants.
9. **Dropdowns** — dropdowns, selectors, multi-dropdowns and Publisher Bar.
10. **Tags** — spectrum tags, editable tags and closeable tags. The closeable badge is subgroup 2; its editable clone is displayed within that same subgroup.
11. **Badges** — square icon badges, split badges and the badge-switch composition.
12. **Compositions** — multi-primitive layouts and end-to-end composed workflows.

A specimen has one primary inventory placement. A composition may also carry a secondary classification when its interaction contract belongs to another family. Publisher Bar is the explicit exception: its primary placement is **Dropdowns** because it is an anchored, expandable menu; it is also a **Composition** because its date/time scheduling surface composes several primitives. The Compositions group links to the same Publisher Bar specimen instead of mounting a duplicate. The `data-library-secondary-groups` attribute records this cross-classification for future inventory tooling.


## VueTube source controls

- `vue-tube-source-controls.js` / `vue-tube-source-controls.css` — active VueTube `StudioSplitAccordion`, `StudioCheckboxCard`, and `StudioResourceSplitButton` reconstructions, registered in their primary inventory groups and adapted to all eight global tiers.
- `docs/vue-tube-source-controls.md` — source mapping, behavior, ownership and tier adaptation contract.
- `tests/vue-tube-source-controls.test.mjs` — integration and source-contract tests for the three controls.


## Optional external Agent Skills

The repository includes an independently managed, opt-in integration for [mblode/agent-skills](https://github.com/mblode/agent-skills), pinned to `a9b041ecba47e8ee8aef5e65697a38f999d80b85`. It is disabled by default and is not a runtime or workflow dependency. See [integration policy](docs/agent-skills/README.md), [skill catalogue and compatibility map](docs/agent-skills/skill-catalog.md), [mode configuration](docs/agent-skills/agent-skills.config.json), and the [native Intelligence bridge](docs/skills/studio-controls-intelligence/references/external-agent-skills-bridge.md). The optional upstream checkout instructions are in [optional/README.md](optional/README.md).
