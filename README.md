# Studio Controls — Confirmed Primitive Library

A standalone, source-led reconstruction of ViewTube Studio Controls primitives and separately catalogued control families. The upstream application is inspected for exact token, primitive and stylesheet contracts; this project does not import ViewTube runtime code.

## Phase 1: Direct Primitives only

- `StudioSplitButton` — native button perimeter with shared face-only split geometry.
- `StudioTextInput` — native simple, floating-label and fixed-label input variants.
- `StudioTextArea` — native multiline simple, floating-label and fixed-label writing surfaces.
- `StudioSliderInput` — reset-left slider with divided up/down chevrons and an editable numeric value cell sharing the slider value.
- `StudioDropdown` — single-select listbox and split-rail arrangements.
- `StudioTopSplitModule` — four header layouts, default/accent tone and separate white body.
- `StudioCollapsingTopSplitModule` — native `details/summary` disclosure module.
- `StudioSegmentedButton` — exclusive ALL / PROJECTS / CONTENT / DOCS / VIDEO / FAVORITES selection with measured, multi-row label fitting in standard and split-left layouts.
- `StudioSegmentedMultiSelect` — independent ALL / PROJECTS / CONTENT / DOCS / VIDEO / FAVORITES selection with measured, multi-row label fitting in standard and split-left layouts.
- `StudioSpectrumTag` — donor-backed 16px/20px metadata tag with continuous alphabetical spectrum color identity; intentionally separate from `StudioCloseableBadge`.\n- `StudioOverlays` — standalone tooltip, popover, modal, drawer, alert and toast-stack APIs with a five-tier overlay contract.

The overlay family uses the five source-supported tiers: Supreme, Standard, Compact, Mini and Micro. The global settings UI also retains the existing Titanic, Macro and Medium options for legacy families; each family exposes only its supported variants. StudioSpectrumTag is a documented Vault-specific geometry exception, not a global size tier.

## Run

Open `index.html` in a browser or serve the repository root with a static file server. No build step or runtime dependency is required.

## Test

Requires Node.js 18 or newer:

```sh
npm test
```

## Architecture

- `tokens.css` — one local global token authority, pair variables, five source-supported overlay tiers and three legacy/extended tiers\n- `overlays-feedback.css` / `overlays-feedback.js` — token-driven overlay presentation, accessible interaction helpers and toast manager
- `studio-controls.css` — consolidated standalone geometry and states
- `studio-rail-elements.js` / `studio-rail-elements.css` — canonical square icon, disclosure, directional-chevron and reset rail factories/states
- `spectrum-tags.css` — donor-exact StudioSpectrumTag geometry and specimen layout
- `spectrum-tags.js` — ViewTube alphabetical resolver, 12-color spectrum and standalone tag renderer
- `app.js` — six direct primitive specimens and interactions
- `binary-controls.js` — 20 Standard binary-control specimens with four skins and interaction animations
- `segmented-controls.js` — four six-option text segmented specimens plus an icon-only segmented button group, Lucide icon mapping, per-option split icon sections, measured row packing and keyboard navigation
- `index.html` — Direct Primitives library, including the Overlays & Feedback family\n- `reference-html/overlays-feedback/studio-overlays-feedback.html` — self-contained overlay reference specimen
- `docs/studio-spectrum-tag-system.md` — source contract, alphabetical interpolation and exception geometry
- `docs/source-research-and-implementation-blueprint.md` — source audit and implementation blueprint
- `docs/confirmed-primitive-library-rebuild.md` — project plan and acceptance criteria
- `docs/studio-controls-stability-plan.md` — behavior-preserving repository stabilization plan and audit gates
- `docs/studio-controls-stability-audit.md` — initial file inventory, candidate conflicts and audit status register
- `docs/skills/studio-controls-intelligence/SKILL.md` — master adaptive engineering and creative skill for repository maintenance, architecture, prototypes, and extensions
- `docs/skills/studio-controls-stabilization/SKILL.md` — specialist skill for behavior-preserving cleanup and maintenance work
- `tests/` — dependency-free source-contract tests

The library keeps direct primitives and related control families in one catalog. Segmented Controls are inventoried with Buttons; numeric counters, sliders and slider-input combinations are inventoried with Number Controls; binary controls and word toggles are inventoried with Switches and Toggles. These families consume the same five global size tiers and shared geometry tokens.

## Inventory groups and cross-classification

The library inventory is organized by primary interaction family rather than by implementation file:

1. **Buttons** — standard/split/icon buttons and segmented button groups.
2. **Text fields** — text inputs, text areas and text boxes.
3. **Elements** — reusable field labels, helper text, and indicators.
4. **Overlays & Feedback** — tooltips, popovers, modals, drawers, alerts and toast stacks.
5. **Modules** — panels, toolbox/sub-toolbox modules, split modules and AI modules.
6. **Number controls** — numeric counters, sliders, and the combined Slider + Number Input.
7. **Switches and toggles** — binary controls and RectSwitch.
8. **Word controls and toggles** — word toggles and their source-faithful variants.
9. **Dropdowns** — dropdowns, selectors, multi-dropdowns and Publisher Bar.
10. **Tags and badges** — spectrum tags, editable tags and closeable badges.
11. **Compositions** — multi-primitive layouts and end-to-end composed workflows.

A specimen has one primary inventory placement. A composition may also carry a secondary classification when its interaction contract belongs to another family. Publisher Bar is the explicit exception: its primary placement is **Dropdowns** because it is an anchored, expandable menu; it is also a **Composition** because its date/time scheduling surface composes several primitives. The Compositions group links to the same Publisher Bar specimen instead of mounting a duplicate. The `data-library-secondary-groups` attribute records this cross-classification for future inventory tooling.
