# Composition Testing & Visual QA

A composition is not certified by a mathematically correct resolver alone. Acceptance requires metadata validation, automated calculation tests, integration/regression tests, and inspection of actual rendered output.

## 1. Blueprint and metadata checks

- Stable composition ID and explicit immutable reference tier.
- Every participating child has an immutable original tier and declared policy.
- Every scalable property has an explicit owner.
- Every fixed exception is property-scoped, canonical, and justified.
- Missing/invalid metadata fails safely without guessing or changing legacy behavior.
- Composition opts in explicitly; unrelated compositions remain on their existing sizing path.

## 2. Resolver tests

Cover:
- All eight active composition tiers.
- Every supported original child tier.
- Follow-base, preserve-ratio, and fixed policies.
- Component-family-specific metrics.
- Nearest canonical candidate selection.
- Deterministic tie-breaking and endpoint clamping.
- Missing/invalid metrics and metadata.
- No unsupported or intermediate tier values.
- Identical output for identical inputs.

## 3. Reversibility and sequence tests

At minimum:
- Standard → Supreme → Standard.
- Standard → Compact → Standard.
- Standard → Titanic → Micro → Standard.
- Repeated transitions through multiple tiers.

The final assignments must exactly match the immutable reference blueprint. The resolver must never calculate from a prior resolved tier.

## 4. Integration and isolation tests

Verify:
- Global selector updates only opted-in compositions through the new resolver.
- Non-opted-in compositions preserve existing inheritance, offsets, and fixed behavior.
- Shared primitives retain their canonical geometry.
- One composition cannot change another composition's assignments.
- Multiple instances use their own metadata.
- Dynamic insertion/removal and state updates remain correct.
- Runtime dependency order is valid and no hidden fallback registry is introduced.

## 5. Visual QA at all eight tiers

Inspect Titanic, Macro, Supreme, Standard, Medium, Compact, Mini, and Micro in actual browser-rendered output. Check:
- Component proportions and family geometry.
- Text size, wrapping, line-height, and legibility.
- Labels, icon alignment, checkbox/row alignment, and focus indicators.
- Split rails, dividers, strokes, radii, and internal insets.
- Composition spacing, padding, row height, and progress indicators.
- Overflow, clipping, scroll behavior, and content expansion.
- Open/closed states, populated/empty states, and dynamic content.
- Keyboard, touch, focus, and reduced-motion behavior.

Repeat at relevant desktop and mobile viewport widths. Responsive reflow must not silently change the selected tier.

## 6. Evidence discipline

Report separately what was:
- Source-inspected.
- Unit/integration-tested.
- Exercised interactively.
- Visually inspected in a browser.
- Checked responsively.
- Checked for accessibility.

Source assertions and passing unit tests do not certify visual correctness. A screenshot of one tier does not certify all eight. Do not claim browser verification unless the actual rendered result was inspected.

## Definition of done

A composition is ready when its reference blueprint and policies are explicit; the resolver is deterministic and reversible; canonical metrics and shared components remain authoritative; legacy compositions are isolated; automated tests pass; all eight tiers are visually inspected at relevant viewport sizes; and documentation agrees with implementation.
