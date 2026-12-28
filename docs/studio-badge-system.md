# Studio Badge System

## Inventory
The library has a dedicated Badges main group with three specimen families:
- Square Icon Badges: non-interactive square icon elements.
- Studio Split Badges: one informational badge with none, left, right and double rail layouts.
- Badge Switch: one composition with split-left, split-right and no-rail layouts.

Tags remain a separate inventory group.

## Shared design contract
Badge geometry reads the global Studio tier, border, radius, typography, primary/secondary pair and icon tokens. Split rails use the same square rail factory and rail-track tokens as other split controls. Badges are informational spans, never buttons.

## Badge Switch composition
The composition uses an informational badge face/optional split rail and the existing binary switch visual contract: sc-binary-control, sc-binary-switch, is-round and is-color-swap. Only the switch is interactive. It exposes a native switch role, aria-checked, aria-pressed, keyboard activation through native button semantics, and disabled state.

StudioBadges.createBadgeSwitch({ label, variant, checked, defaultChecked, onCheckedChange, disabled }) provides a consumer API. Supplying checked selects controlled mode: the callback reports the proposed next value and the owner must call setChecked to reflect it. Omitting checked selects uncontrolled mode.

Supported variants: split-left, split-right, single, split-left-two-line and two-line. The catalog demonstrates the three requested layouts and both text formats.
