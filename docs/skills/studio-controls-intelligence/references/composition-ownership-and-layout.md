# Composition Ownership, Structure & Layout

This reference defines the structural and property-ownership rules used when composing primitives into modules and larger compositions.

## Composition principle

Compose stable primitives to create larger controls and modules. The composition owns arrangement and orchestration; child primitives retain their own semantic, behavioral, accessibility, and geometry contracts.

## Design hierarchy

1. **Primitive:** smallest reusable interaction/control.
2. **Element:** reusable visual or structural detail such as a rail, label, icon, or indicator.
3. **Component:** complete reusable control such as a button, input, dropdown, or checkbox.
4. **Module:** bounded functional section, often with header/body/footer or disclosure behavior.
5. **Composition:** coordinated arrangement of modules, components, elements, and primitives.
6. **Page/specimen:** organizes compositions and settings for inspection.

Do not create a new primitive for a layout-only grouping. Do not turn a meaningful reusable interaction into anonymous markup solely to avoid naming it.

## Ownership contract

A composition must identify:
- The owner of the outer perimeter.
- The owner of every divider and internal border.
- The owner of each interaction, focus stop, and state transition.
- The owner of width, height, tier, spacing, and overflow constraints.
- How open/closed, selected, disabled, and progress states propagate.
- Which canonical source controls shared geometry.
- Which parts are optional, configurable, or repeated.

Every border and divider has one clear owner. Avoid doubled strokes and accidental gaps. A module header may own the divider to its body while the module frame owns the outer perimeter; document and test the arrangement.

### Composition-owned vs child-owned properties

**Composition-owned:** placement, grid/row allocation, gaps, row and module padding, structural dividers, layout proportions, wrapping, alignment, and composition-level dimensions.

**Child-owned:** control dimensions, internal padding, stroke/inset geometry, typography, icon and chevron geometry, focus behavior, semantic role, keyboard interaction, and component state.

The composition may allocate a column for a checkbox and position it without owning the checkbox's square dimensions or stroke. Layout must accommodate the resolved child tier rather than distort the canonical child.

Use [Composition Design & Scaling System](./composition-design-and-scaling-system.md) for how these ownership boundaries interact with reference tiers and proportional scaling.

## Split and module architecture

Split rails are structural regions, not automatically separate buttons. A rail is independently interactive only when its contract requires an independent action and its semantics and focus order are correct.

For collapsing modules:
- Preserve native disclosure semantics where the existing contract uses `details/summary`.
- Keep disclosure affordance and accessible state synchronized.
- Keep the body in layout until the intended closing transition completes when that is the established contract.
- Respect reduced motion.
- Prevent content width from expanding the shell or creating horizontal overflow.
- Preserve stable header geometry when open and closed unless explicitly changed.

For top split modules:
- Separate header anatomy from body content.
- Reuse text-field behavior only when the body is genuinely an editable text surface.
- Avoid a decorative wrapper around a control if the entire body is intended to be the input surface.
- Reuse canonical split rails, dividers, and geometry rather than recreating them in composition CSS.

## Grid and responsive composition

Prefer one-column full-width specimen layouts on narrow viewports unless the brief calls for a dense matrix. Do not let desktop grid columns force mobile controls into a narrow left rail with unused whitespace.

Use `minmax(0, 1fr)`, `min-width: 0`, and overflow rules deliberately. Responsive behavior changes arrangement, not the selected canonical size tier. Verify actual rendered layout at relevant viewport widths.

## Composition acceptance

- Perimeter and divider ownership is explicit.
- No nested interactive controls or invalid interactive semantics.
- Correct tab order, keyboard behavior, and focus ownership.
- Stable open/closed geometry and reduced-motion behavior.
- No accidental width growth, clipping, or horizontal overflow.
- Long labels and content wrap intentionally.
- Mobile layout uses available width appropriately.
- Shared geometry is inherited from canonical component sources.
- All child controls retain their own semantics and behavior.
- Composition layout accommodates child sizing rather than overriding it.


## Shared-perimeter compounds

A **Compound** is the specific two-component assembly described in [Building Blocks](./building-blocks.md): two existing components at the same canonical tier, directly connected and sharing one continuous outer perimeter. This is narrower than a general split arrangement or composition.

For a qualifying compound:
- Each component remains responsible for its own semantics, value, internal geometry, focus, disabled/selected state, and interaction unless a documented shared contract says otherwise.
- The assembly has exactly one perimeter owner. The shared edge/seam is rendered once; adjacent children must not stack duplicate borders or create a doubled stroke.
- The perimeter owner is explicit in the assembly contract. Do not solve the shared edge with consumer-specific negative offsets, transforms, or arbitrary overlap.
- If a divider is required, define whether it belongs to the compound shell or one child; it must not be emitted by both.
- If the children need coordinated state or orchestration, describe that separately as composition-owned behavior without absorbing child semantics.

If the design is not exactly two same-tier components with a shared continuous perimeter, do not label it a Compound. Apply the ordinary composition/module ownership model instead.
