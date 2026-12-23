# Composition architecture

## Composition principle
Compose stable primitives to create larger controls and modules. The composition owns arrangement and orchestration; its child primitives retain their own semantic and behavioral contracts.

## Composition layers
1. Primitive: smallest reusable interaction/control.
2. Family composition: coordinated set of related primitives with a shared task.
3. Module: bounded header/body/footer or disclosure unit.
4. Page/specimen composition: organizes examples and settings for inspection.

Do not create a new primitive for a layout-only grouping. Do not turn a meaningful reusable interaction into anonymous markup solely to avoid naming it.

## Ownership boundaries
A composition must define:
- Which element owns the outer perimeter.
- Which element owns each divider.
- Which child owns each interaction and focus stop.
- How width, height, tier and overflow are constrained.
- How open/closed or selected states propagate.
- Which source controls shared geometry.
- Which parts are optional or configurable.

Every border and divider should have one clear owner. Avoid doubled strokes and accidental gaps. A module header may own the divider to its body while the module frame owns the outer perimeter; document and test the arrangement.

## Split and module architecture
Split rails are structural regions, not automatically separate buttons. A rail is independently interactive only when the contract requires an independent action and its semantics/focus order are correct.

For collapsing modules:
- Preserve native disclosure semantics where the existing contract uses details/summary.
- Keep disclosure affordance and accessible state synchronized.
- Ensure the body remains in layout until the intended closing transition completes, when that is the established contract.
- Respect reduced motion.
- Prevent content width from expanding the shell or creating horizontal overflow.
- Preserve stable header geometry when open and closed unless explicitly changed.

For top split modules:
- Separate header anatomy from body content.
- Reuse text-field behavior only when the body is genuinely an editable text surface.
- Avoid a decorative wrapper around a control if the entire body is intended to be the input surface.

## Grid and responsive composition
Prefer one-column full-width specimen layouts on narrow viewports unless the brief calls for a dense matrix. Do not let desktop grid columns force mobile controls into a narrow left rail with unused whitespace. Use minmax(0,1fr), min-width:0 and overflow rules deliberately; verify actual rendered layout.

## Composition acceptance
Check:
- Perimeter and divider ownership.
- No nested interactive controls.
- Correct tab order and keyboard behavior.
- Stable open/closed geometry.
- No accidental width growth.
- Content wrapping and long labels.
- Mobile full-width behavior.
- Shared geometry inheritance.
- All child controls retain their own semantics.
