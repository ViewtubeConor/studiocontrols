# Studio Controls Global Source of Truth

**Repository:** `ViewtubeConor/studiocontrols`  
**Document role:** Single normative authority for global defaults, size tiers, geometry, appearance, interaction states, family defaults and scoped exceptions.  
**Status:** Normative design-system contract; implementation claims must be verified against the target branch.  
**Last reviewed:** 2026-12-30  
**Evidence baseline:** current `main` source inspected at `ba96e09ce59debfa97c60fa425f5ed14a9141d10` on 2026-12-30; implementation details are labeled as verified, policy, or drift.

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
8. **Individual and composition-scoped exceptions** — the narrowest property-scoped deviation for one named component, child or composition.

Composition-owned rules are applied at the level of the composition's own properties. They do not silently supersede child-owned component rules. Composition exceptions are not a parallel authority tier: they are scoped exceptions governed by the same property-level record contract as family and individual exceptions. A composition can own arrangement, spacing, grid, responsive layout and an explicitly opted-in sizing policy; a child continues to own its internal control geometry, typography, semantics and interaction unless a documented interface explicitly delegates a property.

**Request precedence:** The user's explicit current instruction and protected decisions define the requested outcome and scope. They may require a task-specific deviation from a default, but that deviation does not become a permanent system default unless the user explicitly asks to change the system. For every property the request does not address, the global-to-narrow inheritance hierarchy remains in force.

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

| Tier | Height | Border/stroke | Radius | Text/icon size | Text stroke | Icon stroke | Focus outline | Chevron size | Chevron stroke |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px | 0.4px | 1.5 | 0.65px | 8px | 0.714286px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 1.6 | 0.975px | 14px | 1.25px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 2 | 1.3px | 18px | 1.65px |
| Medium | 36px | 3px | 6px | 30px | 0.8px | 1.9 | 1.95px | 22px | 1.964286px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.9 | 1.95px | 28px | 2.5px |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.9 | 1.95px | 38px | 3.392857px |
| Macro | 76px | 5px | 8px | 66px | 1.2px | 2 | 3.25px | 48px | 4.285714px |
| Titanic | 92px | 6px | 12px | 80px | 1.4px | 2.1 | 3.9px | 58px | 5.178571px |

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


### 2.6 Derived tier dimensions and shared spacing

The following relationships are defined by the current token source. They are included to explain the system, not to authorize component-local recalculation.

| Property | Canonical rule |
|---|---|
| Control height | `--sc-height`, selected tier height |
| Applied stroke | `--sc-stroke` = tier stroke × `--sc-stroke-scale` |
| Square rail face | `--sc-rail-size` = height − 2 × applied stroke |
| Split rail track | `--sc-split-rail-track` = rail face + one divider stroke |
| Rail glyph | Height × 0.82; stacked glyph height × 0.41 |
| Icon size | `--sc-icon-size` = tier text/icon size |
| Composition spacing | `--sc-composition-space` = 4px × `--sc-composition-scale` |
| Dropdown menu gap | Height × 0.181818 × composition scale |
| Dropdown menu padding | Height × 0.090909 × composition scale |
| Dropdown row gap | Height × 0.068182 × composition scale |
| Split-input clearance | Height × 0.090909 × composition scale |
| Textarea/text-box minimum height | Height × 2.090909 |
| Textarea/text-box font size | clamp(7px, tier text size × 0.473684, 24.6px) |
| Textarea text stroke | Tier text stroke × 0.5 |
| Text-box block padding | Height × 0.227273 |
| Text-box inline padding | Height × 0.272727 |

The token source also defines a separate icon-stroke value and chevron-stroke value for each tier. Those values are shown in the table above where applicable; do not derive them from the border stroke. The global Stroke setting scales the border token through `--sc-stroke-scale`; it does not authorize rewriting the other tier metrics unless the canonical source explicitly connects them.

**Fixed tier-independent properties:** font family, global weight 1000, uppercase control-label treatment, tracking 0, single-line line-height 1, multiline line-height 0.85, semantic color roles, interaction meaning and focus timing. Family-owned typography roles may explicitly differ.

**Nested scopes:** `.sc-tier-scope` and `.sc-scope` receive the full tier token set. `[data-fixed-size]` resets composition scaling to 1 for the explicitly scoped subtree; it does not freeze unrelated parent layout.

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


### 3.8 Square faces, special shapes and nested tier scopes

- A square icon-button face uses a 1:1 footprint. Its surrounding row/shell may still fill the available width.
- Circle icon buttons and radios retain circular footprints.
- Checkbox faces retain their own documented aspect ratio; square appearance alone does not make them icon rails.
- Switch track/handle and slider track/thumb dimensions are family-owned, not inferred from rail dimensions.
- Nested tier scopes inherit the complete tier token set. Do not copy individual token values into nested components.

### 3.9 Family-owned field and module geometry

- Textarea and read-only text-box minimum height, padding, font size and line-height follow the dedicated token relationships in Section 2.6.
- Text boxes are read-only multiline display surfaces, not text inputs or textareas; their semantic and focus behavior must follow the actual renderer.
- Module body copy, title and subtitle are distinct typography roles owned by the module-body typography source. Do not apply the heavy uppercase control-label treatment indiscriminately to body copy.
- Slider readout/reset/chevron sections use the shared divider-inclusive rail track. The reset action itself occupies the square rail face inside that track.

### 3.10 Viewport bounds and responsive fallback constraints

- Menus must remain within the viewport; the fallback layer constrains width to viewport width minus 16px and height to viewport height minus 16px, with vertical scrolling when required.
- Flexible center regions may shrink, but fixed square rails must retain their aspect ratio.
- Text wrapping and truncation are family-owned; multiline surfaces use the source-defined overflow-wrap behavior.
- Parts stack only when the component's minimum viable width at the selected tier cannot fit its container. Do not introduce arbitrary breakpoints without verifying the component's minimum geometry.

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

The system supports one shared 12-color palette for both Pair A and Pair B. The current picker order and readable palette index are:

| Palette name | Hex |
|---|---|
| Cyan | `#36E0F6` |
| Rose | `#FA618A` |
| Coral | `#FF7F6B` |
| Orange | `#FFA85C` |
| Yellow | `#FFDA47` |
| Lime | `#C0F240` |
| Green | `#3FEE56` |
| Teal | `#4EE4BE` |
| Royal | `#528FFA` |
| Purple | `#A467F4` |
| Magenta | `#F55EFC` |
| Pink | `#FF7AC8` |

The current default Pair A is Cyan (`#36E0F6`); Pair B is Coral (`#FF7F6B`). The executable picker list is `GLOBAL_SETTING_COLORS` in `app.js`; `tokens.css` supplies the CSS fallbacks. The separate `PALETTE` array in `app.js` currently repeats the same values in a different order for randomization. Treat that as a known duplicate-source cleanup item: consolidate both consumers onto one canonical palette array before changing palette membership or values. Do not reproduce or fork the palette list in component CSS.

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


### 4.6 Verified token relationships and family typography

- Primary token: `--sc-primary: var(--pair-a, #36e0f6)`.
- Secondary token: `--sc-secondary: var(--pair-b, #ff7f6b)`.
- Structural border: `--sc-border: #000`.
- Control face: primary by default; rail face: secondary by default.
- Field rest fill: 50% white mixed with 50% primary.
- Field focus fill: 70% white mixed with 30% primary.
- Focus text and focus text-stroke color: black.
- Focus outline offset: 0; focus fade: 500ms; focus hold: 1500ms.
- Accent module header tone: named yellow `#ffda47`; it is a dedicated accent option, not a third pair role.
- Shared title/subtitle formatting uses the canonical formatter hooks (including `data-text-base` and `data-text-subtitle`) where the consuming family supports it. The documented two-line subtitle scale/weight must be treated as formatter-specific, not as a new global font size.
- Module body copy is a separate role: source-defined body copy uses normal sentence case and its own weight/line-height; module title and subtitle have separate rules in `module-body-typography.css`.

These values are source-derived defaults. Palette fallbacks are fallback values only; active Pair A/Pair B settings always take precedence.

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

### 5.7 Native semantics and keyboard baseline

Use native HTML semantics where possible. Every interactive component must have an accessible name, correct role/state, keyboard operation and visible focus. Do not use a visual-only state as a substitute for the semantic state.


### 5.8 Number-control keyboard and value behavior

Use native semantics and native keyboard behavior first. Where a family adds custom keyboard controls, its contract must define them explicitly.

The current Number Controls contract includes:
- Arrow keys adjust the value by one configured step.
- Home/End move to the configured minimum/maximum.
- Press-and-hold begins repeating after 350ms, then repeats at 100ms intervals.
- Publisher Bar steppers use their own accelerated repeat interval (25ms) where that implementation is active.
- Releasing, cancelling, leaving the active pointer target or losing pointer capture stops repetition.
- Values clamp to configured bounds; step and precision are explicit control properties (precision range 0–8 in the current family contract).

Do not apply these repeat timings to unrelated buttons or controls. Family-level keyboard contracts must include cancellation and lost-focus/pointer-capture cases.

### 5.9 Shared dropdown layer behavior

The canonical menu-layer owner is `StudioDropdownLayer` in `dropdown-layer.js`.

Verified source behavior:
- Popover-capable browsers use native `popover="manual"` so menus enter the browser top layer and escape ordinary ancestor clipping.
- CSS anchor positioning is the preferred positioning path when supported.
- Where Popover exists but CSS anchor positioning does not, a frame-coalesced fixed-position fallback measures the trigger and menu and updates on scroll/resize.
- The fallback positions below the trigger with a 4px offset when space permits; otherwise it positions above. It maintains an 8px viewport margin, constrains menu width to viewport width minus 16px and applies a maximum height with vertical scrolling.
- Trigger width is the default menu width. `data-sc-layer-width="content"` opts into content width, still constrained to the viewport.
- Without Popover support, the layer preserves the menu family's ancestor-relative positioning and applies the legacy high z-index rather than incorrectly switching to viewport-fixed positioning.
- The most recently opened native popover is above earlier popovers in the browser top layer.
- **Global dismissal default:** every menu attached to the shared layer automatically closes on an outside pointer interaction (mouse click, pen tap or touch tap). The listener runs in the document capture phase so it applies consistently to all dropdown families and compositions.
- An interaction whose composed event path is inside the open menu or its associated trigger does not dismiss that menu. Interacting with a different trigger closes the previously open menu before the new trigger's activation is handled.
- Outside dismissal synchronizes the associated trigger's `aria-expanded` state and emits `studio-dropdown-dismiss` from the menu so a composition can synchronize its own open state.
- Menus must use `StudioDropdownLayer.open/close` to participate in the global open-state registry; direct, untracked visibility changes are not the canonical path.

The menu layer owns attachment, positioning, global outside dismissal and open/close mechanics. Menu content, selection semantics, keyboard navigation and trigger behavior remain owned by the dropdown family.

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


**Additional source-grounded family contracts:**
- Field rest and focus fills use the shared field tokens in Section 4.6.
- Textarea/text-box typography and minimum dimensions use the dedicated tier relationships in Section 2.6.
- A read-only text box is a multiline display surface (`div`), not an editable input. Its focusability is determined by its actual markup/renderer.
- The current `.sc-text-box` CSS source declares a secondary outline on the base selector as well as its focus selectors. This is recorded as a source fact and drift item in Section 8; do not describe the existing implementation as focus-only until corrected and verified.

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


**Additional family contract:** Numeric values clamp to their declared minimum/maximum; step and precision are explicit properties. The current precision contract allows 0–8 decimal places. Combined slider/number-input controls coordinate a single value and must not fork their state. Slider rail sections use `--sc-split-rail-track`; the reset action uses the square face inside that track.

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


**Additional family contract:** Square icon badges reuse the canonical square icon-button shell; split badges reuse the shared split shell/rails. Badge Switch keeps the label/face separate from the binary switch hit target: only the switch is interactive unless the owning variant explicitly declares otherwise. Closeable tags/badges use a distinct circular 1:1 close control.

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

**Supported policy vocabulary:** Follow base, Preserve ratios, Fixed source exception and Hybrid. These are named policy choices, not implied behaviors; a composition must declare which it uses and the properties it owns.

When composition-owned dimensions scale, use the canonical composition-scale mechanism (currently `--sc-composition-scale` and its derived tokens). A `[data-fixed-size]` subtree resets that scale to 1. This does not override child geometry/typography ownership and does not replace the child's immutable original tier.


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


### 8.1.1 Detailed family exception register (F1–F15)

The following IDs preserve the more specific exception taxonomy from the alternate PR version. They are subordinate to the inheritance rules above. **Verified** means the cited source was inspected; **drift** means source and intended behavior disagree; **policy** means the rule needs implementation/verification before being treated as an existing behavior.

| ID | Family / variant | Property | Inherited default | Exception or constraint | Scope / evidence |
|---|---|---|---|---|---|
| F1 | Text Fields / editable content | Text alignment | General action content is centered | Editable values and multiline content are left-aligned | Text-field family contract |
| F2 | Text Fields / textarea | Typography and dimensions | General tier text and control height | Tier-derived textarea font, half text-stroke, line-height 0.85 and tier-derived minimum height | Verified in `tokens.css` |
| F3 | Text Fields / text box | Rest boundary | Shared shell boundary | Black perimeter plus primary inset boundary remain visible at rest | Verified in `text-box-controls.css` |
| F4 | Text Fields / textarea | Focus outline | Shared focus outline | Focus-only treatment applies only to variants whose renderer/source explicitly implements it | Variant-level verification required |
| F5 | Text Fields / `.sc-text-box` | Outline at rest | Focus-only outline expectation | **Drift:** `text-box-controls.css` sets `outline: var(--sc-focus) solid var(--sc-secondary)` on the base `.sc-text-box` selector and repeats it in focus selectors. The current text box therefore has a resting outline; do not claim focus-only behavior until implementation is reconciled. | Verified source drift; not changed by this document |
| F6 | Field Labels / side label | Placement | Floating/fixed label choices | Side labels only on compatible multiline/text-box/container anatomies; excluded from single-row inputs and buttons | Family compatibility rule |
| F7 | Side Labels / named treatments | Color treatment | Pair-based label styling | L7 SPINE uses secondary; L24 EDGE TAPE uses black with white text | Variant-level exception; verify against active label source before editing |
| F8 | Tags & Badges / split badge | Geometry | Badge-specific shape | Reuse the shared split-button shell and rails | Shared geometry contract |
| F9 | Tags / spectrum tag | Color and geometry | Pair colors and global tier | Deterministic alphabetical color identity and tag-specific geometry | Specialist spectrum-tag source owns exact palette/geometry |
| F10 | Dropdowns / Publisher Bar | Catalog placement | One primary specimen placement | Primary under Dropdowns; secondary reference under Compositions; both point to the same source/specimen | Inventory exception |
| F11 | Number Controls / sliders | Track and thumb | Shared shell geometry | Track/thumb are slider-family owned; slider rail sections use shared divider-inclusive rail track | Verified in `slider-geometry.css` |
| F12 | Feedback / alerts and toasts | Color semantics | Pair fills | Named red/green/yellow two-tone status treatments remain semantic exceptions | Family/variant source verification required |
| F13 | Switches & Toggles / RectSwitch and word toggles | Layout variants | No universal split enum | Their own named layout variants; do not expose unsupported split arrangements | Family-owned anatomy |
| F14 | Closeable Tags & Badges | Close control | Square rail | Circular 1:1 close action | Variant-level exception |
| F15 | Upload frame / video catalog | Inner layout | Shared outer perimeter and tier | Drop-target and catalog internals remain family/composition-owned | Family-specific layout; do not clone global shell |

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


### 8.2.1 Detailed individual exception register (I1–I8)

| ID | Component | Property | Inherited rule | Individual exception | Evidence / scope |
|---|---|---|---|---|---|
| I1 | Interactive Checklist | Composition reference tier | Global selected tier | Standard (44px) reference tier | Checklist case study; verify against its canonical blueprint |
| I2 | Interactive Checklist spectrum tag | Child tier | Child may follow composition scaling | Fixed Mini (20px) | Property-scoped fixed-size child |
| I3 | Interactive Checklist X-checkbox | Original tier | Child follows composition tier | Immutable Supreme origin; preserve ratio and resolve independently (Macro at Supreme composition tier) | Composition sizing case study |
| I4 | Interactive Checklist subtitle | Original tier | Child follows composition tier | Immutable Compact origin; preserve ratio and resolve independently (Medium at Supreme composition tier); Standard restores Compact exactly | Composition sizing case study |
| I5 | Interactive Checklist completion bar and row layout | Layout dimensions | Child-owned layout | Composition owns bar/row arrangement metrics; child controls retain internal geometry | Composition-owned layout only |
| I6 | Publisher Bar | Time/date allocation | Flexible equal distribution | Time area reserves the width of `12:58`; date uses remaining width and displays month/day | Publisher Bar-specific layout; verify current renderer |
| I7 | Publisher Bar | Rail corner rounding | Shared shell radius | Only the outer calendar and AM/PM rails receive the named radius-minus-stroke treatment | Publisher Bar-specific geometry; verify current renderer |
| I8 | Named icon buttons/badges | Footprint or label placement | Tier sizing and family alignment | Fixed square size or fixed label placement only for the named component and named property | Must be individually registered; never generalized |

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


## 9. Canonical global settings and indexes

This section is the normative index for the shared settings exposed by the Confirmed Primitive Library. A setting control is an interface to a canonical owner; it is not an independent source of design values. The current UI wiring is implemented in `app.js` and consumes the tokens and family sources named below.

### 9.1 Global setting index

| Setting | Canonical state / values | Current default | Owner and scope |
|---|---|---|---|
| GLOBAL SIZE | Eight canonical tier IDs: `micro`, `mini`, `compact`, `medium`, `standard`, `supreme`, `macro`, `titanic` | `standard` | `tokens.css` defines metrics; `app.js` applies the selected tier; consumers inherit unless explicitly scoped |
| TEXT FORMAT | `one-line`, `two-line`, `title-subtitle` | `one-line` | Shared formatter selectors in `studio-controls.css`; `app.js` cycles/applies supported formats |
| PAIR A / PRIMARY | The 12-color palette in §4.1 | Cyan, `#36E0F6` | `app.js` setting state writes `--pair-a`; `tokens.css` consumes it as `--sc-primary` |
| PAIR B / SECONDARY | The same 12-color palette in §4.1 | Coral, `#FF7F6B` | `app.js` setting state writes `--pair-b`; `tokens.css` consumes it as `--sc-secondary` |
| FOCUS MODE | `stroke`, `glow`, `both` | `stroke` | `app.js` sets `data-focus-mode`; `studio-controls.css` defines the visual modes |
| STROKE | `0.75`, `1`, `1.15`, `1.3`, `1.5` | `1` (tier default) | `app.js` writes `--sc-stroke-scale`; `tokens.css` applies it to the tier border stroke |
| MODULE HEADER TONE | `default`, `accent` | `default` | `app.js` applies the tone state; module family sources consume it; accent uses `--sc-accent-tone` |
 
The Stroke labels are presentation only: `0.75` = Light (75%), `1` = Tier Default, `1.15` = Medium (115%), `1.3` = Heavy (130%), and `1.5` = Extra (150%). Stroke scales the border-stroke token; it does not independently scale icon stroke, text stroke, chevrons, radius, focus width or layout unless a canonical source explicitly binds that property.

The Text Format control supports the three named formats above. It must affect only elements with a supported formatter contract. Editable text inputs and multiline writing content are not to inherit button-label formatting merely because they share the same global setting surface.

The Focus Mode values are mutually exclusive modes, not three independent toggles. Their appearance must remain distinct from selected, pressed and disabled state. A focus mode must preserve keyboard-visible focus and must not change layout footprint.

### 9.2 Tier index and display order

The canonical tier order is always smallest-to-largest as defined in §2.1. The current GLOBAL SIZE dropdown displays options largest-to-smallest for selection convenience. That reversed presentation order is not a second tier index and must not be copied into architecture, resolver, documentation or test ordering. Tier IDs and metrics remain stable regardless of UI order.

All tier-aware settings, selectors, specimen controls, composition metadata and test matrices must use the same eight IDs. Do not create a family-specific alias, alternate spelling, ordinal ladder or intermediate tier. If a family supports only a subset, declare the subset while preserving canonical IDs.

### 9.3 Library group and family navigation index

The global settings bar also exposes selectors that navigate to library groups/specimen subgroups. These are inventory navigation controls, not global visual settings and not a second family-default registry.

The current library navigation groups are:

1. Buttons
2. Text Fields
3. Elements
4. Overlays & Feedback
5. Modules
6. Number Controls
7. Switches & Toggles
8. Word Controls & Toggles
9. Dropdowns
10. Tags & Badges
11. Compositions

The executable navigation index is `GLOBAL_SETTING_GROUPS` in `app.js`; available subgroup options are discovered from the live `.sc-library-subgroup` specimens. Keep this navigation list synchronized with the actual library inventory. Do not turn navigation groups into new taxonomy levels: a design's semantic classification is defined in §10 and the classification decision tree.

### 9.4 Setting ownership and precedence

- Global settings write only to their canonical state/token/renderer owner.
- A family setting may expose only values supported by that family; unsupported settings are omitted, not disabled as a substitute for a valid contract.
- A composition may coordinate its own layout and explicitly declared scaling policy, but does not silently replace child-owned control settings.
- A local setting may override a global selection only when its scope, precedence and reset behavior are explicit.
- A user request for a one-off design does not permanently change a global default unless the user explicitly asks to change the system default.
- A setting's displayed label, dropdown order or current UI implementation does not redefine its underlying canonical value.
- If a setting has no verified implementation owner, mark it policy/pending; do not invent state, persistence or side effects.

### 9.5 Settings change checklist

Before changing a global setting:
1. Identify its canonical state, token or renderer owner.
2. Trace every consumer and any compatibility controls.
3. Confirm the default, supported values, scope and reset behavior.
4. Change the owner rather than adding a second state variable or late CSS override.
5. Update this index only when the normative contract changes.
6. Verify all affected families, nested scopes, keyboard behavior and responsive behavior.
7. Check that the setting does not leak into unsupported control anatomies.

---

## 10. Design identity, taxonomy and assembly relationships

The following definitions govern classification across the library. Classification describes what a design is; implementation structure describes how it is built. Do not collapse these dimensions into one hierarchy.

| Term | Normative meaning | Boundary |
|---|---|---|
| Building block | A reuse role describing that an existing design is consumed by another design | Not a taxonomy level or a new component type |
| Element | A recurring reusable design/interaction part that is not itself a complete task-oriented control | Owns its part-level anatomy and contract; consumers reuse it rather than copy it |
| Primitive | A complete, independently meaningful semantic control with its own task/value/state, interaction and accessibility contract | A primitive may be implemented by one or more components |
| Component | An implementation unit/API/markup/lifecycle/behavior boundary | May implement a primitive, Element, module or composition; not synonymous with primitive |
| Component family | Related components sharing a genuine task, interaction, anatomy and source contract | Shares only the behavior and properties actually common to the family |
| Compound | Exactly two existing same-tier components directly connected to form one continuous shared perimeter/seam | One explicit owner controls the shared perimeter/seam; child source identities remain independent |
| Module | A bounded functional section that organizes controls/content within a distinct section boundary | May contain multiple primitives/elements; not automatically a composition |
| Composition | An intentional arrangement of two or more independently meaningful building blocks into a larger layout or workflow | May mix tiers; owns declared arrangement/orchestration, not child internals by default |
| Tool | A task-oriented experience that guides a user through an outcome | May be composed from modules, compositions and primitives |
| Specimen | An inspectable example/reference used to compare, document or verify a design | Does not automatically establish production status or canonical source ownership |

Versions, variants, states, tiers, settings and specimens are separate dimensions, not taxonomy classes. A version records lineage; a variant records a supported design alternative; a state records current interaction/semantic condition; a tier records size; a setting selects a supported configuration; a specimen renders an example.

### 10.1 Classification and reuse rules

- Classify semantic identity before selecting an implementation pattern or inventory placement.
- A complete disclosure control with its own expanded/collapsed state and keyboard contract is not merely an Element; its reusable chevron affordance may be an Element.
- Two designs that look alike are not one family unless their task, interaction, anatomy and source contracts genuinely align.
- A Compound is a specific assembly relationship, not a generic name for any split control, grouped pair or composition.
- A composition does not become a primitive merely because it is visually presented as one card or one gallery specimen.
- A design can have many consumers and parent compositions but retains one canonical implementation owner.
- One specimen has one primary inventory placement. Secondary discovery is expressed through linked metadata, not duplicate runtime instances.

Use [Design Classification Decision Tree](./skills/studio-controls-intelligence/references/design-classification-decision-tree.md) before creating or reclassifying a design. Use [Building Blocks](./skills/studio-controls-intelligence/references/building-blocks.md) for reuse and parent/consumer relationships.

### 10.2 Relationship graph contract

Track design identity and implementation ownership as connected but distinct records. A relationship record may include:
- Stable design ID and primary classification.
- Reuse role and relationship type: contains, consumes, pairs, shares-perimeter-with, depends-on, version-of, variant-of or supersedes.
- Canonical implementation/document source and verified revision.
- Parent compositions/modules and direct consumers.
- Immutable child origin tier and composition reference tier where applicable.
- Declared scaling policy and property ownership boundary.
- Registered exceptions, tests, evidence status and lifecycle state.

The relationship graph links to canonical source records; it does not copy token values, implementation code, settings state or resolver logic. A child may have many parents/consumers while retaining one canonical source.

---

## 11. Unified canonical source, import and dependency architecture

### 11.1 Governing rule: one owner, many consumers

Every shared value, behavior, geometry, renderer, factory and load-order decision has one canonical owner. Consumers reference that owner; they do not create shadow implementations.

Unify responsibilities only when their semantics, lifecycle, supported values, accessibility behavior and dependency contracts genuinely match. Similar CSS, repeated labels or visual resemblance alone are not proof of shared ownership. Preserve legitimate family specializations and property-scoped exceptions.

The canonical dependency direction is:

`tokens and global contracts → shared Elements/primitives → family renderers → modules/compositions → specimens and evidence`

Documentation routes to and describes these sources; it is not imported by runtime code. Experimental HTML/prototypes may demonstrate the system but must never become production imports or override confirmed source.

### 11.2 Canonical source ownership index

| Concern | Canonical owner | Contract / consumers |
|---|---|---|
| Global token values and all eight tier metrics | `tokens.css` | CSS custom properties; all tier-aware consumers |
| Shared base geometry, color application, typography, focus and common states | `studio-controls.css` | Imports `tokens.css`; shared control families |
| Global settings UI, setting value application and library-group navigation | `app.js` | `GLOBAL_SETTING_SIZES`, `GLOBAL_SETTING_COLORS`, `GLOBAL_SETTING_GROUPS`, setting builders and apply handlers |
| Root browser entrypoint and ordered asset graph | `index.html` | Canonical stylesheet and deferred-script load order |
| Shared dropdown attachment, positioning and dismissal | `dropdown-layer.js` | `StudioDropdownLayer`; all participating dropdowns/overlays |
| Shared rail/chevron construction and styling | `studio-rail-elements.js` / `studio-rail-elements.css` | Shared rail factories and their consumers |
| Family markup and interaction | Owning family JavaScript source | One renderer/initializer per family contract |
| Family-only geometry and visual behavior | Owning family stylesheet | Family consumers only |
| Composition arrangement, state and declared sizing policy | Composition source pair | Its identified children; no copied child primitives |
| Regression and source-contract protection | `tests/` | Automated behavior, geometry, ownership and load-graph checks |
| Normative written global contract | This document | All design, implementation, review and documentation work |
| Repository authoring workflow | `docs/studio-controls-authoring-guide.md` | Branching, discovery, implementation and delivery |
| Agent task sequence and authority routing | `references/agent-operating-manual.md` | Agent workflow; does not redefine global values |

This is the stable ownership index, not a substitute for checking exact symbols, imports and consumers on the target branch. The [Source Registry Template](./skills/studio-controls-intelligence/references/source-registry-template.md) records the exact symbol/selector, consumers, exceptions, tests and verified revision when ownership is audited or changed.

### 11.3 Canonical import and load-graph contract

For the Confirmed Primitive Library, `index.html` is the single root browser entrypoint and the canonical import/load-order source.

1. **CSS root:** `index.html` links `studio-controls.css` first. That stylesheet imports `tokens.css` as its first rule. Do not add a second direct `tokens.css` link to the page or copy its values into another stylesheet.
2. **Stylesheet order:** family stylesheets are linked from `index.html` in explicit cascade order. That order is part of the implementation contract; do not alphabetize, reorder or duplicate links without tracing cascade dependencies and verifying the rendered result.
3. **Script order:** scripts are loaded with `defer` and their document order is intentional. A provider/factory must load before any consumer that calls it. In particular, inspect the active graph for dependencies such as `dropdown-layer.js`, `studio-rail-elements.js` and `interactive-checklist-sizing.js` before moving or adding consumers.
4. **One inclusion per asset:** a stylesheet or script is included once in the root graph. Do not add a second loader, inline duplicate initialization, or a second path to the same asset.
5. **No shadow entrypoints:** do not create a competing library root page, runtime import manifest or dynamically assembled load list to bypass `index.html`. A deliberately standalone reference specimen may have its own explicit imports, but it remains an isolated specimen and is not the production/library entrypoint.
6. **CSS imports:** use `@import` only where the canonical stylesheet architecture explicitly owns it. Do not use nested or late imports as a way to bypass load order or create a second token entry.
7. **JavaScript modules:** preserve the repository's current script/module conventions. Do not convert classic deferred scripts to ES modules, add a bundler or introduce dynamic imports merely to reorganize files. A module migration requires a separate architecture decision, complete dependency audit and regression plan.
8. **Local assets:** prefer repository-owned styles/scripts and local icon assets. Do not introduce a CDN, icon font or remote runtime dependency as a substitute for an existing local source.
9. **Documentation and prototypes:** documentation, screenshots and reference HTML are not runtime dependencies. Production sources must not import prototypes or depend on specimen-only selectors/markup.

When adding or removing a source file, update the canonical owner and its consumers, then update `index.html` exactly once in the correct order. If a file is intentionally not loaded by the main page, document the separate entrypoint and its scope rather than adding a duplicate inclusion.

### 11.4 Import-graph change and audit workflow

Before changing imports or source ownership:
1. Inspect `index.html` on the target branch and record its current CSS and script order.
2. Inspect all `@import` declarations, script tags, module imports, dynamic loaders and initialization entrypoints for the affected files.
3. Trace direct and transitive consumers; confirm the provider is loaded before each consumer.
4. Identify duplicate inclusions, circular dependencies, duplicate factories/listeners and stale files.
5. Classify each candidate as canonical, intentional specialization, duplicate, stale or unresolved. Do not delete an unresolved candidate.
6. Make the smallest owner-level change; update consumers rather than adding a parallel import or override.
7. Run the relevant source/load-graph tests and full test suite; inspect browser console, network, keyboard behavior and visual states when runtime behavior is affected.
8. Update the source registry, this document and affected specialist references in the same change.
9. Review the final diff for accidental cascade changes, duplicate source definitions and unrelated edits.

### 11.5 Shared-source consolidation rules

- One canonical token per shared value; one canonical factory per shared Element; one owner for each setting state; one resolver for each declared sizing contract; one owner for each outer perimeter/seam.
- Do not create a second registry, token ladder, palette, settings store, factory, resolver or menu-layer implementation.
- Do not centralize behavior that is genuinely family-specific. Keep a specialization at its narrowest owner and register the exact exception.
- Do not remove a duplicate-looking selector/helper until its consumers, load order, side effects and test coverage have been checked.
- Report confirmed duplicates separately from suspected duplicates. A search match is evidence to inspect, not permission to delete.
- When a duplication is discovered but not corrected in the current task, record it as drift with owner, scope, risk and follow-up; do not present it as already unified.

---

## 12. Agent operating workflow, skills and verification

This document owns the normative design rules. The agent operating manual, Intelligence skill and authoring guide route execution; they must not create competing global defaults or exceptions.

### 12.1 Required reading route

For material work on any Studio Controls design:
1. Read repository `AGENTS.md` and `docs/skills/studio-controls-intelligence/SKILL.md`.
2. Read this Global Source of Truth and inspect the executable owner for every property being changed.
3. Follow [Agent Operating Manual](./skills/studio-controls-intelligence/references/agent-operating-manual.md) for the end-to-end sequence.
4. Follow [Studio Controls Authoring Guide](./studio-controls-authoring-guide.md) for repository-specific implementation and delivery.
5. Classify the design with [Design Classification Decision Tree](./skills/studio-controls-intelligence/references/design-classification-decision-tree.md).
6. Load only relevant specialist references, including the taxonomy crosswalk, Element, primitive, family, composition, variance and source-architecture guides.
7. Use [Design Specification Template](./skills/studio-controls-intelligence/templates/design-specification.md) for material new designs or changes to an existing contract.
8. Use [Verification Gates](./skills/studio-controls-intelligence/references/verification-gates.md) to choose evidence and report results.

The Intelligence skill is modular: start with its master file, route by capability/classification, then load only the specialist reference needed. Do not load every reference for every task. If a task spans multiple owners, load each relevant specialist contract and preserve their boundaries.

### 12.2 Required execution sequence

1. **Understand the request:** record the desired outcome, explicit constraints, protected decisions, scope, acceptance criteria and whether the change is exploratory, confirmed or corrective.
2. **Reconcile repository state:** verify repository, default branch, current branch, working tree, recent commits, open PRs and overlapping work. Never rely on stale branch/PR status.
3. **Inspect the system:** read the active entrypoint/load graph, relevant sources, consumers, tests, specimens, current documentation and relationship records before editing.
4. **Classify and route:** decide whether the design is an Element, primitive, component, family, Compound, module, composition, tool or specimen. Choose its primary inventory placement only after classification.
5. **Find and reuse:** search existing implementations, APIs, Elements, variants and family sources. Reuse or extend a valid source before proposing a new one.
6. **Specify:** define identity, semantic purpose, owner, anatomy, supported tiers/variants, global inheritance, exact exceptions, states, keyboard/accessibility behavior, responsive behavior, dependencies and verification evidence.
7. **Plan dependencies:** order work from canonical tokens/shared sources through Elements/primitives, family renderers, compositions, specimens, documentation and tests.
8. **Implement at the canonical owner:** change the narrowest correct source. Preserve unrelated inherited properties. Do not create late overrides, duplicate imports or parallel implementations.
9. **Verify proportionately:** use test-first development for behavior changes; run focused and full repository tests; inspect relevant tiers, states, narrow/wide layouts, keyboard paths, reduced motion and accessibility where applicable. For documentation-only work, validate links, paths, source claims, terminology and index consistency.
10. **Reconcile and deliver:** update this document only for normative global changes; update the source registry and specialist references where ownership/contracts change; update specimens, tests, backlog and capability routing as needed. Review the diff and report exact evidence, limitations, branch and PR status.

### 12.3 Design exploration and controlled variance

Exploration is permitted, but it must not silently become a confirmed global or family default.

- S0 Faithful: preserve the source design and behavior.
- S1 Bold: introduce a deliberate, bounded variation while preserving the system identity.
- S2 Wild: explore a materially different direction and clearly label it provisional.
- Use the System DNA and Creative Moves references as optional exploration tools, not mandatory recipes.
- Mark unapproved concepts `PROVISIONAL`; record their source, differences, assumptions and promotion criteria.
- Promote a design only after its identity, source ownership, behavior, accessibility, supported tiers, specimen provenance and verification are accepted.

Use [Variance Protocol](./skills/studio-controls-intelligence/references/variance-protocol.md) for version/variant/state/experiment distinctions and lifecycle rules.

### 12.4 Verification and evidence rules

Evidence must state what was actually inspected or run. Keep these categories separate:
- Source inspection and ownership/load-graph audit.
- Automated tests and exact command/result.
- Runtime interaction and browser-console checks.
- Visual inspection and the tiers/states/viewports inspected.
- Responsive behavior.
- Keyboard and accessibility checks.
- Reduced-motion checks.
- CI workflow/job status and commit SHA.

For behavior changes, follow the repository's test-first workflow. For visual/browser changes, source inspection alone is insufficient. For documentation-only changes, do not claim application tests or visual verification; report the documentation checks actually performed. Never state “all tests pass”, “visually verified”, “accessible” or “CI green” without the corresponding evidence.

---

## 13. Documentation, provenance and change control

### 13.1 Document ownership

- This file is the only normative written source for global defaults, tier metrics, geometry, appearance, interaction defaults, family inheritance, composition ownership and registered global/family/individual exceptions.
- `tokens.css` is the executable authority for global token values and tier metrics.
- `studio-controls-authoring-guide.md` owns repository authoring workflow.
- `agent-operating-manual.md` owns agent execution sequence and authority routing.
- The Intelligence `SKILL.md` owns capability routing and specialist-reference discovery.
- Specialist references own their declared local anatomy, APIs, family behavior, composition blueprint, scaling resolver and test detail.
- The source registry records ownership and relationships; it does not override source or duplicate its values.
- HTML references and specimens demonstrate the contract; they do not establish new defaults.
- Historical documents are provenance only. Convert superseded normative documents into compatibility pointers or mark them historical.

### 13.2 Required documentation updates

When a normative global rule changes:
1. Update the canonical executable owner if implementation changes.
2. Update this document's relevant section and evidence status.
3. Update the Global Defaults router only if navigation or section routing changes; do not copy the values there.
4. Update affected specialist references, source registry, tests and specimens.
5. Update indexes, capability map and documentation backlog where coverage or task routing changes.
6. Check all links, tier lists, exception records and terminology for consistency.

A family-only change updates its specialist source and reference; it does not require duplicating global defaults here. A composition-only change updates its blueprint/resolver/test references and records only the global ownership implications here.

### 13.3 Global exception and source-conflict protocol

When an exception or conflict is proposed:
1. Identify the exact property and intended owner.
2. Compare the proposed behavior with the global default and existing family/individual exceptions.
3. Verify the active target-branch source and all affected consumers.
4. Decide whether it is a valid new exception, accidental drift, stale documentation or an unresolved policy.
5. Register only the narrowest property scope with inherited value, override, rationale, evidence, dependencies and verification.
6. Preserve all unrelated inherited properties.
7. Update tests/specimens and affected documentation.
8. Remove superseded material only after source and reference tracing proves it is unused.

### 13.4 Versioning, PR reconciliation and release evidence

- Use a task-specific branch from the latest default branch; do not build from a stale consolidation branch.
- Inspect open PRs and compare base/head before touching shared files. Reconcile newer changes instead of overwriting them.
- Preserve user-protected decisions and unrelated work.
- Keep one active successor PR for a consolidated change; close older PRs only when the replacement is ready and clearly supersedes them.
- Verify mergeability, required reviews, status checks, branch protection and exact head SHA immediately before merging.
- Merge only when explicitly requested and GitHub reports the PR is mergeable and required gates are satisfied.
- Record the merge commit and verify the resulting default-branch content after merge.

## Evidence, policy and known drift ledger

This document intentionally distinguishes what the source currently does from what the design system intends.

| Topic | Evidence status | Current understanding | Required handling |
|---|---|---|---|
| Eight tier metrics, icon stroke, chevrons and scale ratios | **Verified** | Read from `tokens.css` on the reviewed branch | Keep this table synchronized with token changes |
| Palette arrays in global settings | **Drift / cleanup** | `app.js` currently defines the same 12 palette hex values in both `GLOBAL_SETTING_COLORS` and `PALETTE`, with different array order | Keep `GLOBAL_SETTING_COLORS` as the canonical named palette and derive randomization values from it in a separately tested implementation change; do not add another palette copy |
| Global settings and group navigation | **Verified** | `app.js` owns current settings controls, values and library-group navigation; `index.html` supplies the compatibility controls/default values | Keep the index in §9 synchronized with the executable owner; group pickers navigate specimens and are not design-setting registries |
| Root import/load graph | **Verified** | `index.html` is the root CSS/script list; `studio-controls.css` imports `tokens.css` first; scripts use ordered `defer` loading | Preserve the explicit load order and audit provider-before-consumer dependencies before changing imports |
| Rail face and split track formulas | **Verified** | `--sc-rail-size` and `--sc-split-rail-track` derive from selected height/stroke | Consumers use the tokens, not local arithmetic |
| Field rest/focus mixes | **Verified** | Shared tokens define 50/50 rest and 70/30 focus mixes | Family CSS consumes tokens |
| Text-box resting outline | **Drift** | Base `.sc-text-box` currently declares a secondary outline at rest | Decide intended behavior, change canonical source and add regression coverage before documenting focus-only behavior |
| Five-tier historical documentation | **Drift** | Some older Number Controls/readme history references five tiers while tokens define eight | Mark historical or update the specialist guide; do not change runtime tier ladder |
| Menu top-layer fallback | **Verified** | Popover + CSS anchors preferred; fixed fallback when anchors unavailable; ancestor-relative fallback without Popover | Keep dropdown-layer.js canonical; do not duplicate positioning logic |
| Focus Mode variants | **Policy / verify** | Shared focus tokens exist; every named user-facing mode must be traced to actual setting state and CSS behavior | Do not claim every mode is implemented from token presence alone |
| Error/warning/success treatments | **Policy / family-specific** | Named treatments may use semantic two-tone palettes | Verify each owning feedback family |
| Loading state | **Policy** | No single global loading appearance is established by the inspected sources | Family must declare it before use |
| Reduced motion | **Accessibility requirement** | Nonessential motion must respect user preference | Verify in each animated family and regression suite |

The global tier, palette, setting and import-graph evidence for this revision was checked against `main` at commit `ba96e09ce59debfa97c60fa425f5ed14a9141d10` on 2026-12-30, including `tokens.css`, `app.js`, `index.html` and the opening import of `studio-controls.css`. The family-specific text-box, slider, dropdown and module typography drift notes retain their earlier 2026-12-28 source-review baseline unless a row states otherwise. This is a source review, not a browser, visual, keyboard or accessibility audit. No claim of visual verification is made.

## Implementation and documentation rules

- `tokens.css` is the executable authority for global token values and tier metrics. The tables here are a readable contract snapshot, not a second token registry.
- This document is the single normative written authority for global defaults and their inheritance.
- Family guides define only family-owned behavior and link here for inherited rules.
- Element guides define reusable element anatomy and link here for inherited rules.
- Primitive guides define complete control semantics and family-supported variants.
- Composition guides define composition metadata, ownership, layout, scaling and case studies without redefining global tier metrics or global visual defaults.
- HTML references demonstrate the documented contract; they do not become a new source of defaults.
- The intelligence skill routes work to these references but does not override this contract.
- Sections 9–13 of this document define the canonical global settings index, taxonomy boundaries, source/import architecture, agent workflow, verification, documentation maintenance and PR reconciliation rules.
- Historical documents must be marked historical or converted to concise pointers when their normative content has been consolidated here.

## Related specialist references

- `tokens.css` — executable global token and tier source.
- `studio-controls.css` — shared control geometry and base styling.
- `text-box-controls.css` — read-only text-box geometry and current outline behavior (see drift F5).
- `slider-geometry.css` — slider rail-track and reset-face relationship.
- `dropdown-layer.js` — canonical menu attachment, top-layer and fallback positioning behavior.
- `module-body-typography.css` — module body copy/title/subtitle typography roles.
- `docs/skills/studio-controls-intelligence/references/element-architecture.md` — Elements reference router.
- `docs/skills/studio-controls-intelligence/references/elements-design-and-authoring-system.md` — element taxonomy, ownership, inheritance and authoring contract.
- `docs/skills/studio-controls-intelligence/references/element-label-system.md` — Field Labels variants and compatibility.
- `docs/skills/studio-controls-intelligence/references/element-chevron-rail-system.md` — canonical chevron and rail contract.
- `docs/skills/studio-controls-intelligence/references/element-icon-system.md` — icon glyph, rail and button boundaries.
- `docs/skills/studio-controls-intelligence/references/element-tooltip-system.md` — tooltip treatments and behavior status.
- `docs/skills/studio-controls-intelligence/references/element-image-display-system.md` — reusable image/thumbnail frame and aspect-ratio variants.
- `docs/skills/studio-controls-intelligence/references/element-testing-and-visual-qa.md` — element validation and regression.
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
- `docs/skills/studio-controls-intelligence/references/agent-operating-manual.md` — agent execution sequence and authority routing.
- `docs/skills/studio-controls-intelligence/references/design-classification-decision-tree.md` — semantic classification before architecture selection.
- `docs/skills/studio-controls-intelligence/references/verification-gates.md` — risk-based acceptance and evidence reporting.
- `docs/skills/studio-controls-intelligence/templates/design-specification.md` — material design-contract template.
- `docs/skills/studio-controls-intelligence/references/unified-source-architecture.md` — source consolidation and dependency direction.
- `docs/skills/studio-controls-intelligence/references/source-registry-template.md` — exact source ownership and design relationship records.
