# Element Tooltip System

**Status:** Tooltip visual treatments and specimens exist; a complete shared tooltip behavior engine is not established by the inspected sources.  
**Sources inspected:** app.js, studio-controls.css, module-controls.css, tests/chevron-tooltip-specimens.test.mjs.

## 1. Purpose

Tooltips are supplemental information Elements associated with a control or value. They may clarify an icon-only action, expose a compact value, or label a panel rail.

A tooltip must never be the only source of an interactive control's accessible name. The owning button/control remains responsible for its semantic name and action.

## 2. Current implemented treatments

### 2.1 Bar value tooltip

- Class: .sc-bar-tooltip.
- Owner: studio-controls.css.
- Specimen: StudioTooltips registration in app.js.
- Purpose: compact value callout with a pointer, shown by the standalone bar-toggle tooltip specimen.
- The specimen displays a sample value; the actual bar-toggle control owns its live value and any runtime association.

### 2.2 Panel tooltip

- Class: .sc-panel-tooltip.
- Owner: module-controls.css.
- Specimen: StudioTooltips registration in app.js.
- Purpose: compact icon-rail label on hover or focus, demonstrated with the panel-module tooltip treatment.

### 2.3 Square icon-button tooltip

- Markup: optional .sc-square-tooltip child created by StudioSquareIconButton when a tooltip string is supplied.
- Owner: square icon-button markup and its canonical styling.
- Purpose: supplemental label for an icon-button action.
- The button's own accessible name remains the semantic label. The tooltip does not replace aria-label.

These treatments are distinct visual/consumer contracts. Do not merge them into one universal tooltip implementation without a demonstrated shared behavior model and migration plan.

## 3. Behavior that must not be invented

The inspected specimen tests establish the existence of the bar and panel treatments, but they do not establish a single shared contract for:
- Show/hide delay.
- Dismiss delay.
- Pointer hover boundaries.
- Touch activation or dismissal.
- Escape behavior.
- Tooltip collision/viewport positioning.
- Global overlay stacking.
- Whether every tooltip is a live description association.
- Whether all tooltip types are independently mounted or CSS-only.

Do not document or implement these as verified global behavior until the owning source and tests establish them. When extending tooltip behavior, first decide whether the requirement belongs to the tooltip treatment, the control that owns the trigger, or the global overlay layer.

## 4. Semantic and accessibility requirements

- The control must have an accessible name independent of the tooltip.
- A tooltip is supplemental and should not contain the only actionable instruction.
- Decorative pointer/arrow artwork is hidden from assistive technology.
- A tooltip must not become an unexpected keyboard tab stop.
- Hover-only information needs a keyboard-equivalent focus presentation.
- Ensure the tooltip does not obscure the control's focus indicator or intercept pointer interaction.
- Preserve readable contrast and viewport containment.
- Any new delay, dismissal or motion behavior must be tested with keyboard, pointer, touch and reduced-motion settings.

If a tooltip contains essential information rather than supplemental clarification, use a persistent description/help region or a popover/dialog pattern with an explicit interaction contract instead of relying on a transient tooltip.

## 5. Ownership

| Concern | Owner |
|---|---|
| Bar value callout appearance | .sc-bar-tooltip styles in studio-controls.css |
| Panel rail tooltip appearance | .sc-panel-tooltip styles in module-controls.css |
| Square icon-button tooltip markup | StudioSquareIconButton in app.js |
| Accessible control name | Owning button/control |
| Trigger state and event behavior | Owning control or a future canonical tooltip behavior owner |
| Overlay stacking/positioning, if applicable | Existing global overlay/layer owner |
| Composition placement | Composition |

## 6. Future shared tooltip contract

A shared behavior owner should be introduced only if multiple tooltip consumers need the same verified behavior. Before creating it, specify:
- Stable tooltip ID and trigger association.
- Trigger modes: pointer, keyboard focus, touch.
- Show/hide timing and cancellation.
- Escape and pointer-leave behavior.
- Viewport collision and placement.
- Stacking/layer ownership.
- Whether the content is a tooltip, description, popover or status.
- ARIA relationship and accessible name/description ownership.
- Reduced-motion behavior.
- Consumer opt-in and migration compatibility.

Do not create an abstraction that only centralizes a class name while leaving all behavior duplicated.

## 7. Verification

Run tests/chevron-tooltip-specimens.test.mjs and relevant square-icon-button tests. Inspect the tooltip in the context of its actual trigger, not only as a detached static specimen.

Browser checks should include pointer hover, keyboard focus, touch, clipping, stacking, viewport edges, zoom and reduced motion. Mark each behavior verified only after it has been exercised.
