# Studio Controls — Global Source of Truth

**Repository:** ViewtubeConor/studiocontrols
**Status:** Authoritative design-rule document (consolidates the Foundation, Global Defaults & Exception Index, size-tier docs and family contracts)
**Last reviewed:** 2026-12-28
**Executable token owner:** `tokens.css` (this document never replaces it)

This document defines defaults once and states how families and individual components inherit or override them. Element, primitive, family, composition and HTML-reference documents explain their own systems and link here; they must not redefine these rules.

> Verification note: values below were read from `tokens.css`, `text-box-controls.css`, `slider-geometry.css`, `dropdown-layer.js` and the existing docs on `main` at commit 50550ba. Where a rule is a design decision not yet proven in source it is marked **(policy)**. Where source and docs disagree it is marked **(drift)**.

---

## 1. Source-of-truth hierarchy

### 1.1 Authority order (highest to lowest)

1. Global system defaults.
2. Global size-tier defaults.
3. Global design and geometry rules.
4. Global interaction and state defaults.
5. Component-family defaults.
6. Component-family exceptions.
7. Individual component exceptions.
8. Explicit composition-owned settings and exceptions.

The user's explicit current instruction for an exact concern outranks this hierarchy for that task. Current target-branch source and tests establish what is implemented; this document establishes what is intended and how to resolve conflicts.

### 1.2 Rules

1. A lower-level rule inherits everything not explicitly overridden above it.
2. An exception must name exactly which property it overrides.
3. An exception must never silently change unrelated properties.
4. Existing canonical implementations are reused, not duplicated.
5. Conflicts are resolved by this hierarchy, not by whichever CSS rule wins the cascade.
6. Every override has a documented reason and scope.
7. Do not generalize a family exception into a global default, or an individual exception into a family default.
8. Do not create a parallel token source, second rail factory, duplicate component, competing global settings bar or another task ledger.

### 1.3 Ownership map

| Concern | Owner |
|---|---|
| Tier values, pair, focus, spacing tokens | `tokens.css` |
| Shared control geometry/states | `studio-controls.css` |
| Load order and cascade order | `index.html` |
| Rails and chevrons | `studio-rail-elements.js/.css`, `chevron-buttons.js` |
| Markup and interaction | the family's canonical JS factory |
| Family visual behavior | the family stylesheet |
| Composition layout and child coordination | composition JS/CSS |
| Menu top layer | `dropdown-layer.js` |

A CSS filename does not prove the markup/interaction owner; trace consumers before editing. If this document and source disagree, record the drift and reconcile the smallest correct surface.

---

## 2. Global size-tier defaults

Eight canonical tiers, smallest to largest: Micro, Mini, Compact, Medium, Standard, Supreme, Macro, Titanic. No custom intermediate tiers may be introduced. Standard (44px) is the 1:1 reference (`--sc-scale-ratio: 1`).

### 2.1 Canonical tier dimensions (from `tokens.css`)

| Tier | Height | Border | Radius | Text/icon size | Text stroke | Icon stroke | Focus width | Chevron | Scale ratio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Titanic | 92px | 6px | 12px | 80px | 1.4px | 2.1 | 3.9px | 58px | 2.090909 |
| Macro | 76px | 5px | 8px | 66px | 1.2px | 2 | 3.25px | 48px | 1.727273 |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.9 | 1.95px | 38px | 1.363636 |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.9 | 1.95px | 28px | 1 |
| Medium | 36px | 3px | 6px | 30px | 0.8px | 1.9 | 1.95px | 22px | 0.818182 |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 2 | 1.3px | 18px | 0.636364 |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 1.6 | 0.975px | 14px | 0.454545 |
| Micro | 12px | 1px | 2px | 10px | 0.4px | 1.5 | 0.65px | 8px | 0.272727 |

The reference sizes Titanic 92 / Macro 76 / Supreme 60 / Standard 44 / Medium 36 / Compact 28 / Mini 20 / Micro 12 equal the token heights. Do not derive icon stroke or chevron metrics from this table when a token exists.

### 2.2 Derived per-tier values

| Property | Rule |
|---|---|
| Control height | `--sc-height` (tier height) |
| Control width | Full available row unless a family contract says otherwise |
| Border/stroke | `--sc-stroke` = tier stroke × `--sc-stroke-scale` (global Stroke setting) |
| Rail face (square) | `--sc-rail-size` = height − 2 × stroke |
| Rail track | `--sc-split-rail-track` = rail face + one stroke |
| Rail glyph | height × 0.82 (stacked: height × 0.41) |
| Icon size | `--sc-icon-size` = tier text/icon size |
| External spacing unit | 4px × `--sc-composition-scale` |
| Internal split gap | 0 |
| Dropdown menu gap / padding / row gap | height × 0.181818 / 0.090909 / 0.068182 × composition scale |
| Split input clearance | height × 0.090909 × composition scale |
| Textarea / text-box min-height | height × 2.090909 |
| Textarea font size | clamp(7px, text size × 0.473684, 24.6px); text stroke = tier stroke × 0.5 |
| Text-box padding | block height × 0.227273; inline height × 0.272727 |

### 2.3 Scaling behavior

- **Scale by tier:** height, stroke, radius, text/icon size, text stroke, icon stroke, focus width, chevron size, rail sizes, menu spacing, field padding and min-height.
- **Fixed:** font family, weight 1000, uppercase, tracking 0, single-line line-height 1, multiline line-height 0.85, semantic color roles, interaction meaning, focus fade durations.
- Global size changes never change color roles, component meaning or interaction behavior.
- Tier-specific alignment: centered for buttons/badges/rails; left for editable values and multiline content at every tier.

### 2.4 Family-to-tier mapping

A family supports only the tiers its source handles; the global ladder does not imply support. A limitation is an explicit support rule, not a license for a custom tier. Verify support in the owning JS/CSS and specimen. **(drift)** `docs/number-controls-family.md` and README history reference five-tier snapshots; they are stale relative to the eight-tier token contract.

### 2.5 Global size controls and compositions

- Global Size sets the root tier; Stroke scales borders; Text Format selects one-line, two-line or title/subtitle.
- A composition declares a reference tier and a policy: **Follow base**, **Preserve ratios**, **Fixed source exception**, or **Hybrid**.
- Each child's origin tier is immutable. Resolve from the origin on every change, never from the last resolved tier, so repeated changes accumulate no drift.
- Resolve only to one of the eight canonical tiers. Never infer the composition tier from the largest or most frequent child unless the composition explicitly says so.
- Composition-owned spacing/type/progress dimensions scale through declared composition tokens (`--sc-composition-scale`); `[data-fixed-size]` scopes reset it to 1.

---

## 3. Global geometry defaults

### 3.1 Control height and width
Height comes from the active tier. Width defaults to the full available row or module width. Content/intrinsic width is an explicit family contract, never a default.

### 3.2 Full-row automatic width
Controls and module surfaces fill their parent. A face or rail may hold a fixed ratio while its row stays full width. Do not fix a layout problem by shrinking typography or changing semantic alignment.

### 3.3 Left-aligned text-field exception
Single-line field values and multiline content are left-aligned. This is the only alignment exception to the centered default (see §7).

### 3.4 Border thickness and outline geometry
Shells use the tier stroke in the black border token (`--sc-border`, #000). The outer border belongs to the shared shell or to the native interactive host, never both. Focus outline: `--sc-focus` width, secondary color, offset 0, no layout shift.

### 3.5 Corner and edge geometry
Tier radius; inner rail corners use radius − stroke where a rail meets the outer corner. Circular and special shapes follow their family contract.

### 3.6 Internal padding and spacing
Split shells have zero internal gap. The 4px spacing unit is for external composition spacing. Field padding derives from height (§2.2).

### 3.7 Horizontal and vertical alignment
Button, badge, icon and rail labels are centered. Editable values are left-aligned. Single-line line-height is 1; multiline fields use 0.85.

### 3.8 Square controls and icon containers
Square icon buttons and square indicator faces keep a 1:1 face (`--sc-square-icon-size` = height). Circle icon buttons and radios keep circular footprints. Checkbox faces keep their own ratio contract.

### 3.9 Split-control geometry (authoritative)

| Aspect | Rule |
|---|---|
| Outer dimensions | Full-width shell, tier height, one outer perimeter at tier stroke |
| Inner rail face | Square: height − 2 × stroke (`--sc-rail-size`) |
| Rail track | Face + one divider stroke (`--sc-split-rail-track`); grid track includes the divider |
| Stroke | Tier stroke; dividers use the black border token |
| Center region | Flexes to remaining width |
| Divider count | One per split side; double split has two |
| Alignment | Rails sit flush left/right; rail faces and dividers flush, no seams or doubled borders |
| Rail face color | Secondary by default; center face primary |
| Shared trigger/button geometry | Split buttons, dropdown triggers, split badges, slider rails, number counters, module headers and Publisher Bar triggers consume the same shell and `StudioRailElements` rails |
| Tier scaling | All values derive from `--sc-height` and `--sc-stroke`; nothing is hard-coded per tier |

The split enum (none/left/right/double) is not universal; a family must explicitly expose the arrangements it supports. Rails must use `--sc-split-rail-track`, never the visible-face token, for track width.

### 3.10 Rail dimensions and divider construction
Canonical rail elements: square icon cells, paired start/end rails, up/down chevrons, left/right directional rails, disclosure chevrons, reset/action rails, stacked glyphs. Horizontal chevron ratio 0.82 with stroke 2.5; stacked ratio 0.41 with derived stroke; disclosure chevron ratio 0.58. Rail icon color black; disabled rail foreground is 50% white / 50% secondary.

### 3.11 Track and thumb geometry
Switch tracks/handles and slider tracks/thumbs use their family's registered proportions (see §7). Slider rail sections (readout, reset, chevrons) use the global rail track; the reset action occupies the square face inside its divider-inclusive track.

### 3.12 Module and section geometry
Full-width shell, tier border and radius, primary header, white body. Header layouts and tone are module-owned; collapsing modules use native details/summary.

### 3.13 Nested component geometry
Nested scopes (`.sc-tier-scope`, `.sc-scope`) receive the complete tier token set. Children keep their own border, typography and internal geometry.

### 3.14 Responsive and overflow behavior
Controls fill their container. Menus never exceed the viewport (max-width `100vw − 16px`; fallback max-height `100vh − 16px` with scroll). Parts stack only when the container is narrower than the component's minimum at that tier. Text uses `overflow-wrap:anywhere` in multiline surfaces.

---

## 4. Global appearance defaults

| Area | Global rules |
|---|---|
| Colors | Primary = Pair A (`--pair-a` → `--sc-primary`, fallback #36e0f6); Secondary = Pair B (`--pair-b` → `--sc-secondary`, fallback #ff7f6b). 12-color primary/secondary pair system supplied by the global pair controls; token fallbacks must never override the active pair. Accent module tone is named yellow (#ffda47), not a third pair role. |
| Typography | Inter, then ui-sans-serif/system-ui/-apple-system/Segoe UI/sans-serif; weight 1000; uppercase; tracking 0 |
| Text | Centered by default; editable values left; truncation/wrapping per family; text stroke from tier token; title/subtitle via shared formatter (`data-text-base`/`data-text-subtitle`), two-line font scale 0.46, subtitle weight 800 |
| Borders | Tier stroke, black, owned by the shell or native host |
| Backgrounds | Page and module body white; control face primary; rails secondary; field rest = 50% white/50% primary; field focus = 70% white/30% primary |
| Icons | Tier icon size and icon stroke; centered in square faces |
| Dividers | Tier stroke, black, flush between rail and center |
| Focus | Secondary outline, tier focus width (0.65 × tier border), offset 0, fade 500ms, hold 1500ms |
| Contrast | Rest field text primary; focus text black; rail glyphs black; keep legible against pair fills; disabled uses mixed-white foregrounds |

Black is an intentional Studio Controls color (borders, dividers, glyphs, named skins). There is no blanket no-black rule here. Spectrum tag color identity is a separate deterministic exception.

### 4.1 Global pair controls

| Setting | Relationship |
|---|---|
| Pair A / Primary | Control faces, field insets and rest text, module headers, tag/badge faces |
| Pair B / Secondary | Rails, focus outlines, side-label spine |
| Module Header Tone | Header uses primary by default; accent tone is an explicit option |
| Buttons / Text Fields / Elements / Tags & Badges | Consume the pair; never hard-code replacements |
| Focus Mode | Must be represented in real token/CSS behavior and tested before it is documented as implemented |
| Stroke | Scales `--sc-stroke` for all tiers via `--sc-stroke-scale` |

Family controls (Buttons, Text Fields, Elements, Modules, Number Controls, Switches & Toggles, Dropdowns, Tags & Badges, Compositions) are scoped overrides and must not mutate global tokens for unrelated components.

---

## 5. Global interaction and state defaults

States change appearance only; they must preserve underlying geometry.

| State | Default behavior |
|---|---|
| Default | Primary face, black perimeter, secondary rails |
| Hover | Visual feedback within the family's registered treatment; no layout shift, no added shadow or movement unless a named effect says so |
| Focus | Secondary outline at tier focus width, offset 0, 500ms fade; field text turns black, fill moves to focus mix |
| Active/pressed | Family-defined press feedback (Word Toggle/Number controls use press pop and hold pulse); geometry preserved |
| Selected | Family-defined selected treatment (e.g. segmented controls, menu rows) |
| Disabled | Not focusable or activatable; rail foreground 50% white/50% secondary; no pointer interaction |
| Read-only | Text selectable and focusable, not editable (Text Box is a read-only multiline `div`) |
| Expanded / Collapsed | Disclosure chevron and native details/summary or `aria-expanded`; menus use the shared top layer |
| Checked / Unchecked | `aria-checked`; switch role for switches (Badge Switch also exposes `aria-pressed`) |
| Indeterminate | Supported only where a family implements it **(policy)** |
| Error / Warning / Success | Overlays and feedback keep their named monochromatic red/green/yellow two-tone treatment; do not flatten into pair fills |
| Loading | No global loading treatment is defined in source reviewed; a family must register one before use **(policy)** |

### 5.1 Focus indicators
Permanent container outlines are distinct from focus-only outlines. A field may keep its permanent boundary (black border plus persistent primary inset stroke) while its focus outline appears only on focus. Focus never changes layout dimensions.

### 5.2 Keyboard, pointer and selection
Native HTML semantics first. Segmented controls support keyboard navigation. Number controls: arrows adjust by one step, Home/End jump to min/max, press-and-hold repeats after 350ms every 100ms (Publisher Bar accelerates to 25ms), release/cancel/leave/lost capture stops repeat. Exclusive and multi-select modes are distinct.

### 5.3 Disabled restrictions
Disabled controls ignore pointer and keyboard activation; number actions disable at their bounds.

### 5.4 Menus, overlays and stacking
All menus use `StudioDropdownLayer` (`dropdown-layer.js`): native `popover="manual"` top layer, CSS anchor positioning (`anchor(bottom)`, `anchor(left)`, `anchor-size(width)`) with a frame-coalesced fixed fallback; menu width equals trigger width unless `data-sc-layer-width="content"`; 4px offset below the trigger, flips above when it does not fit, 8px viewport margin. Without Popover support, the menu keeps ancestor-relative positioning with z-index 2147483000. Opening a menu puts it in the top layer, so the most recently opened menu stacks above earlier ones; close hides and removes it.

### 5.5 Motion
Focus fade 500ms. Reduced-motion preferences disable or reduce nonessential transitions and animations.

---

## 6. Component-family global defaults

Every family inherits §§2–5 unless §7 or §8 states otherwise. A family exposes only variants its anatomy supports.

### 6.1 Buttons
- **Inherits:** tier, pair, typography, focus, shell geometry.
- **Design:** full-width, primary face, black stroke, centered uppercase label.
- **Geometry:** shared split shell; native button owns the outer perimeter and the inner shell draws no second border.
- **Tiers/states:** eight tiers where implemented; standard states.
- **Settings:** Global size, text format, pair, stroke; button-family scope.
- **Restrictions:** side labels unsupported; split arrangements only as implemented. Square icon buttons are 1:1; effects are family-defined.

### 6.2 Text Fields
- **Design:** rest fill 50% white/50% primary, black border, persistent primary inset, left-aligned value.
- **Anatomy:** inputs, textareas, text boxes and containers are separate surfaces; labels (floating, fixed, side) are label Elements composed with supported fields.
- **Restrictions:** side labels only on multiline/text-box/container; the label settings surface exposes only valid combinations.

### 6.3 Elements
Reusable features (rails, chevrons, reset, field/side labels, tooltips, status indicators, slider track/value cells, number readouts, badge surfaces, progress). One canonical source each; consumers invoke, never copy.

### 6.4 Modules
Full-width shell, tier border/radius, primary header, white body, accent tone optional. Native details/summary for collapse. Body typography (copy, title/subtitle, helper) has its own roles in `module-body-typography.css`. Spacing uses the 4px unit.

### 6.5 Number Controls
Counters, sliders, numeric inputs, reset and up/down rails. Use `--sc-split-rail-track`. Values clamp to min/max, step configurable, precision 0–8, emit `numberchange`. Slider + number input is one coordinated control. The checklist completion bar is not the generic progress bar.

### 6.6 Switches & Toggles
Round, rectangular, radio, checkbox, X-checkbox, RectSwitch (five layouts) and word/bar toggles keep distinct anatomies and registered proportions. Selected state through `aria-checked`/native semantics.

### 6.7 Dropdowns
Full-width trigger at tier height, shared rails/chevrons, menu in the top layer at trigger width, menu gap/padding/row gap from height tokens. Menu rows, selection and keyboard behavior are family-owned. Variants: simple, split-left and others only where implemented.

### 6.8 Tags & Badges
Shared type and color conventions. Square icon badges reuse the square icon button shell; split badges reuse the split shell and rails; Badge Switch reuses the badge face plus a binary switch (only the switch is interactive; text via the shared formatter). Badges define no size, border, radius, rail, pair, typography or focus of their own. Closeable tags/badges use a distinct circular 1:1 close control.

### 6.9 Compositions
Declare a reference tier, layout owner and child scaling policy (§2.5). Consume canonical children; do not clone them. Own grid, spacing, alignment and scaling policy without taking ownership of a child's border, typography or internal geometry.

---

## 7. Component-family exceptions

Every row states Family, Variant, Property, Default, Exception, Scope and Reason.

| # | Family / Variant | Property | Default | Exception | Scope | Reason |
|---|---|---|---|---|---|---|
| F1 | Text fields / all editable | Text alignment | Centered | Left-aligned | Inputs, textareas, text boxes, containers | Editable text reads and edits left to right |
| F2 | Text fields / textarea | Typography | Single-line size, line-height 1 | Tier-aware textarea size, stroke × 0.5, line-height 0.85 | Textareas | Multiline density |
| F3 | Text fields / textarea, text box, container | Container outline | Focus-only outline | Permanent black border plus primary inset retained at rest | Multiline surfaces | Container must read as a boundary at rest |
| F4 | Text fields / textarea | Focus outline | n/a | Secondary focus outline appears only when focused; no layout change | Textareas | Separates permanent boundary from focus state |
| F5 | Text box | Outline at rest | Focus-only outline | **(drift)** `text-box-controls.css` declares the secondary outline on the base `.sc-text-box` rule as well as `:focus`; reconcile with F4 before treating the text box as focus-only | `.sc-text-box` | Read-only `div`; recorded, not silently changed |
| F6 | Field labels / side labels | Placement | Floating/fixed | Side labels on textareas, text boxes and containers only; excluded from single-row inputs and buttons | Field and button families | Needs a vertical label rail |
| F7 | Side labels | Treatment | Pair | L7 SPINE uses secondary; L24 EDGE TAPE uses black with white text | Side-label wrapper | Two named treatments |
| F8 | Tags & Badges / split badges | Geometry | Own construction | Share split-button shell and rails | Split badges | One split construction |
| F9 | Tags / spectrum tags | Color and geometry | Pair colors, global tier | Deterministic alphabetical color identity, own fixed geometry | Spectrum tags | Stable identity |
| F10 | Dropdowns / Publisher Bar | Classification | One primary placement | Primary Dropdowns, secondary Compositions, same specimen | Publisher Bar | Anchored menu combining date/time controls |
| F11 | Number controls / sliders | Track and thumb | Shared rail geometry | Family-specific track/thumb; rail sections use the shared rail track | Sliders, slider + number | Continuous value control |
| F12 | Overlays & feedback | Color | Pair fills | Named monochromatic red/green/yellow two-tone | Alerts, toasts | Status meaning |
| F13 | Switches / RectSwitch, word toggles | Split variants | Shared split enum | Own layout variants | Those families | Own anatomy |
| F14 | Closeable tags/badges | Close control | Square rail | Circular 1:1 close | Closeable family | Distinct action |
| F15 | Upload frame, video catalog | Inner layout | Shared perimeter and tier | Family-owned drop-target/catalog layout | Those families | Family behavior |

---

## 8. Individual component exceptions

Narrowest possible scope. None may become a family default or global rule.

| # | Component | Property | Default | Exception | Reason |
|---|---|---|---|---|---|
| I1 | Interactive Checklist | Reference tier | Selected global tier | Permanent Standard (44px) | Composition blueprint |
| I2 | Interactive Checklist spectrum tag | Tier | Follows composition | Fixed 20px/Mini while the composition scales | Fixed source exception |
| I3 | Interactive Checklist X-checkbox | Origin tier | Follows composition | Supreme origin, preserved ratio, resolves independently (Macro at Supreme composition) | Preserve ratios policy |
| I4 | Interactive Checklist subtitle | Origin tier | Follows composition | Compact origin, preserved ratio (Medium at Supreme composition); Compact/Supreme restored exactly at Standard | Preserve ratios policy |
| I5 | Interactive Checklist completion bar, row layout | Dimensions | Child-owned | Composition-owned metrics | Layout ownership |
| I6 | Publisher Bar | Time part width | Flexible | Sizes to content, reserving the width of `12:58`; date takes the remainder; date face shows month/day only | Steppers must not shift rails |
| I7 | Publisher Bar | Rail rounding | Per shell | Only outer calendar rail and AM/PM rail take radius − stroke | Flush split construction |
| I8 | Specific icon buttons / badges | Size or label placement | Tier size / default | Fixed square size or fixed label placement, recorded per component | Source contract independent of the ladder |

New entries must name the component, exact property, default, replacement, scope and reason, and must not alter unrelated properties.

---

## Inheritance model

1. Global source of truth — authoritative rules and defaults.
2. Global size, geometry, appearance and interaction — shared system-wide settings.
3. Component-family defaults — buttons, fields, modules, dropdowns, etc.
4. Component-family exceptions — scoped overrides for a family or variant.
5. Individual component exceptions — narrow, documented overrides.

Composition-owned layout and child-owned control styling stay separate: a composition controls its grid, spacing, alignment and scaling policy without taking ownership of a child's border, typography or internal geometry.

## Related documents (must link here, not redefine)

- docs/studio-controls-design-system-foundation.md
- docs/studio-controls-global-defaults-and-exception-index.md
- docs/studio-controls-authoring-guide.md
- docs/skills/studio-controls-intelligence/SKILL.md
- docs/interactive-checklist-composition.md
- docs/studio-badge-system.md
- docs/studio-spectrum-tag-system.md
