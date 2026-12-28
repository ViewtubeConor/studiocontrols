# Studio Controls — Global Defaults & Exception Index

**Repository:** ViewtubeConor/studiocontrols  
**Status:** Operational source-backed reference  
**Last reviewed:** 2026-12-28  
**Canonical token owner:** tokens.css  
**Shared base stylesheet:** studio-controls.css  
**Library entry/load order:** index.html

> This index describes the standalone Studio Controls repository. It does not inherit a blanket no-black widget policy from ViewTube. Black is an intentional Studio Controls color for borders, dividers, text/glyphs and named family treatments.

## 1. Source precedence

1. The user's explicit current instruction for the exact design concern.
2. Current target-branch implementation and tests.
3. tokens.css for shared values and tier tokens.
4. Canonical JavaScript factories for markup, state and interaction.
5. The owning family stylesheet for family-specific visual behavior.
6. Composition JavaScript/CSS for layout and child coordination.
7. index.html for library inclusion and asset load order.
8. This index and other documentation as source-backed guidance.

If this index and current source disagree, record the drift and update the owning source/document deliberately. Do not silently create a local override or treat an unmerged branch as current-main behavior.

## 2. Global defaults

| Property | Default |
|---|---|
| Font | Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif |
| Weight | 1000 for control labels and emphasis |
| Case | Uppercase |
| Tracking | 0 |
| Single-line line-height | 1 |
| Primary | Pair A / --sc-primary |
| Secondary | Pair B / --sc-secondary |
| Default perimeter/divider | Black / --sc-border |
| Default control face | Primary |
| Split icon/action rail | Secondary |
| Page and module body | White |
| Accent module tone | Yellow accent token |
| Default width | Full available row/module width |
| Internal split gap | 0 |
| External spacing unit | 4px |
| Focus outline color | Secondary |
| Focus outline offset | 0 |
| Focus outline ratio | 0.65 of tier border width |
| Focus fade | 500ms |
| Focus hold token | 1500ms |
| Shell shadow/movement | None by default |
| Reduced motion | Disable or reduce nonessential transitions/animations |

The palette pair is supplied by the global pair controls. The fallback values in tokens.css are defaults only; they must not override the active pair.

Black is permitted and expected where the Studio contract uses it. Do not remove black borders, dividers, glyphs, indicator skins or structural treatments as part of a generic palette migration.

## 3. Eight global size tiers

Values below are read from tokens.css. Height, border, radius, text/icon size, text stroke and focus width are shown.

| Tier | Height | Border | Radius | Text / icon | Text stroke | Focus |
|---|---:|---:|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px | 0.4px | 0.65px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 0.975px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 1.3px |
| Medium | 36px | 3px | 6px | 30px | 0.8px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.95px |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.95px |
| Macro | 76px | 5px | 8px | 66px | 1.2px | 3.25px |
| Titanic | 92px | 6px | 12px | 80px | 1.4px | 3.9px |

### Tier rules

- Tier order is Micro, Mini, Compact, Medium, Standard, Supreme, Macro, Titanic.
- Standard (44px) is the reference scale ratio.
- The tier token set also defines icon stroke and chevron metrics. Do not derive those values from the table when a token already exists.
- A component supports only the tiers its family source actually handles.
- Never invent an intermediate/custom primitive tier.
- A composition may resolve children to different canonical tiers under its registered policy. That does not create new tiers.
- Global size changes do not change semantic color roles, component meaning or interaction behavior.

## 4. Shared geometry

### Split shells and rails

- Outer border belongs to the shared shell or native interactive host, not both.
- Visible square rail face = selected control height minus two outer border strokes.
- The split rail grid track includes the divider stroke.
- Center face/value region flexes to remaining width.
- One split has one divider; double split has two.
- Internal shell gap is zero.
- Rail faces use the secondary pair by default.
- Square icon/action rail geometry is shared across supported buttons, badges, dropdowns, module headers and other consumers.
- A family must explicitly support a split arrangement; do not assume none/left/right/double are universal.

### Shapes and ratios

- Square icon buttons and square indicator faces retain a 1:1 face.
- Circle icon buttons and radio controls retain circular footprints.
- Switch tracks and handles use their own registered proportions.
- Directional/chevron rails use the canonical rail-element source.
- Spectrum tags, close controls, word toggles and content-width tags have separate geometry contracts.

## 5. Editable field contract

### Shared input defaults

- Rest background: 50% white / 50% primary.
- Focus background: 70% white / 30% primary.
- Rest text and text stroke: primary.
- Focus text and text stroke: black.
- Caret: primary at rest and focus.
- Outer border: black.
- Persistent inset stroke: primary.
- Focus outline: secondary at the tier focus width, zero offset.
- Focus does not change layout dimensions.

### Field anatomy and alignment

- Single-line text values are left-aligned.
- Textarea content is left-aligned and uses its own multiline line-height/font-size rules.
- Text boxes and containers are distinct field surfaces; do not alias them to textarea merely because they accept text.
- Floating and fixed label styles are label Elements composed with the supported field family.
- Side labels are supported by multiline/text-box/container anatomy where the field can accommodate the vertical label rail.
- Side labels are not a supported default for single-row input or button components.
- The side-label stylesheet defines two named treatments: colored L7 SPINE and black L24 EDGE TAPE.
- The field-label settings surface should expose only combinations valid for the selected field/button family. It should use compact configuration controls rather than rendering every label design as a permanent stacked variant grid.

### Family typography exceptions

Text areas use their own tier-aware typography values and multiline line-height of 0.85. Module-body copy, title/subtitle formatting, helper copy, labels and compact status text are not forced to the primary control font size. Keep these exceptions in their family token/stylesheet owner.

## 6. Registered family contracts and exceptions

| Family / element | Shared contract | Registered exception or constraint |
|---|---|---|
| Split buttons | Shared split shell, global tier, primary face, secondary rails | Native button owns the outer perimeter; inner shell must not draw a second border |
| Square icon buttons | Square 1:1 face, global tier and shared icon/rail metrics | Supported visual versions/effects are family-defined; do not assume every effect is global |
| Segmented controls | Shared group perimeter, selected option state, keyboard navigation | Exclusive and multi-select are distinct interaction modes; icon-only is a distinct presentation |
| Text inputs | Global field colors, black perimeter, primary inset, left-aligned value | Simple, floating-label and fixed-label variants; split field arrangements are separate anatomy |
| Text areas | Multiline field surface and left-aligned writing content | Own min-height, line-height and tier-aware text metrics; may compose floating/fixed/side labels |
| Text boxes / containers | Full-width field surfaces | Distinct surfaces with their own minimum-height and label support; side labels can be composed where supported |
| Field labels | Reusable label Element and shared type/pair system | Floating, fixed and side placement; side placement excluded from single-row input/button |
| Side labels | Shared wrapper perimeter and field inset behavior | L7 SPINE uses secondary; L24 EDGE TAPE uses black with white text |
| Dropdowns | Full-width trigger, tier dimensions, shared rails/chevrons and menu geometry | Simple, split-left and other layouts only where implemented; menu rows, selected state and keyboard behavior remain family-owned |
| Publisher Bar | Dropdown/menu anchoring and shared control Elements | Primary inventory placement is Dropdowns; secondary classification is Composition |
| Number controls | Shared tier and number state tokens | Counter/slider/readout layouts and reset/up-down rails are family-specific |
| Slider + number input | Shared slider track and editable numeric value cell | One coordinated control; do not create a separate competing number input |
| Switches and toggles | Global tier, pair roles and focus behavior | Round, rectangular, radio, checkbox, X-checkbox and word/bar toggle anatomies remain distinct |
| RectSwitch | Named switch family | Five layout variants are family-level, not universal split-shell variants |
| Tags | Shared type/color conventions | Spectrum tags use deterministic alphabetical color identity and their own fixed geometry |
| Closeable tags/badges | Shared border/type and action conventions | Close action is a distinct circular 1:1 control |
| Square icon badges | Reuse square icon-button shell | Informational surface; do not duplicate button geometry |
| Split badges | Reuse split shell and shared rails | Informational surface; split anatomy follows the same geometry as split buttons |
| Badge Switch | Reuse badge face plus binary switch | Only the nested switch is interactive; text format comes from the shared formatter |
| Modules | Full-width shell, tier border/radius, primary header and white body | Header layouts and default/accent tone are module-owned; collapsing module uses native details/summary |
| Overlays & feedback | Shared typography and interaction/focus language | Alerts/toasts retain their named monochromatic red/green/yellow two-tone treatment and must not be flattened into ordinary pair fills |
| Upload frame | Shared perimeter and tier context | File/drop target behavior and inner layout are upload-family-owned |
| Interactive Checklist | Composition of module, fields, checkboxes, tags and progress | Standard reference tier; module/header/title/add-task controls follow base; Supreme-origin X-checkbox and Compact-origin subtitle preserve ratios; 20px/Mini spectrum tag fixed; composition owns row/layout/progress metrics |
| Reusable Elements gallery | Displays canonical element factories | Gallery layout only; it must not create a parallel implementation |

This table is a family index, not a claim that every listed family supports all eight tiers or every split layout. Verify support in the owning JavaScript/CSS source and specimen.

## 7. Composition sizing rules

Every composition must declare its sizing policy.

Allowed policy patterns:
- **Follow base:** all tier-aware structural children follow the selected composition tier.
- **Preserve ratios:** children scale from their recorded origin tier and resolve to the nearest canonical tier.
- **Fixed source exception:** a child retains a documented fixed size because its source contract is independent of the global ladder.
- **Hybrid:** an explicitly registered combination of the above.

Rules:
1. A composition has a declared reference tier.
2. Record each child's origin tier.
3. Resolve from origin tier on every change; never compound from the last resolved tier.
4. Resolve to one of the eight canonical tiers only.
5. Do not create custom/intermediate checkbox, button or field sizes.
6. Composition-owned spacing/type/progress dimensions may scale through their own declared composition tokens.
7. Do not infer the composition tier from the largest child unless that composition explicitly defines that rule.

### Interactive Checklist exception

Interactive Checklist is the first worked composition case study, not a universal template:
- Permanent composition reference tier: Standard (44px).
- Standard-origin structural elements, module, header, task-title input, add-task input and add button follow the selected composition tier.
- The Supreme-origin X-checkbox and Compact-origin subtitle preserve their original proportions and resolve independently to canonical family tiers.
- At Supreme composition size, the subtitle resolves to Medium (36px) and the checkbox resolves to Macro (76px).
- At Standard composition size, the original Compact subtitle and Supreme checkbox assignments are restored exactly.
- Spectrum tags remain a fixed 20px/Mini source exception.
- The completion bar and row/layout dimensions are composition-owned; the checklist completion bar is distinct from the generic number-control progress bar.
- Resolver inputs always use immutable original tiers, never the last resolved values.

The checklist policy must not be copied as a global composition rule. See docs/interactive-checklist-composition.md and the specialist composition references.

## 8. Global settings and scopes

The global settings surface is a control plane for the shared library. It may expose:
- Global Size.
- Text Format.
- Pair A / Primary and Pair B / Secondary.
- Focus Mode.
- Stroke.
- Module Header Tone.
- Family scopes for Buttons, Text Fields, Elements, Modules, Number Controls, Switches & Toggles, Dropdowns, Tags & Badges and Compositions.

A family-specific setting must remain scoped to that family and must not silently mutate global tokens for unrelated components. The selected size, pair and text format are global defaults; family controls are deliberate overrides.

If a focus-mode selector offers outline-only, glow-only or combined treatments, the setting must be represented in the actual token/CSS behavior and tested. Do not document an option as implemented merely because a design plan names it.

## 9. Source map

| Concern | Source |
|---|---|
| Global tokens and eight tiers | tokens.css |
| Shared controls and shell | studio-controls.css |
| Global library structure and stylesheet/script order | index.html |
| Shared rails, chevrons and reset elements | studio-rail-elements.js / studio-rail-elements.css |
| Text box/container fields | text-box-controls.js / text-box-controls.css |
| Field labels | field-labels.js / field-labels.css |
| Side labels | side-labels.js / side-labels.css |
| Modules | module-controls.js / module-controls.css |
| Module body typography | module-body-typography.css |
| Sliders | slider-geometry.js / slider-geometry.css / studio-slider-input.js / studio-slider-input.css |
| Binary controls | binary-controls.js and its owning styles |
| Word/bar toggles | word-toggle-controls.js / word-toggle-controls.css |
| Dropdowns | family-specific dropdown JS/CSS files and shared rail elements |
| Publisher Bar | publish-bar.js / publish-bar.css |
| Badges and closeable badges | badges.js / badges.css / closeable-badges.js / closeable-badges.css |
| Overlays and feedback | overlays-feedback.js / overlays-feedback.css |
| Interactive Checklist | interactive-checklist.js / interactive-checklist.css |
| Reusable Elements | studio-reusable-elements.js / studio-reusable-elements.css |
| Regression tests | tests/*.test.mjs |

## 10. Drift and review rules

- README.md currently describes the global tier set as five tiers in one section; tokens.css and the live index use eight. Keep the documentation synchronized to the token source.
- The older source-research blueprint describes upstream ViewTube TSX/CSS files. Those files establish provenance only; they are not the standalone repository's implementation owners.
- A feature on an unmerged branch is not a main-branch capability. Label it branch-backed/planned until merged.
- Some family stylesheets are loaded after studio-controls.css by index.html. Their order is part of the cascade and must be checked before consolidating selectors.
- Do not remove duplicate-looking CSS, repeated handlers or !important declarations until the winning cascade, runtime behavior and consumer coverage are understood.
- Do not generalize a family-specific exception into a global default.

## Related documents

- docs/studio-controls-design-system-foundation.md
- docs/studio-controls-authoring-guide.md
- docs/skills/studio-controls-intelligence/SKILL.md
- docs/interactive-checklist-composition.md
- docs/studio-badge-system.md
- docs/studio-spectrum-tag-system.md
