# Studio Badge System

## Inventory
The Badges main group is separate from Tags and contains:
- Square Icon Badges: informational spans using the canonical square icon button shell and active global tier geometry.
- Studio Split Badges: informational spans using the canonical split-control shell and shared rail anatomy for none, left, right and double layouts.
- Badge Switch: an informational badge face with an independent compact round color-swap binary switch.

## Shared design contract
Badges do not define their own size, border, radius, rail dimensions, color pair, typography, focus treatment or text-format rules. Square Icon Badges consume the same `sc-control sc-button sc-square-icon-button` geometry as square icon buttons. Studio Split Badges consume the same `sc-control sc-split-shell sc-button sc-split-control` anatomy and StudioRailElements rails as split buttons.

## Badge Switch text
Badge Switch labels use the global `data-text-base` / `data-text-subtitle` contract and the shared text-format setting. The existing formatter controls one-line, two-line and title/subtitle output. Badge-specific code supplies the label and optional subtitle only; it does not build its own title/subtitle typography or line layout.

The composition uses the existing `sc-binary-control sc-binary-switch is-round is-color-swap` visual contract. Only the nested switch is interactive. It exposes native button keyboard activation, switch role, `aria-checked`, `aria-pressed` and disabled state.

`StudioBadges.createBadgeSwitch({ label, secondaryLabel, variant, checked, defaultChecked, onCheckedChange, disabled })` provides a consumer API. Supplying `checked` selects controlled mode: the callback reports the proposed next value and the owner must call `setChecked` to reflect it. Omitting `checked` selects uncontrolled mode.

Supported variants: `split-left`, `split-right`, `single`, `split-left-two-line` and `two-line`.
