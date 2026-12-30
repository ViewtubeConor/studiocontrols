# Primitive engineering

## Primitive definition
A primitive is a complete, independently meaningful semantic control with its own task or purpose, value/state model, interaction behavior, and accessibility contract. It may be assembled from reusable Elements and may be implemented by one or more code components. A primitive is not merely a structural fragment, a CSS treatment, a component file, a composition, or a catalog specimen. A component describes an implementation unit/API; it does not by itself determine the design's taxonomy classification.

## Primitive admission test
Create or promote a primitive only when it:
- Owns a distinct user task or reusable interaction contract.
- Has a stable, explainable API or configuration.
- Is independently testable.
- Has clear state, keyboard, accessibility and responsive behavior.
- Reuses canonical shared sources without duplicating them.
- Has multiple plausible consumers, or a compelling standalone reason.
- Cannot be represented cleanly as an existing primitive variant or composition.

If the proposal fails these tests, prefer an existing primitive, supported variant, family composition, or isolated specimen.

## Anatomy contract
For each primitive document:
1. Semantic root element and role.
2. Public inputs, defaults, constraints and outputs/events.
3. Internal shell and ownership of perimeter/dividers.
4. Faces, rails, labels, icons and value regions.
5. State model and transitions.
6. Focus, keyboard and assistive-technology behavior.
7. Tier support and responsive rules.
8. Pair/color semantics.
9. Motion and reduced-motion fallback.
10. CSS/JS canonical owner and dependencies.

A shell must have one clear perimeter owner. Shared boundaries must not accidentally double stroke. Interactive regions must not create nested native interactive controls unless semantics and event behavior are explicitly valid.

## Reuse and extension decision
- Reuse: the existing API and contract already solve the task.
- Configure: existing supported configuration expresses the needed difference.
- Compose: existing primitives combine without ambiguous ownership or nested tab stops.
- Extend: a difference belongs to the current primitive's responsibility and preserves backward compatibility.
- New primitive: a distinct contract cannot be expressed cleanly by the above.
- Reject: the idea duplicates behavior, has no distinct user value, or breaks essential contracts.

## Variant architecture
Variants should describe stable meaningful dimensions, not encode every possible combination as a separate component. Prefer a small set of orthogonal properties when they can be combined predictably. Avoid boolean-prop explosions, contradictory combinations, and undocumented fallback states.

For split controls, verify whether split position and count are genuine shared configuration or family-specific behavior. For example, a split button may use none/left/right/double while a module may own a disclosure rail with a different contract. Similar geometry does not make them the same component.

## Test contract
Every primitive needs tests for:
- Default markup and semantic root.
- Supported variants/configuration.
- State transitions and boundary values.
- Keyboard and focus behavior.
- Accessibility attributes and labels.
- Shared token/source inheritance.
- CSS geometry and responsive constraints.
- No duplicate competing owner for shared behavior.

Test observable contracts, not incidental implementation details, unless a source-ownership invariant is itself intentional and documented.


## Taxonomy and building-block reuse

A primitive is one classification in the design-system taxonomy; **building block** is a cross-cutting reuse role. A primitive may be used as a building block inside a module or composition without changing its primitive identity or public contract. A reusable feature that is not a complete task-oriented control may instead qualify as an Element. A gallery specimen does not become a primitive solely because it is displayed independently.

Before creating or extending a primitive, cross-check [Building Blocks](./building-blocks.md) for the Element/primitive/component/family/module/composition boundaries, strict compound pattern, version-versus-variant distinction, and reuse relationship record. Preserve the existing primitive admission test and source owner; do not introduce a second taxonomy or duplicate API to make reuse convenient.

A two-part same-tier assembly that directly connects two existing components and shares one continuous outer perimeter may be classified as a **Compound** assembly pattern. That label does not create a new primitive automatically. Each component keeps its own semantics and interaction contract, while the shared perimeter/seam has one explicit owner. If the pair instead requires coordinated state, layout, or orchestration, model that broader behavior in the appropriate composition contract.
