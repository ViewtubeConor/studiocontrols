# Composition Sizing Resolver Reference

This document specifies the calculation contract for converting a composition's reference blueprint and selected tier into canonical child-tier assignments.

## Inputs

A resolver invocation receives:
- Explicit composition reference tier.
- Selected/active composition tier.
- Immutable original child tier for each participating child.
- Child scaling policy (`follow-base`, `preserve-ratio`, or `fixed`).
- Canonical component-family metrics for every supported tier.
- Property-scoped constraints and fixed exceptions, where applicable.

It must not infer missing inputs from rendered DOM or computed CSS. Invalid or incomplete metadata should preserve existing behavior and report the configuration problem.

## Policies

### Follow-base

The child resolves directly to the active composition tier, using the component family's canonical assignment.

### Preserve-ratio

For a child with original metric (C_0), composition reference metric (R_0), and active composition metric (R_1):

```
target = C0 × (R1 / R0)
```

The resolver then selects the nearest available canonical tier for that child's component family.

### Fixed

The declared property remains at its documented canonical value. Fixed behavior is narrow and property-scoped; it must not accidentally freeze unrelated properties on the same component.

## Canonical candidate selection

Use the metric appropriate to the family: checkbox square dimension, input height, icon-button square dimension, split-control geometry, or another explicitly defined family metric. Do not assume the global tier reference height is the correct metric for every family.

A deterministic multiplicative-distance comparison is appropriate:

```
distance(candidate) = abs(ln(candidateMetric / targetMetric))
```

Select the candidate with the smallest distance. Define a deterministic tie-break rule (for example, prefer the candidate with the smaller absolute metric error, then a stable canonical order). Clamp out-of-range targets to the nearest endpoint. Never synthesize an intermediate tier.

## Purity and determinism

The resolver must:
- Be a pure function.
- Read no DOM, computed styles, layout boxes, CSS classes, or browser state.
- Mutate no source metadata.
- Never use a previously resolved tier as a new input.
- Return the same output for identical inputs.
- Be independently testable without rendering.

The immutable original blueprint is the only baseline. A change from Standard to Supreme and back to Standard must reproduce the original child assignments exactly. Sequences such as Standard → Titanic → Micro → Standard must not accumulate rounding or tier drift.

## Output

Return explicit resolved assignments, not ad hoc style mutations. Each result should identify the child, resolved canonical tier, policy applied, and any fixed/clamped outcome needed for diagnostics. Rendering and CSS consume these assignments through the existing component system.

## Architecture boundaries

- Canonical global tier metrics remain the single source of truth.
- The resolver does not create a second tier registry.
- Composition metadata declares design identity and policy; it does not duplicate component geometry.
- Global tier integration applies the resolver only to opted-in compositions.
- Legacy tier offsets remain discrete ladder-step behavior and are not silently reinterpreted as proportional scaling.
- Responsive reflow is separate from tier resolution.

See [Composition Design & Scaling System](./composition-design-and-scaling-system.md) for the complete contract and [Composition Testing & Visual QA](./composition-testing-and-visual-qa.md) for validation.
