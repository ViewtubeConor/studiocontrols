# Studio Controls Design System Foundation

**Repository:** ViewtubeConor/studiocontrols  
**Branch basis:** main  
**Document role:** design-system foundation and architecture map  
**Status:** Working normative guide; implementation facts remain source-backed  
**Last reviewed:** 2026-12-28

## Purpose and boundary

This document describes the design system implemented by this standalone Studio Controls repository. It is not a specification for the ViewTube application, a React component package, or an upstream runtime integration.

Studio Controls is a source-led, standalone HTML/CSS/JavaScript library. It reconstructs and develops a coherent family of controls, reusable elements, modules and compositions using the repository's own files. Upstream ViewTube source may be consulted for provenance and behavioral parity, but it is a donor/reference only. The standalone library must not acquire a ViewTube runtime dependency.

The foundation is organized in this order:

1. Global defaults that apply across the system.
2. The eight canonical size tiers.
3. Shared geometry and registered family exceptions.
4. Primitive, element, component-family and composition architecture.
5. Source ownership, authoring and verification rules.

This document is the design-system map. The Global Defaults & Exception Index is the concise operational register of values and exceptions. The Authoring Guide defines the workflow. Neither document creates a second implementation or token pipeline.

## 1. System identity

Studio Controls uses a neo-brutalist visual language built from:

- White page and module-body surfaces.
- Strong black perimeters, dividers and selected structural treatments.
- A primary/secondary color pair supplied through Pair A and Pair B.
- Heavy Inter typography, uppercase control labels and deliberate text stroke.
- Square icon/action rails and flush split-control construction.
- Fixed global size tiers with source-defined family exceptions.
- Native HTML interaction semantics and explicit keyboard/focus behavior.
- Reusable elements composed into controls and larger layouts.

The system is deliberately not a generic component library in which every control can be converted into every split, tier or visual skin. A family exposes only the variants that its anatomy and behavior support.

## 2. Global design contract

### 2.1 Color ownership

- Primary is Pair A, exposed as --pair-a / --sc-primary.
- Secondary is Pair B, exposed as --pair-b / --sc-secondary.
- The active pair is supplied by the global palette settings and consumed by controls. A component must not invent its own pair or hard-code a replacement palette.
- The default perimeter/divider color is black through --sc-border.
- Default control faces use the primary role; split icon/action rails use the secondary role; module bodies and page surfaces use white.
- Black is an intentional part of the Studio Controls design language. It is used for borders, dividers, text and glyphs, indicator skins, selected/focus treatments and named elements. There is no blanket no-black rule for this repository.
- Spectrum-tag color identity is a separately defined, deterministic exception. It is not an invitation to introduce arbitrary colors into ordinary controls.
- The accent module tone is a named yellow accent, not a third global pair role.

Color changes must be made at the owning token or setting. A local family exception must be named and documented.

### 2.2 Typography

- Font stack: Inter followed by the system UI fallback stack.
- Global control weight: 1000.
- Control labels and tags use uppercase.
- Global tracking is zero.
- Single-line controls use the global single-line line-height of 1.
- Text areas, module-body copy, title/subtitle formats, helper text and labels may use their own documented typography roles.
- Text stroke is part of the tier contract and must not be recreated with local per-component values.
- A text-format setting may select the supported one-line, two-line or title/subtitle presentation. Families consume the shared formatter rather than implementing independent title/subtitle layouts.

### 2.3 Width and alignment

- Full-row width is the default for controls and module surfaces.
- Content/intrinsic width is an explicit family contract, not a default applied to every component.
- Split shells fill their parent; rails occupy their registered tier geometry and the center region flexes.
- Button, badge, icon and rail labels are centered by default.
- Editable text values and multiline writing content are left-aligned.
- A component's face or rail may have a fixed ratio while its containing row remains full width.
- Do not solve a layout problem by shrinking typography or changing a control's semantic alignment.

### 2.4 Surface, stroke and interaction

- Canonical shells use the shared tier stroke and radius.
- Structural perimeters and split dividers use the black border token unless a registered family contract says otherwise.
- Standard split shells have zero internal gap. The 4px spacing unit is used for external composition spacing.
- The focus outline uses the secondary pair and the tier-specific focus width, with zero offset in the base contract.
- Focus must not create layout shift.
- Do not add shadows, fake shadows or positional movement to canonical shells unless a named family/effect explicitly requires it.
- Hover, selected, pressed, disabled and focus treatments must preserve the component's underlying geometry.
- Motion must respect reduced-motion preferences.

### 2.5 Editable fields

The current token contract defines:
- Rest fill: 50% white mixed with 50% primary.
- Focus fill: 70% white mixed with 30% primary.
- Resting text, glyph stroke and caret: primary.
- Focused text and glyph stroke: black; caret remains primary.
- Black perimeter and persistent primary inset stroke.
- Secondary focus outline with zero offset and no geometry shift.

Text inputs, text areas, text boxes and containers are separate field anatomies. Their label placements and split arrangements must be registered by supported field family rather than forced into a universal field template.

## 3. Eight-tier size system

The canonical tier order is smallest to largest:

Micro → Mini → Compact → Medium → Standard → Supreme → Macro → Titanic.

The token source is tokens.css. Every global tier is a named, discrete token set. Components must not invent intermediate heights, strokes, radii, font sizes or icon sizes.

| Tier | Height | Border | Radius | Text / icon size | Text stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px | 0.4px | 0.65px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 0.975px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 1.3px |
| Medium | 36px | 3px | 6px | 30px | 0.8px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.95px |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.95px |
| Macro | 76px | 5px | 8px | 66px | 1.2px | 3.25px |
| Titanic | 92px | 6px | 12px | 80px | 1.4px | 3.9px |

Additional token-owned values include icon stroke, chevron size/stroke, textarea typography, dropdown spacing, split clearance and composition spacing. Consult tokens.css rather than extrapolating these from the table.

Standard is the reference tier for the system's 1:1 scale ratio. The tier ratios in tokens.css are derived from each tier's height relative to Standard. The selected tier changes geometry and typography; it does not change semantic color roles, interaction meaning or component anatomy.

A family may support only a subset of the eight tiers. A family-specific size limitation is an explicit support rule, not permission to add a custom tier.

## 4. Shared geometry

### 4.1 Split shell

The shared split shell is the canonical anatomy for supported split-left, split-right and double-split controls.

- One outer perimeter belongs to the shell or to its native interactive host, never both.
- Start and end rails use the shared rail sizing contract.
- The label/value region flexes into the remaining width.
- A single split has one divider; a double split has two.
- Rail faces and dividers are flush; do not introduce white seams or duplicate adjacent borders.
- Buttons, badges, dropdowns, module headers and other families reuse the shared rail/element source where their semantics allow it.
- The split enum is not universal. A family must explicitly expose the split arrangements it supports.

The square rail face is calculated from the selected control height minus the two outer border strokes. The grid track includes the divider stroke so the visible rail face remains square inside the shell.

### 4.2 Reusable rail and directional elements

Canonical rail elements include:
- Square icon rail cells.
- Paired start/end rails.
- Up/down chevron rails.
- Left/right directional rails.
- Disclosure chevrons.
- Reset/action rails.
- Stacked directional glyphs where the family contract calls for them.

These are shared elements, not separate competing button implementations. Their factories and styles should be reused by the consuming family.

### 4.3 Family-owned ratios and shapes

Square icon faces, checkbox faces and radio footprints retain their own ratio contracts. Switch tracks, circular switch handles, circular icon buttons, spectrum tags and close controls have their own shapes. Do not apply the square-rail rule to every shape in the system.

## 5. Architecture and taxonomy

### 5.1 Elements

An Element is a reusable design or interaction feature used by multiple primitives, components or compositions. It is usually not a complete standalone control.

Examples include:
- Split icon/action rail cells and dividers.
- Directional and disclosure chevrons.
- Reset controls.
- Field labels and side labels.
- Tooltips and status indicators.
- Slider track/value cells and number readouts.
- Button/module text bodies.
- Badge surfaces.
- Progress/completion indicators.
- Overlay surfaces and shared feedback parts.

An Element has one canonical source. Consumers compose or invoke it; they do not copy its markup, CSS or behavior.

### 5.2 Primitives

A Primitive is a smallest complete control with its own semantic purpose, state and interaction contract. Examples include buttons, inputs, text areas, dropdown triggers, checkboxes, radios, switches, counters and sliders.

A primitive may be built from several Elements. It should not be split into artificial sub-primitives merely because it contains multiple visual pieces.

### 5.3 Components and families

A component is a reusable implementation with a stable contract. A family groups related components that share meaningful anatomy, tokens or interaction behavior.

Families include:
- Buttons and segmented controls.
- Text fields, text boxes and containers.
- Number controls, counters, sliders and slider-input combinations.
- Switches, toggles, radios and checkboxes.
- Dropdowns, selectors and multi-dropdowns.
- Tags and badges.
- Modules and module headers.
- Overlays and feedback.

A family owns its real variants and exceptions. Similar appearance alone is not enough to merge two components.

### 5.4 Compositions

A Composition is a complete layout or workflow assembled from multiple primitives, components and elements. It may contain mixed tiers and several interaction models.

Examples include:
- Interactive Checklist.
- Publisher Bar.
- Vault asset/list/grid arrangements.
- Badge Switch.
- Toolbox and sub-toolbox modules.
- Multi-part AI or workflow panels.

A composition owns layout, hierarchy, cross-component state and composition-level responsive behavior. It should consume canonical child components rather than clone them.

A composition is not a new primitive merely because it has a specimen in the library.

### 5.5 Inventory placement and cross-classification

Each library specimen has one primary inventory placement. A composition may also be cross-classified under a family when its interaction contract belongs there. Cross-classification must point to the same specimen; do not mount duplicate specimens to represent multiple categories.

Publisher Bar is the named exception: its primary location is Dropdowns because it is an anchored expandable menu, and its secondary classification is Compositions because it combines date/time scheduling controls. The Compositions group should reference the same Publisher Bar specimen.

## 6. Composition sizing

A composition must declare:
- Its reference/origin tier.
- Whether its structure follows the selected global tier.
- Whether child tiers follow the composition tier or preserve their original proportions.
- Any fixed-size source exceptions.
- Its composition-owned spacing, typography and layout scaling rules.

Do not infer a composition's tier from the largest child or from the most frequent child tier unless that composition's registered policy explicitly says to do so.

For a proportional composition:
1. Record each child’s origin tier.
2. Scale from the recorded origin, never from the previously resolved tier.
3. Resolve each child to the nearest supported canonical tier.
4. Keep all children on one of the eight named tiers.
5. Never generate an intermediate/custom primitive size.
6. Repeated global size changes must not accumulate rounding or tier drift.

Interactive Checklist is the first worked composition case study, not a universal sizing template. Its permanent reference tier is Standard. Standard-origin module/header/task-title/add-task controls follow the selected composition tier; its Supreme-origin X-checkbox and Compact-origin subtitle preserve their original proportions and resolve independently to canonical family tiers; its spectrum tag remains a fixed 20px/Mini exception. At Supreme composition size, the documented resolver outcome is a Macro checkbox and Medium subtitle. The completion bar and row/layout dimensions are composition-owned. See docs/interactive-checklist-composition.md and the specialist composition references for the complete blueprint and verification contract.

## 7. Source ownership

The active `index.html` is the authority for the browser's current stylesheet and script inclusion order. The map below lists the verified active entry points and their principal responsibility; it is intentionally not an exhaustive inventory of every helper or consumer.

| Concern | Active source owner / entry |
|---|---|
| Global tokens and eight tiers | `tokens.css` |
| Shared control geometry, states and base styles | `studio-controls.css` |
| Library structure and asset load order | `index.html` |
| Shared square rails and rail factories | `studio-rail-elements.js` / `studio-rail-elements.css` |
| Chevron button elements | `chevron-buttons.js` |
| Direct primitive rendering and core interactions | `app.js`, `studio-button.js`, `studio-button-specimen.js` |
| Text-box field styling | `text-box-controls.css`; verify the actual renderer/consumer before changing markup or behavior |
| Module styling and body typography | `module-controls.css`, `module-body-typography.css`; module renderers are family-owned |
| Spectrum tag resolver and specimen | `spectrum-tags.js` / `spectrum-tags.css` |
| Spectrum-tag dropdowns | `spectrum-tag-dropdowns.js` / `spectrum-tag-dropdowns.css` |
| Playlist dropdown | `playlist-dropdown.js` / `playlist-dropdown.css` |
| Dropdown top-layer support | `dropdown-layer.js` |
| Closeable badges and badge family | `closeable-badges.js` / `closeable-badges.css`; `badges.js` / `badges.css` |
| Field labels and settings | `field-labels.js` / `field-labels.css` |
| Side-label visual treatments | `side-labels.css`; verify the consuming field renderer for markup/behavior |
| Upload-frame styling | `upload-frame.css`; verify the consuming renderer for markup/behavior |
| Video catalog | `video-catalog.js` / `video-catalog-dropdown.css` |
| Sliders and slider-input | `slider-controls.js`, `slider-input-controls.js`, `slider-geometry.css`, `studio-slider-input.css` |
| RectSwitch | `rect-switch.js` / `rect-switch.css` |
| AI components | `ai-components.js` / `ai-components.css` |
| Library grouping and component grid | `library-groups.js` / `library-groups.css`, `component-grid.js` / `studio-component-grid.css` |
| Publisher Bar | `publish-bar.js` / `publish-bar.css` |
| Word/bar toggles | `word-toggles.js`, `word-toggle-controls.js` / `word-toggle-controls.css` |
| Toolbox modules | `toolbox-modules.js` / `toolbox-modules.css` |
| Interactive Checklist | `interactive-checklist.js` / `interactive-checklist.css`; tier coordination in `interactive-checklist-sizing.js` |
| Vault asset composition | `vault-asset-composition.js` / `vault-asset-composition.css` |
| Overlays and feedback | `overlays-feedback.js` / `overlays-feedback.css` |
| Reusable Elements gallery | `studio-reusable-elements.js` / `studio-reusable-elements.css` |
| Tests | `tests/*.test.mjs` |

A stylesheet may own only visual treatment while JavaScript elsewhere owns the markup and interaction. Do not infer a JavaScript owner from a CSS filename. Re-read `index.html` and trace actual consumers before editing or moving a source.

## 8. Authority and change control

Use this precedence:

1. The user's explicit current instruction for the exact requested behavior.
2. Current source on the target branch for what is implemented.
3. The token owner for shared values.
4. The canonical factory/primitive for markup and interaction.
5. The family stylesheet for family-specific visual behavior.
6. The composition source for composition layout and child coordination.
7. The library specimen for presentation and provenance.
8. Documentation, prior plans and external donor material as guidance or historical evidence.

If documentation and source disagree, do not silently choose whichever is convenient. Record the mismatch, identify the owner, and reconcile the smallest correct surface. Branch-only or prototype work is not main-branch implementation until merged.

Do not create a parallel token source, second rail factory, duplicate component implementation, competing global settings bar or another task ledger.

## 9. Verification language

Report evidence at the level actually completed:

- **Source checked:** relevant files and imports inspected.
- **Contract checked:** tokens, markup, public API and family exceptions inspected.
- **Tests passed:** the named Node test suite passed.
- **Behavior checked:** interaction and keyboard paths exercised.
- **Visual checked:** rendered output inspected at the named tiers and states.
- **Responsive checked:** narrow and wide layouts inspected.
- **Accessibility checked:** semantic roles, labels, keyboard access and reduced motion inspected.

Passing npm test is not visual certification. A rendered specimen is not proof that every family supports every tier. An open pull request is not a merge.

## Related documents

- docs/studio-controls-global-defaults-and-exception-index.md
- docs/studio-controls-authoring-guide.md
- docs/skills/studio-controls-intelligence/SKILL.md
- docs/interactive-checklist-composition.md
- docs/studio-badge-system.md
- docs/studio-spectrum-tag-system.md
- docs/studio-controls-stability-plan.md
