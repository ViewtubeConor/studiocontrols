# Studio Controls Global Source of Truth

**Repository:** `ViewtubeConor/studiocontrols`  
**Document role:** Single normative authority for global defaults, size tiers, geometry, appearance, interaction states, family defaults and scoped exceptions.  
**Status:** Normative design-system contract; implementation claims must be verified against the target branch.  
**Last reviewed:** 2026-12-28

## Purpose and scope

This document is the single global source of truth for the Studio Controls design system. It defines the inheritance order and the defaults every element, primitive, component family, module and composition receives unless a narrower, explicitly registered rule overrides a specific property.

It consolidates the global design-system contract previously distributed across the foundation, global-defaults/exception index and related global guidance. Those documents may remain as historical material or short navigation stubs, but they must not continue as parallel normative authorities. Specialist documents remain appropriate for element anatomy, primitive APIs, family implementation, composition behavior, HTML specimens, testing and authoring workflows. They must link back here for global defaults rather than redefining them.

This is a design-system contract for the standalone Studio Controls library. It is not a claim that every family currently implements every tier, state or setting. The current target-branch source determines implementation status; this document determines the intended shared rule. If source and contract disagree, record the discrepancy and reconcile it deliberately.

### System identity

Studio Controls uses a neo-brutalist visual language built from white surfaces, strong black perimeters and dividers, a configurable primary/secondary color pair, heavy Inter typography, square action rails, flush split-control construction, discrete size tiers and native, accessible interaction semantics.

The system is not a universal skin applied identically to every control. Each family exposes only the variants its anatomy and behavior support. Similar appearance alone does not justify merging components or forcing a shared API.

---

## 1. Source-of-truth hierarchy

### 1.1 Authority order

Resolve every design decision in this order, from broadest to narrowest:

1. **Global system defaults** — shared design language, global roles and baseline behavior.
2. **Global size-tier defaults** — canonical tier metrics and scaling relationships.
3. **Global geometry defaults** — shared dimensions, borders, spacing, alignment and split construction.
4. **Global appearance defaults** — color roles, typography, surfaces, icon treatment and focus appearance.
5. **Global interaction and state defaults** — behavior and visual treatment for interaction states.
6. **Component-family defaults** — shared behavior for a meaningful family of related components.
7. **Component-family exceptions** — explicit deviations applying to a named family or supported variant.
8. **Individual component exceptions** — the narrowest property-scoped deviation for one named component or specimen.

Composition-owned rules are applied at the level of the composition's own properties. They do not silently supersede child-owned component rules. A composition can own arrangement, spacing, grid, responsive layout and an explicitly opted-in sizing policy; a child continues to own its internal control geometry, typography, semantics and interaction unless a documented interface explicitly delegates a property.

### 1.2 Inheritance rule

A lower level inherits every higher-level rule that it does not explicitly override.

An exception changes only the property or properties named in that exception. All other inherited properties remain in force. For example, a family exception that changes label alignment does not also change its height, stroke, color, focus treatment or disabled behavior.

No rule may be inferred from:
- A CSS selector that happens to win the cascade.
- A local override with no documented owner.
- A one-off screenshot or prototype.
- A historical document that conflicts with current canonical sources.
- A neighboring component that merely looks similar.

### 1.3 Canonical implementation authority

The normative document describes the contract; executable sources implement it.

| Concern | Canonical implementation authority |
|---|---|
| Global tokens, tier metrics and shared custom properties | `tokens.css` |
| Shared control geometry, base styling and common states | `studio-controls.css` |
| Shared rail/chevron element factories and styles | `studio-rail-elements.js` / `studio-rail-elements.css` |
| Component markup and interaction | The canonical primitive or family renderer identified by the active `index.html` load graph |
| Family-specific visual behavior | The owning family stylesheet |
| Composition layout and cross-child coordination | The composition's canonical source |
| Library specimen ordering and load sequence | `index.html` and its directly referenced inventory sources |

The active `index.html` load graph and actual imports/consumers must be inspected before changing source ownership. A CSS file may own appearance without owning markup or behavior.

### 1.4 Conflict resolution and change control

When two sources disagree:

1. Identify the property in conflict.
2. Find the canonical owner for that property.
3. Check the active target branch and actual consumers.
4. Determine whether the difference is an intentional, registered exception or accidental drift.
5. Correct the narrowest responsible source.
6. Update this document or its exception register if the normative rule changed.
7. Update specialist references, specimens and tests that depend on the changed contract.

Do not resolve conflicts by adding a later duplicate selector, increasing specificity, appending `!important`, or creating a second token/factory. Do not silently delete a legacy rule until its consumers and behavior have been audited.

### 1.5 Exception record contract

Every non-default rule must identify:

- **Owner:** global, family, variant, individual component or composition.
- **Target:** exact family/component/variant/specimen.
- **Property:** the exact property being overridden.
- **Inherited default:** the value or rule that would otherwise apply.
- **Override:** the replacement value or behavior.
- **Scope:** where the override applies and where it does not.
- **Reason:** the anatomy, semantics, source evidence or usability need that requires it.
- **Evidence/status:** implemented and verified, specified but not yet implemented, provisional, or historical.
- **Dependencies:** affected consumers, tests and references.

A missing value is not permission to guess. Mark unknown or pending verification and inspect the canonical source.

---

## 2. Global size-tier defaults

### 2.1 Canonical tier ladder

There are exactly eight global tiers. They are discrete named tiers, not a continuously adjustable range.

| Tier | Height | Border/stroke | Radius | Text/icon size | Text stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px | 0.4px | 0.65px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 0.975px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 1.3px |
| Medium | 36px | 3px | 6px | 30px | 0.8px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.95px |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.95px |
| Macro | 76px | 5px | 8px | 66px | 1.2px | 3.25px |
| Titanic | 92px | 6px | 12px | 80px | 1.4px | 3.9px |

Order from smallest to largest:

**Micro → Mini → Compact → Medium → Standard → Supreme → Macro → Titanic**

These values are transcribed from the current canonical token contract in `tokens.css`. If the token source changes, update this table in the same change. Do not create a second runtime token registry from this document.

### 2.2 Tier meaning and use

- **Standard (44px)** is the reference tier and has a scale ratio of 1.
- Every tier has a fixed, canonical metric set.
- A selected tier changes the properties defined by that tier's token contract; it does not change semantic meaning, color roles, interaction purpose or component anatomy.
- A component family may support a subset of the eight tiers. Supported-tier limits must be declared by that family.
- A family must not invent custom intermediate tiers or silently clamp to an undocumented size.
- If a component cannot physically or semantically support a tier, document the support restriction and expected behavior.

The ratios relative to Standard currently defined in `tokens.css` are:

| Tier | Ratio |
|---|---:|
| Micro | 0.272727 |
| Mini | 0.454545 |
| Compact | 0.636364 |
| Medium | 0.818182 |
| Standard | 1 |
| Supreme | 1.363636 |
| Macro | 1.727273 |
| Titanic | 2.090909 |

### 2.3 What the tier controls

The canonical tier token set includes the properties assigned by `tokens.css`, including:

- Control height.
- Border/stroke thickness.
- Corner radius.
- Base text and icon size.
- Text stroke.
- Icon stroke.
- Focus outline width.
- Chevron dimensions and associated stroke.
- Rail sizing derived from the selected height and stroke.

Do not assume every property is a direct linear multiple of height. Some values are intentionally discrete or family-specific. Use the named token rather than recomputing it locally.

### 2.4 Width, padding and spacing

- Full-row automatic width is the default for controls and module surfaces unless the family contract says otherwise.
- Width is not automatically tied to the tier. A control may fill its parent while its internal rail remains square.
- The shared composition spacing unit is 4px at the Standard reference scale.
- Tier-scaled spacing must use the shared token contract or an explicitly owned composition policy.
- Internal gaps in canonical split shells are zero unless a named family exception applies.
- Padding, dropdown spacing, text-area sizing and other supporting dimensions must be read from their canonical tokens or family owner. Do not extrapolate missing values from the height table.

### 2.5 Tier selection and global controls

The global size setting selects one of the eight named tiers. The selected tier must be applied through the canonical tier mechanism and inherited by consumers that have not opted out.

A local component setting may use a different tier only when its contract explicitly permits it. Composition scaling is not an implicit side effect of changing global size; it must follow the composition's declared sizing policy in Section 7 and its specialist reference.

---

## 3. Global geometry defaults

### 3.1 Control footprint and width

- Controls and module surfaces default to full available row width.
- Intrinsic/content width is an explicit exception.
- Editable text values and multiline writing areas are left-aligned.
- Button labels, badge labels, icon glyphs and rail content are centered by default.
- Fixed-ratio inner faces may sit inside flexible full-width shells.
- Do not shrink typography, distort an icon or change semantic alignment to compensate for a layout problem.

### 3.2 Borders, strokes and corners

- Use the tier-owned stroke and radius tokens for canonical shells.
- Black (`--sc-border`) is the default structural perimeter and divider color.
- Avoid double borders where adjacent controls share a boundary.
- Focus indicators must not alter the measured layout footprint.
- Do not add shadows, fake shadows, positional nudges or decorative movement to canonical shells unless a named component/effect explicitly owns them.
- Stroke overrides must use the global Stroke setting or a registered property-scoped exception, not per-component magic numbers.

### 3.3 Split-control construction

The split shell is the shared construction for families that support split-left, split-right or double-split layouts.

Its contract is:

1. One outer perimeter belongs to the shell or its native interactive host, never both.
2. Start and end rails are derived from the selected tier and shared rail geometry.
3. The center label/value region flexes into the remaining width.
4. A single split has one divider; a double split has two.
5. Rail faces and dividers are flush, with no white seams or doubled adjacent borders.
6. The internal split gap is zero by default.
7. The same canonical geometry is consumed by supported split buttons, dropdown triggers, split badges, module headers and related controls.
8. A family exposes only the split arrangements it actually supports. A universal split enum is prohibited.

The canonical rail calculations in `tokens.css` are:

- Rail face size = selected control height minus two outer strokes.
- Split rail track size = rail face size plus one divider stroke.

The square visible rail face must remain square within the shell. At Standard, the reference contract is a 44px outer control, 3px stroke, 38px inner rail face and 41px rail track. Do not independently recalculate this in each family.

### 3.4 Reusable rails and directional elements

The canonical reusable element set includes, where implemented:

- Square icon/action rail cells.
- Start/end rail cells.
- Up/down chevron rails.
- Left/right directional rails.
- Disclosure chevrons.
- Reset/action rails.
- Stacked directional glyphs.

These are shared elements, not competing button implementations. Consuming families must use the canonical factory/source where their semantics permit. Directional variants may have distinct divider rules when explicitly specified by the rail-element contract; do not infer those rules from a different direction.

### 3.5 Other shapes are not square rails

The square rail contract does not convert every control into a square. Checkboxes, radios, switch tracks/handles, circular icon controls, spectrum tags, close controls and progress indicators retain their own documented shape and aspect-ratio contracts.

### 3.6 Modules and nested surfaces

- A module's perimeter, header/body division and child layout must have clear ownership.
- Nested modules should align to the parent composition's available width unless an explicit layout exception applies.
- Adjacent stacked modules share boundaries/dividers without duplicate strokes.
- A module body is a distinct surface from its header; the default body surface is white.
- Header tone is controlled by the named module-header setting and the primary/secondary pair system, subject to the accent-tone exception.
- A module's layout does not grant it ownership of the internal geometry of its child controls.

### 3.7 Overflow and responsive behavior

- Flexible center regions may shrink; fixed square rails retain their aspect ratio.
- Text may wrap or truncate only according to its family contract and text-format setting.
- Menus and overlays must not be clipped by an incidental ancestor stacking/overflow context.
- Open menus must layer above their relevant content; the most recently opened menu receives the topmost layer within the managed overlay system.
- Responsive layout must preserve control semantics, focus visibility, rail geometry and usable target sizes.
- Avoid scroll-position twitch or layout jumps when menus open, close or change tier.

---

## 4. Global appearance defaults

### 4.1 Color system and pair ownership

- **Pair A / Primary:** `--pair-a` / `--sc-primary`.
- **Pair B / Secondary:** `--pair-b` / `--sc-secondary`.
- The active palette is supplied by the global pair settings and consumed by components.
- Components must not invent their own primary/secondary colors or hard-code a replacement palette.
- Black is an intentional structural and typographic color: borders, dividers, text, glyphs, indicator treatments, selected/focus treatments and named elements may use it.
- White is the default page and module-body surface.
- Primary is the default control-face role; secondary is the default split-rail role, unless the component's semantic contract specifies otherwise.
- The named yellow module accent is an accent-tone exception, not a third global pair role.
- Spectrum tags use a deterministic, separately specified color-identity system. That exception does not authorize arbitrary local palettes in ordinary controls.

The system supports a 12-color pair selection model. The exact palette values and selection behavior must remain owned by the canonical palette/token implementation. Do not reproduce or fork the palette list in component CSS.

### 4.2 Typography

- Font family: Inter with the system UI fallback stack.
- Global control weight: 1000.
- Default control labels and tags are uppercase.
- Default letter spacing/tracking is zero.
- Default single-line control line-height is 1.
- Text stroke is tier-owned and must not be independently recreated by each family.
- Button, badge and rail labels are centered by default.
- Editable values and multiline writing content are left-aligned.
- Text formatting is provided through the shared Text Format setting/formatter. Supported layouts may include one-line, two-line and title/subtitle treatments where the consuming family supports them.
- Family-specific text roles (helper text, module copy, field labels, title/subtitle) must be documented by the owning family or element reference.

### 4.3 Surfaces and tone

- Page and module body: white by default.
- Structural border/divider: black by default.
- Primary/secondary pair roles supply control and rail tones.
- Module header tone is controlled centrally.
- Focus Mode and Stroke settings apply through their shared global mechanisms.
- A family may define a semantic surface exception, but must name its scope and preserve the remaining inherited appearance properties.

### 4.4 Icons and glyphs

- Use the canonical icon/chevron/rail element sources.
- Icon size and stroke inherit the selected tier where the canonical element supports tier inheritance.
- Icon color follows the owning surface/role and state contract.
- Do not substitute emoji, text characters or a second icon implementation for a canonical icon.
- Directional and disclosure glyphs retain their distinct size/ratio contracts.

### 4.5 Alignment and text overflow

- Center alignment is the default for action labels and icon/rail content.
- Left alignment is the default for editable content and multiline writing.
- Text alignment is a family-level property; do not use global alignment to erase a field-family exception.
- Wrapping, truncation, line count and title/subtitle arrangement are explicit formatter/family behaviors.
- Text must not be clipped by tier changes or split-rail width changes without a documented overflow policy.

---

## 5. Global interaction and state defaults

### 5.1 State vocabulary

Every interactive family must define the states that apply to it from this shared vocabulary:

- Rest/default.
- Hover.
- Focus-visible.
- Active/pressed.
- Selected.
- Disabled.
- Read-only, where applicable.
- Expanded and collapsed, where applicable.
- Checked, unchecked and indeterminate, where applicable.
- Error, warning and success, where applicable.
- Loading/busy, where applicable.

A family does not need to implement meaningless states. It must document which states apply and how they are represented.

### 5.2 Focus

- Keyboard focus must be visible.
- The shared focus treatment uses the secondary pair role and tier-owned focus width unless the family has a registered exception.
- Focus must not cause layout shift.
- Focus appearance must remain distinguishable from hover, pressed and selected states.
- Focus must not be removed merely to match a static reference.
- A family may use a focus-only outline or a persistent container boundary, but these are separate properties and must not be conflated.

### 5.3 Hover, pressed and selected

- Hover is a transient affordance, not a replacement for selected state.
- Pressed/active communicates activation and must not change the control's external geometry.
- Selected state persists according to the control's selection model.
- Exclusive segmented controls expose one selected option; multi-select controls permit independent selections.
- Selected, pressed and focused may coexist; the family must define precedence and visual composition.

### 5.4 Disabled and read-only

- Disabled controls are not operable and must expose the correct semantic disabled state.
- Disabled appearance must remain legible and distinguishable without relying on color alone.
- Disabled controls must not respond to pointer or keyboard activation.
- Read-only controls remain perceivable and focusable where their semantics require it, but their value cannot be edited.
- Do not treat disabled and read-only as interchangeable.

### 5.5 Menus, overlays and disclosure

- Menus must have coherent open/close behavior and keyboard access appropriate to their role.
- Expanded/collapsed state must be represented semantically as well as visually.
- The managed overlay layer keeps active menus above relevant content; most-recently opened menus take precedence.
- Opening a menu must not cause avoidable scroll movement or content twitch.
- Modal and drawer behavior must define focus entry, focus containment where appropriate, Escape/close behavior and focus return.
- Tooltips and non-modal popovers must not steal focus from their trigger.

### 5.6 Motion and reduced motion

- Motion must preserve geometry and communicate a meaningful state transition.
- Respect `prefers-reduced-motion`.
- Avoid animation that delays essential interaction or causes repeated layout movement.
- Family-specific animation may exist only where its owner defines it.

### 5.7 Native semantics and keyboard behavior

Use native HTML semantics where possible. Every interactive component must have an accessible name, correct role/state, keyboard operation and visible focus. Do not use a visual-only state as a substitute for the semantic state.

---

## 6. Component-family global defaults

This section establishes family inheritance. It does not enumerate every individual design variant or replace family-specific engineering references.

### 6.1 Buttons

**Inherit:** global tier metrics, full-row width, shared perimeter, typography, color pairs, focus/state behavior and shared split geometry when split is supported.

**Default behavior:**
- Button label centered.
- Primary face and black structural perimeter.
- Split rail uses canonical secondary-role rail geometry.
- Icon-only buttons use the canonical square/icon element contract.
- Native button semantics and keyboard activation.

**Family restrictions:**
- A button family must declare which of standard, split-left, split-right, double-split and icon-only forms it supports.
- Side-label field treatments do not apply to single-row button anatomy.
- Split geometry is shared; button-specific semantics remain owned by the button family.

### 6.2 Text Fields

Text Fields include single-line text inputs, multiline text areas, text boxes and container-style writing surfaces. They are related but are not one interchangeable anatomy.

**Inherit:** global tier tokens where supported, pair colors, typography roles, focus/state behavior and global width defaults.

**Default behavior:**
- Editable text and caret content are left-aligned.
- Field surfaces use the shared field color contract.
- Field borders and focus treatment follow the canonical field/token source.
- Label designs are consumed from the Field Labels element system rather than recreated by each field.

**Family restrictions:**
- Single-row input anatomy and multiline/container anatomy have different supported label placements.
- Floating and side-label treatments may be available to text areas, text boxes and containers according to the field-label contract.
- Side labels do not apply to single-row input or button components.
- A text input must not inherit textarea sizing or multiline line-height simply because both are fields.
- Persistent container boundary and focus-only outline are separate behaviors.

### 6.3 Elements

Elements are reusable design/interaction parts, not automatically complete controls.

**Inherit:** global colors, typography, tier values, geometry and interaction states for the properties they actually use.

**Element families include:**
- Field labels and side labels.
- Square icon/action rails.
- Up/down and directional chevron rails.
- Disclosure and reset rails.
- Tooltips and status indicators.
- Slider track/thumb/value elements.
- Counter value cells.
- Button/module text bodies.
- Badge surfaces and close controls.
- Progress/completion indicators.
- Shared overlay and feedback surfaces.

**Family restrictions:**
- Each element has one canonical source and documented consuming contract.
- Directional rail variants may have different divider construction.
- An element must not duplicate a complete primitive merely to expose a visual part.
- Field-label design selection belongs to the shared Field Labels settings/element contract; consumers expose only compatible placements.

### 6.4 Modules

**Inherit:** global tier, border, surface, typography, color-pair and interaction contracts.

**Default behavior:**
- Module body is white unless explicitly named otherwise.
- Header/body are distinct surfaces with clear ownership.
- Module width fills its available parent by default.
- Stacked modules share boundaries without duplicate borders.
- Header tone is centrally configurable.

**Family restrictions:**
- A module owns its frame, header/body arrangement and module-level layout.
- It does not automatically own the geometry, typography or interaction of its child controls.
- Collapsible modules define disclosure semantics, keyboard behavior and expanded/collapsed states.
- Toolbox, sub-toolbox and AI modules may define specialized structure while consuming shared primitives.

### 6.5 Number Controls

Number Controls include numeric counters, sliders and combined slider-plus-number-input controls.

**Inherit:** tier metrics, global typography/color roles, focus and disabled states, shared rails where used.

**Default behavior:**
- Numeric values are readable and editable according to the control's semantic contract.
- Slider track/thumb geometry belongs to the slider family source.
- Reset and directional value rails reuse canonical rail elements.
- Combined controls keep slider and numeric input synchronized as one value contract.

**Family restrictions:**
- Slider track, thumb and number cell are not interchangeable with generic button geometry.
- Numeric range, step, precision, reset and keyboard behavior are explicit control properties.
- Family-specific numeric widths must come from the slider/number-control contract, not be inferred from global tier height.

### 6.6 Switches & Toggles

This family includes binary switches, checkboxes, radios and word/bar toggles where their interaction semantics are related.

**Inherit:** global pair roles, tier metrics where supported, focus visibility and disabled behavior.

**Default behavior:**
- Binary state is represented semantically and visually.
- Checked/unchecked state is explicit.
- Keyboard behavior follows the native or documented ARIA pattern.
- Labels remain associated with their controls.

**Family restrictions:**
- Checkbox, radio, switch, word toggle and bar toggle remain distinct control anatomies.
- Exclusive selection and independent multi-selection are different contracts.
- A family may expose a tier subset or fixed indicator geometry when documented.
- Do not make a checkbox inherit square icon-rail geometry merely because both are square.

### 6.7 Dropdowns

**Inherit:** global shell, split geometry when supported, typography, pair colors, focus and overlay-layer behavior.

**Default behavior:**
- Trigger width fills its assigned row unless an explicit composition/layout constraint applies.
- Menu aligns to its trigger and uses canonical menu spacing/padding tokens.
- Open menu layers above relevant content.
- Selected value and expanded state are exposed semantically.

**Family restrictions:**
- Single-select, multi-select, selector, nested menu and anchored scheduling menu are distinct interaction contracts.
- Trigger split options are family-defined.
- Menu content may compose other primitives without becoming a new primitive.
- Publisher Bar is primarily catalogued under Dropdowns because its interaction is an anchored expandable menu; it is secondarily a Composition because it combines scheduling controls. Both catalog entries must point to the same specimen/source, not duplicate it.

### 6.8 Tags & Badges

Tags and Badges are separate related families with their own shapes and semantics.

**Inherit:** global color roles, typography, focus/state behavior and supported tier tokens.

**Default behavior:**
- Labels use the shared typography and text-format contracts.
- Split badge rails reuse canonical split geometry where applicable.
- Close controls and interactive badge actions use their canonical element sources.

**Family restrictions:**
- Spectrum tags have a deterministic alphabetical color identity and their own documented geometry; they are not generic pair-colored badges.
- Closeable badges, square icon badges, split badges and spectrum tags must retain their distinct contracts.
- Split badges match the shared button split geometry; do not create a separate rail measurement system.
- A fixed-size tag inside a composition must be registered as a property-scoped composition exception.

### 6.9 Compositions

A Composition coordinates multiple elements, primitives, components or modules into a complete layout or workflow.

**Inherit:** global design rules for all composition-owned properties, plus each child's own family contract.

**Composition owns:**
- Child arrangement and hierarchy.
- Grid/flex structure and responsive reflow.
- Composition-level spacing and alignment.
- Cross-child orchestration and composition state.
- Its declared reference tier and optional scaling policy.
- Any explicitly named fixed composition-owned dimensions.

**Composition does not automatically own:**
- Child border, radius or internal rail geometry.
- Child typography or text formatter.
- Child semantic role or interaction behavior.
- Child's original size tier.
- Child-specific focus, disabled or selected behavior.

A composition's reference tier is not inferred from its largest or most common child. Proportional scaling is opt-in and follows Section 7 plus the specialist composition references.

---

## 7. Composition-owned settings and exceptions

### 7.1 Ownership boundary

A composition may coordinate child layout without taking over child styling.

| Property | Default owner |
|---|---|
| Outer composition width and responsive layout | Composition |
| Grid/flex arrangement and child order | Composition |
| Inter-child spacing and composition alignment | Composition |
| Composition reference tier and scale policy | Composition |
| Child control height/tier assignment | Child, unless scaling policy explicitly resolves it |
| Child border, radius, rail and internal geometry | Child family |
| Child typography, text stroke and alignment | Child family |
| Child semantics, keyboard behavior and state | Child family |
| Child's immutable original tier | Child configuration/blueprint |
| Cross-child state and workflow orchestration | Composition |

A composition can request a child tier through a declared sizing contract. That does not transfer ownership of the child's internal geometry or typography to the composition.

### 7.2 Required composition metadata

Every composition that supports tier scaling must explicitly declare:

- A permanent reference/origin tier.
- Whether global size selection affects the composition.
- Whether the composition uses follow-base scaling, preserve-ratio scaling, fixed sizing or another named supported policy.
- Each scalable child's immutable original tier.
- Each child's supported tier set.
- Fixed-size exceptions, with exact property scope and reason.
- Composition-owned layout/spacing properties.
- Child-owned properties that remain untouched.
- Canonical tier resolution and deterministic tie-breaking.
- A test/visual QA matrix covering all eight global tiers.

A composition that does not declare a scaling policy does not scale proportionally by assumption. Preserve its existing behavior until a deliberate migration is approved.

### 7.3 Immutable origins and reversible resolution

For proportional scaling:

1. Store the composition reference tier and each child's original tier as immutable source configuration.
2. Calculate from those original values and the selected composition tier.
3. Never calculate from a previously resolved child tier.
4. Resolve to canonical supported Studio tiers only.
5. Use deterministic nearest-tier selection and documented tie-breaking.
6. Re-selecting the reference tier must restore the original assignments exactly.
7. Repeated tier changes must not accumulate rounding, drift or state mutation.

The resolver is pure: it receives immutable configuration and the selected tier, and returns resolved tier assignments. Rendering and CSS application are separate concerns.

### 7.4 Fixed-size exceptions

A fixed-size exception must name the exact child and property. For example, a tag may preserve its Mini tier while the surrounding composition scales. That exception must not freeze the tag's position, row spacing or unrelated layout properties unless those are separately declared.

Do not mark an entire child as fixed when only one of its properties needs to remain fixed.

### 7.5 Worked reference: Interactive Checklist

The Interactive Checklist is a concrete case study, not a universal composition template.

Its registered reference model includes:
- Standard as the composition reference tier.
- Standard-origin module/header and add-task controls following the selected composition tier.
- A Compact-origin subtitle preserving its original proportions and resolving independently to a canonical tier.
- A Supreme-origin X-checkbox preserving its original proportions and resolving independently to a canonical tier.
- A spectrum tag fixed at Mini/20px.
- Composition-owned row layout, spacing and completion-bar arrangement.
- Child-owned checkbox, input, tag and button geometry.

At a Supreme composition selection, the documented proportional outcomes include a Medium subtitle and Macro checkbox. At other selected tiers, calculate from the original Compact/Supreme origins and resolve using the canonical tier resolver; do not chain from the last result.

The case study's complete blueprint, policies and test expectations belong in the Interactive Checklist and specialist composition references. This section establishes only the global ownership and sizing rules.

---

## 8. Exception register and individual component exceptions

### 8.1 Registered family-level exceptions

The following are global contract exceptions or constraints that must be preserved. Where a detail is not yet confirmed in the active source, the status is a required verification item rather than an assertion of implementation.

| Owner | Target | Property | Inherited default | Exception / constraint | Scope |
|---|---|---|---|---|---|
| Text Fields | Single-line text inputs | Content alignment | General action content is centered | Editable value is left-aligned | Single-line editable value only |
| Text Fields | Text areas | Internal typography/height | Global tier typography and control height | Multiline writing uses the textarea-specific typography and minimum-height contract from canonical tokens/family source | Textarea content only |
| Text Fields | Text boxes/containers | Perimeter | Shared shell perimeter | Container boundary may remain permanently visible | Named text-box/container variants only |
| Text Fields | Text areas | Focus outline | Shared focus outline | Some textarea variants use focus-only outline treatment | Only the variants explicitly registered by the field-label/field renderer |
| Text Fields / Elements | Field labels | Placement | No universal label placement | Floating and side-label variants are available only to compatible field anatomies | Text areas, text boxes and containers where supported |
| Buttons / Text Fields | Single-row input and button | Side labels | Field label element may support side placement | Side-label treatments are not supported on single-row inputs or buttons | These anatomies only |
| Buttons / Dropdowns / Badges / Modules | Split variants | Rail geometry | Shared split-shell geometry | No family-specific rail dimensions; reuse canonical shared rail contract | Supported split variants |
| Elements | Directional rails | Divider construction | Shared rail element | Direction-specific divider rules may differ and must follow the canonical directional element | Named directional variants |
| Number Controls | Slider and slider-input | Track/value geometry | Global shell geometry | Slider track, thumb and value-cell geometry are family-owned and source-defined | Slider family only |
| Modules | Header tone | Surface color | Primary/secondary pair roles | Named accent header tone may use the dedicated accent token | Explicit accent module variant |
| Dropdowns | Publisher Bar | Inventory placement | One primary placement per specimen | Dropdowns is primary; Compositions is secondary | Same specimen/source, never a duplicate |
| Tags & Badges | Spectrum tag | Color identity and geometry | Pair-based ordinary control styling | Deterministic alphabetical spectrum palette and tag-specific geometry | Spectrum tag family only |
| Compositions | Scaled composition | Child sizing | Child retains its own original tier | Explicit opt-in policy may resolve child tier from immutable origin | Only compositions with declared metadata |

### 8.2 Individual component exception records

Individual exceptions must be recorded at the narrowest level. Examples of valid records include:

| Target | Property | Inherited rule | Permitted exception | Required record |
|---|---|---|---|---|
| Fixed square icon button | Aspect ratio / footprint | Flexible full-row control width | Inner icon-button face remains square while its shell follows its parent layout | Component name, exact dimension property, supported tiers |
| Specific badge | Label placement | Family label alignment | One badge may use a fixed label placement | Badge variant, placement property, reason |
| Checklist spectrum tag | Size tier | Child may follow composition sizing policy | Remains Mini/20px | Child identity, tier property, composition scope |
| Specific composition child | One or more named dimensions | Child family owns internal geometry | Only explicitly delegated property may be composition-controlled | Child, property list, origin, target and policy |
| Named field-label variant | Placement | Field-label family supported placements | Fixed floating or side placement | Field anatomy compatibility and placement property |

These are examples of record shapes, not permission to add an exception without checking the actual component and source.

### 8.3 Global settings and their ownership

The global settings interface may expose the following shared controls. Each setting must have one canonical state/token owner and a clearly defined set of consumers.

- **GLOBAL SIZE** — selects one of the eight canonical tiers.
- **TEXT FORMAT** — selects a supported shared text layout/format.
- **Pair A / Primary** — controls primary palette role.
- **Pair B / Secondary** — controls secondary palette role.
- **Focus Mode** — controls the shared focus treatment according to its documented modes.
- **Stroke** — controls the shared stroke adjustment through the canonical stroke mechanism.
- **Module Header Tone** — controls module header tone, including the named accent option.
- **Buttons** — family-level supported button settings.
- **Text Fields** — family-level field settings and compatible label choices.
- **Elements** — shared element settings.
- **Modules** — module-family settings.
- **Number Controls** — number-control family settings.
- **Switches & Toggles** — binary/word-toggle family settings.
- **Dropdowns** — dropdown-family settings.
- **Tags & Badges** — tag/badge family settings.
- **Compositions** — composition-owned layout and declared sizing settings.

A setting is not a second source of truth. It is a user-facing control that writes to the canonical owner. Family settings may expose only the options that family supports. Do not invent a setting mode or default value where the canonical setting implementation has not defined one; record the missing contract and resolve it centrally.

### 8.4 Exception quality gates

Before adding or changing an exception, verify:

1. The difference is real and required by anatomy, semantics, accessibility or source evidence.
2. The rule cannot be satisfied by the existing global or family default.
3. The exception is scoped to the smallest correct owner.
4. Unrelated inherited properties remain unchanged.
5. The canonical source is modified, not shadowed by a duplicate.
6. The exception is covered by the appropriate test/specimen.
7. This document and the specialist reference are updated when the normative contract changes.

---

## Implementation and documentation rules

- `tokens.css` is the executable authority for global token values and tier metrics.
- This document is the single normative written authority for global defaults and their inheritance.
- Family guides define only family-owned behavior and link here for inherited rules.
- Element guides define reusable element anatomy and link here for inherited rules.
- Primitive guides define complete control semantics and family-supported variants.
- Composition guides define composition metadata, ownership, layout, scaling and case studies without redefining global tier metrics or global visual defaults.
- HTML references demonstrate the documented contract; they do not become a new source of defaults.
- The intelligence skill routes work to these references but does not override this contract.
- Historical documents must be marked historical or converted to concise pointers when their normative content has been consolidated here.

## Related specialist references

- `tokens.css` — executable global token and tier source.
- `studio-controls.css` — shared control geometry and base styling.
- `docs/skills/studio-controls-intelligence/references/composition-architecture.md` — composition reference router.
- `docs/skills/studio-controls-intelligence/references/composition-design-and-scaling-system.md` — composition blueprint and scaling policies.
- `docs/skills/studio-controls-intelligence/references/composition-ownership-and-layout.md` — composition/child ownership and layout.
- `docs/skills/studio-controls-intelligence/references/composition-sizing-resolver.md` — immutable-origin resolver and canonical tier selection.
- `docs/skills/studio-controls-intelligence/references/composition-testing-and-visual-qa.md` — composition testing and visual QA.
- `docs/skills/studio-controls-intelligence/references/interactive-checklist-case-study.md` — worked checklist reference.
- `docs/interactive-checklist-composition.md` — checklist composition contract.
- `docs/studio-badge-system.md` — badge family contracts.
- `docs/studio-spectrum-tag-system.md` — spectrum-tag exception and color identity.
- `docs/studio-controls-authoring-guide.md` — source-first authoring and verification workflow.
