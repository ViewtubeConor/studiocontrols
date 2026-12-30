# Element Label System — Field Labels

**Status:** Implemented settings-driven Field Labels specimen; source behavior inspected 2026-12-28.  
**Canonical sources:** field-labels.js, field-labels.css, side-labels.js, side-labels.css, open-label.js, open-label.css.

## 1. Purpose and boundary

Field Labels are reusable label treatments that can be applied to supported text-field and container anatomies. The label is an Element; the Text Input, Button, Text Area, Text Box or Container remains the semantic control/surface.

The Field Labels specimen is one configurable Elements entry with two independent families and one live preview per family. Do not rebuild the same label designs as separate stacked specimens.

## 2. Authority

- Global colors, typography, tier metrics, stroke, radius and focus defaults come from the Studio Controls Global Source of Truth and tokens.css.
- This document owns Field Label option compatibility and behavior.
- Native field factories own the underlying input, textarea, textbox and container.
- Side-label styling and treatment registry are owned by side-labels.js / side-labels.css.
- The Field Labels settings and preview are owned by field-labels.js / field-labels.css.

## 3. Supported component families

### 3.1 Single-row field labels

Supported controls:
- Text Input.
- Button.

A single **Labeled Double Side Toggle** row controls two independent settings:
- Left side: **Text Input** or **Button**.
- Right side: **None**, **Left**, **Right**, or **Double** split.

A second Labeled Double Side Toggle row controls:
- Left side: **Floating Label**, **Fixed Floating Label**, or **Fixed Label**.
- Right side: **Top Left**, **Top Center**, **Top Right**, **Bottom Left**, **Bottom Center**, or **Bottom Right**.

**Side Label is deliberately unsupported for single-row controls.** It does not fit their anatomy and must not be offered as a valid option. Do not add it to the menu or simulate support with a local wrapper.

### 3.2 Multiline and container labels

Supported surfaces:
- Text Area.
- Text Box.
- Container.

A component selector chooses the surface. A Labeled Double Side Toggle then selects the label design on the left and label position on the right.

Supported label designs:
1. Floating Label.
2. Fixed Floating Label.
3. Fixed Label.
4. Side Label.

Side-label style selection appears only when Side Label is selected:
- **Colored Side Label — L7 SPINE**
- **Black Side Label — L24 EDGE TAPE**

Side labels are supported for Text Area, Text Box and Container. They are not supported for Text Input or Button.

## 4. Label treatments

### 4.1 Floating Label

- Rests inside the field surface.
- Moves to the selected top or bottom position when the field is focused or contains content.
- Uses one tag element for the resting and raised state; do not create duplicate tags for animation.
- Supports all six positions.
- Uses the shared focus timing tokens and reduced-motion behavior in the canonical stylesheet.

### 4.2 Fixed Floating Label

- A raised, filled chip that overlaps the field boundary.
- Position is selected from the six top/bottom and start/center/end positions.
- Remains static rather than using the floating transition behavior.

### 4.3 Fixed Label

- A bordered chip that straddles the selected top or bottom edge.
- Supports all six positions.
- Is static; do not add floating animation.

### 4.4 Side Label

Side labels are vertically oriented treatment wrappers around multiline/container surfaces.

- **L7 SPINE:** secondary-color label treatment with black type.
- **L24 EDGE TAPE:** black label treatment with white type.
- The side-label wrapper owns its outer single perimeter and label placement.
- The wrapped field retains its native multiline sizing and behavior.
- Do not add a second independent outer border around the same surface.
- The sample words NOTES and SCRIPT are specimen content, not element names.

### 4.5 Open Label wrap treatments

The open label design is also published as a standalone Element, **Open Label** (`StudioOpenLabel`), documented in docs/open-label.md. It is the same chip and the same floating behaviour, with three wrap treatments owned by field-labels.css through `data-label-wrap`:

| Value | Treatment |
|---|---|
| none | Borderless, primary-filled chip. The canonical open label. |
| border | The black component stroke wraps the label box, sharing the field's top border as one stroke. |
| border-focus | As border, and the focus ring also wraps the label box on focus. |

The wrap treatment changes only the relationship between the component's stroke and the label box. It never changes type, fill, placement or the floating transition, and it does not create a second label design inside the Field Labels composition.

## 5. Placement vocabulary

The six supported placements are:

| Value | Display label |
|---|---|
| top-start | Top Left |
| top-center | Top Center |
| top-end | Top Right |
| bottom-start | Bottom Left |
| bottom-center | Bottom Center |
| bottom-end | Bottom Right |

All fixed and floating label treatments support all six placements. Side Label uses its dedicated vertical side placement and does not use this top/bottom placement selector.

## 6. Accessibility and semantic ownership

- Editable Text Input and Text Area labels must be real label elements associated with the input through htmlFor / for.
- A floating label must not be merely placeholder text; the implementation associates the visible label with the editable control.
- The Field Labels preview gives Text Area a programmatic label association.
- For Button, Text Box and Container preview labels that are purely visual, the label text is aria-hidden="true"; the button or surface keeps its own semantic name/role.
- Do not wrap a split input's existing label shell in another nested label. The preview uses a wrapper container to avoid invalid nested label markup.
- When a settings toggle changes, preserve focus on the same side/control where the current interaction code supports it.
- The element must not intercept the underlying field's keyboard or pointer behavior.

## 7. State and layout ownership

The label treatment owns its placement and treatment style. The native field owns:
- Value and editing behavior.
- Input type and constraints.
- Textarea resizing and multiline behavior.
- Read-only text-box semantics.
- Container structure and child content.
- Native focus and keyboard interaction.

The label wrapper may reserve space or overlap a boundary as required by the chosen design. It must not change the field's tier, value state or native behavior.

The two settings families have independent state. Do not couple single-row selection to multiline selection.

## 8. Source and dependency map

| File/API | Responsibility |
|---|---|
| field-labels.js | Settings, compatibility filtering, live preview, accessible associations |
| field-labels.css | Label geometry, placements, floating transitions, settings layout |
| side-labels.js | Side-label factory usage and StudioSideLabels.treatments registry |
| side-labels.css | Side-label wrapper and treatment styling |
| StudioWordToggles.labeledDoubleSideToggle | Canonical settings row controls |
| inputField, StudioSplitButton, StudioTextArea, StudioTextBox, StudioContainer | Canonical native consumer factories |

The sources are loaded after their required shared factories. side-labels.js loads after field-labels.js and before library-groups.js. Preserve this order.

## 9. Exceptions and compatibility

- Side labels are an explicit multiline/container-only variant.
- Single-row split options remain **None / Left / Right / Double**.
- The side-label treatment is not a standalone Elements catalog entry.
- Open Label is a standalone Elements catalog entry and a deliberate exception to the rule that label designs are not rebuilt as separate specimens, because the open label is a complete design with its own stroke and focus-ring relationship to the component. The Field Labels composition stays the owner of label configuration; see docs/open-label.md.
- L7 SPINE and L24 EDGE TAPE are named treatment identities; do not rename them based on specimen copy.
- The label style menu must show only options valid for the selected family.
- Text Box and Container label semantics must remain consistent with their actual read-only/container implementation; do not make them editable merely to obtain a native label.

## 10. Verification

Run:
- tests/field-labels.test.mjs
- tests/side-labels-and-vault-star.test.mjs

The source tests cover:
- Independent family settings and one live preview.
- Component and split option filtering.
- All six fixed/floating placements.
- Side-label availability for Text Area, Text Box and Container only.
- Native factories and real label associations.
- Reuse of canonical labeled double-side toggle controls.
- Side-label treatment registry and source/load order.

Browser verification should inspect all variants at representative tiers and narrow viewports, verify the floating state on focus and populated content, and confirm no clipping or focus loss. Do not claim this browser verification unless performed.
