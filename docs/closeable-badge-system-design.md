# Closeable Badge System — Design Contract

**Status:** Original closeable badge implemented; editable and ranked extensions implemented on a feature branch. See `docs/editable-ranked-closeable-badges.md` for the additive extension contract.  
**Scope:** Studio Controls component system  
**Decision source:** GrillMe design interview, 2026-12-21

## 1. Placement in the system

Closeable badges belong to the existing **Badges** family and receive a dedicated **Closeable Badges** showcase section. They are not a disconnected top-level component family.

The repository currently documents the Direct Primitives phase and separately catalogued control families. Its existing Legend Multi Dropdown includes a non-interactive `+N` count badge; that count indicator is not a closeable badge and must not be conflated with this feature.

## 2. Visual foundation

Use the established Studio Controls closable-badge visual direction as the baseline: badges have no border by default. The repository audit did not find an existing closeable-badge component to reuse, so this is a styling rule to carry into the new component rather than a claim that the primitive already exists. Border visibility remains an optional setting for non-default treatments. Preserve the system's global geometry and five size tiers:

- Supreme
- Standard
- Compact
- Mini
- Micro

Badge height, typography, stroke thickness, spacing, and corner geometry remain governed by global tokens. Do not introduce per-badge dimensions that drift from the shared geometry.

## 3. Variants

The showcase must include these five treatments:

1. **Default** — the canonical existing badge appearance.
2. **Outlined** — transparent or surface-led face with the system border treatment.
3. **Filled** — solid face using an approved global color pairing.
4. **Tinted** — restrained tint using a global foreground/background pairing.
5. **Split-close** — a distinct trailing close cell separated from the label by the shared divider treatment.

The default close affordance is integrated into the badge. Split-close is an additional variant, not the default anatomy. All variants retain one coherent outer perimeter.

## 4. Content model

A badge supports:

- Required short text label.
- Optional leading icon.
- Optional status indicator.
- Required close affordance for this closeable-badge set.

The leading icon, status indicator, and close affordance are separate semantic elements. Do not reuse the close icon as a status indicator or make the entire badge behave like a close button.

## 5. Color and appearance settings

Global palette pairings are the default authority. The default badge has no border. Expose optional custom overrides for:

- Background
- Text
- Border
- Close icon

Custom overrides must be opt-in and must not silently replace global defaults. A custom foreground/background combination must retain readable contrast. Close-icon styling should remain visually legible in every supported badge treatment.

## 6. Interaction and state

The close action removes only its own badge from the current group or context.

Default removal uses a subtle fade-and-shrink transition, followed by removal from the rendered group. The removal behavior and animation treatment are configurable. The system should support a restrained fade, fade-and-shrink, and directional slide-and-fade treatment.

Undo is optional, not mandatory for every use case.

Disabled appearance and close behavior are independently configurable. The baseline disabled presentation remains visible and muted; whether its close affordance is operable is a separate setting.

Interaction states to demonstrate:

- Rest
- Hover
- Keyboard focus
- Pressed
- Disabled
- Removing

The close affordance must be independently keyboard-operable and have an accessible name that identifies the action and badge label (for example, “Remove [label]”). Removing one badge must not activate or remove neighboring badges.

## 7. Settings-panel contract

Use shared global settings plus per-variant overrides.

Shared settings should cover:

- Size tier
- Shape/corner treatment within global geometry options
- Color pairing
- Border visibility
- Close-icon size and stroke weight within system-supported values
- Label-to-icon spacing and internal padding through global spacing tokens
- Removal animation and duration
- Disabled appearance and close behavior
- Optional undo behavior

Variant overrides should be limited to meaningful visual differences. They must not fork typography, height, or shared spacing away from global geometry.

## 8. Showcase composition

Include both isolated specimens and composed examples:

- Individual examples for all five variants.
- Size-tier coverage.
- Leading-icon and status-indicator combinations.
- Color-pairing examples, including a custom override.
- Hover, focus, pressed, disabled, and removal states.
- A multi-badge group where each badge can be removed independently.
- A practical filter/tag-selection example demonstrating the same behavior in context.

The showcase should use one shared settings panel for global values and expose per-variant overrides where needed. Changes should be reflected consistently across the specimens.

## 9. Acceptance criteria for a future implementation

- [ ] Closeable Badges appears as a dedicated section within Badges.
- [ ] All five named variants are represented.
- [ ] The integrated close is the default; split-close is a separate variant.
- [ ] All five global size tiers are demonstrated without custom geometry drift.
- [ ] Optional leading icon and status indicator are independently represented.
- [ ] Global palette pairings are used unless an explicit custom override is selected.
- [ ] Shared settings and per-variant overrides behave predictably.
- [ ] Each close action removes only its own badge.
- [ ] Keyboard focus and accessible naming are present for every close affordance.
- [ ] Disabled appearance and close operability can be configured independently.
- [ ] Removal animation can be changed, with fade-and-shrink as the default.
- [ ] A multi-badge group and a filter/tag-selection composition are included.
- [ ] Automated tests cover removal isolation, keyboard access, disabled behavior, animation state, and settings propagation.
- [ ] Visual verification confirms parity with the existing Studio Controls geometry and styling.

## 10. Scope boundary

This document records the agreed design contract only. It does not implement the component, add it to the live library, or change the existing Direct Primitives phase exclusions. The closeable-badge system is a separately agreed addition to the broader component system.
