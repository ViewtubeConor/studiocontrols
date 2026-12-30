# Studio Controls — Composition Design, Size-Tier Scaling & Ratio System

**Status:** Foundational design specification  
**Scope:** Primitives, elements, components, modules, and compositions  
**First worked example:** Interactive Checklist  
**Applies to:** The eight-tier global sizing system

---

## 1. Purpose

This document defines how Studio Controls compositions are designed, described, scaled, tested, and maintained.

A composition is not a uniformly resized collection of controls. It is a designed system of independently owned parts, coordinated through an explicit reference blueprint and the shared canonical sizing system.

Every scalable composition must have:

- A stable design identity and explicit reference tier.
- A documented component hierarchy and original child tiers.
- Explicit scaling policies for participating children.
- Clear ownership of layout and component properties.
- Deliberate, documented fixed-size exceptions.
- Predictable and reversible behavior across all eight tiers.
- Automated tests and rendered visual verification.

This specification establishes the intended contract. It does not claim that every part of the contract is already implemented in the repository. Implementation work must inspect the target branch and map these responsibilities onto its actual source architecture.

## 2. Authority and source-of-truth hierarchy

Use this order when resolving conflicting rules:

1. **Global Studio Controls defaults:** typography, colors, strokes, geometry, focus, spacing conventions, and shared behavior.
2. **Canonical sizing sources:** the existing shared tier metrics and CSS tokens (currently documented through `tokens.css`, `app.js`, and the repository's canonical metric registry).
3. **Primitive, element, and component contracts:** reusable building-block geometry and behavior.
4. **Composition blueprint and metadata:** reference tier, child origins, scaling policies, property ownership, and exceptions.
5. **Composition implementation:** markup, runtime, and CSS consuming the contracts above.
6. **Catalog examples and screenshots:** visual evidence of the rendered result.

A lower-level source may specialize a higher-level rule only where that rule explicitly allows it. A composition must not redefine global defaults to obtain a local appearance.

When code, documentation, and rendered output disagree, identify the authoritative source and correct the discrepancy. Do not add another override merely to hide it.

## 3. Design hierarchy

| Level | Responsibility |
|---|---|
| Primitive | Smallest reusable control and its core interaction |
| Element | Reusable visual or structural detail, such as a rail, label, icon, or indicator |
| Component | Complete reusable control, such as a button, input, dropdown, or checkbox |
| Module | Grouped functional interface section |
| Composition | Coordinated arrangement of modules, components, elements, and primitives |

Reuse the canonical lower-level design before creating a local duplicate. Composition CSS should describe arrangement and composition-owned layout, not reimplement a component's internal geometry.

A change to a shared primitive or component must be reviewed for impact on its consumers rather than patched independently in each composition.

## 4. Canonical eight-tier system

Studio Controls has eight selectable global tiers:

| Tier | Reference height |
|---|---:|
| Micro | 12px |
| Mini | 20px |
| Compact | 28px |
| Medium | 36px |
| Standard | 44px |
| Supreme | 60px |
| Macro | 76px |
| Titanic | 92px |

These are reference tier heights, not a universal instruction that every component must have identical width and height. Component families have their own canonical geometry and measurements.

Examples include square checkbox dimensions, input height and typography, split-trigger and rail geometry, icon dimensions, and composition spacing.

### 4.1 One canonical metrics source

The composition system must consume the repository's existing canonical metrics and token sources. It must not introduce a parallel tier registry or duplicate component measurements.

Depending on the implementation surface, the existing authority may be exposed through the shared runtime metric registry (for example, `SIZE_METRICS` / `StudioSizeMetrics`) and CSS tokens in `tokens.css`. Inspect the current branch and use the actual authoritative implementation; do not assume both names or structures exist.

If a required family metric is missing, extend the canonical source and its tests. Do not invent a composition-only metric table, custom tier, or arbitrary intermediate size.

## 5. Composition reference blueprint

Every scalable composition must declare an explicit, permanent reference tier.

**The reference tier is part of the composition's design identity. It must never be inferred from its children.**

Do not derive it from:

- The largest child.
- The most common child tier.
- The header or most prominent control.
- The maximum tier in the component tree.
- Rendered dimensions or computed CSS.
- The currently selected global tier.

The reference blueprint records the composition as originally designed:

- Composition ID and reference tier.
- Component and module hierarchy.
- Original tier of each participating child.
- Scaling policy for each child.
- Composition-owned and child-owned properties.
- Fixed-size exceptions.
- Canonical metric dependencies and source references.

Keep these concepts separate:

- **Reference tier:** original composition baseline.
- **Active tier:** tier currently selected globally.
- **Original child tier:** child's baseline assignment in the reference blueprint.
- **Resolved child tier:** canonical tier selected for the current rendering.

Normal size changes must never overwrite the reference blueprint or original child tiers.

## 6. Scaling policies

Scaling is opt-in per composition. Existing compositions retain their current behavior until deliberately migrated.

### 6.1 Follow-base

A follow-base child tracks the active composition tier directly.

Use it for elements intended to remain aligned with the composition's primary scale, such as a main module, primary header control, or primary add-task input and button.

### 6.2 Preserve-ratio

A preserve-ratio child retains its original proportional relationship to the composition reference tier.

The resolver calculates its target from immutable original metrics:

```
target child metric =
  original child metric
  × (active composition metric / reference composition metric)
```

The target is then resolved to the nearest existing canonical tier for the relevant component family.

Example: Standard (44px) to Supreme (60px) gives a scale factor of approximately 1.364.

- A Compact-origin 28px child targets about 38.18px and resolves to Medium (36px).
- A Supreme-origin 60px child targets about 81.82px and resolves to Macro (76px).

This is intentional: children do not all become the active composition tier.

### 6.3 Resolve using the relevant family metric

Do not assume every component should resolve using height alone.

Use the relevant canonical metric for the component family: checkbox square dimension, input height, icon-button square dimension, split-control geometry, or another documented family metric.

Where multiple dimensions are interdependent, resolve the component as a canonical family assignment. Do not independently invent dimensions for its internal parts.

### 6.4 Nearest canonical tier

The resolver selects the closest available canonical tier. A deterministic multiplicative-distance comparison is appropriate:

```
distance = abs(ln(candidate metric / target metric))
```

Choose the candidate with the smallest distance. Define deterministic tie-breaking and clamp targets outside the available range. Never create an intermediate tier.

## 7. Property ownership

A composition is not one object that should be uniformly resized. Each property must have an explicit owner.

### 7.1 Composition-owned properties

Examples:

- Internal spacing and row gaps.
- Row padding.
- Module-to-module spacing.
- Structural dividers and borders.
- Layout proportions and alignment.
- Composition-level typography where appropriate.
- Progress-indicator structure and composition-owned dimensions.

These follow the composition's declared policy and canonical layout metrics.

### 7.2 Child-owned properties

Examples:

- Checkbox, button, and input dimensions.
- Split-control trigger and rail geometry.
- Component-specific stroke and inset.
- Icon size.
- Control typography.
- Canonical label geometry.

These remain controlled by their canonical component or element and are resolved using the child's original tier and policy.

### 7.3 Ownership examples

| Property | Owner | Sizing authority |
|---|---|---|
| Main module scale | Composition/module | Follow-base |
| Row gap and padding | Composition | Composition layout metrics |
| Checkbox square and stroke | Checkbox component | Resolved checkbox tier |
| Subtitle input geometry | Input component | Resolved input tier |
| Split trigger and rail | Split-button component | Canonical split metrics |
| Space allocated to checkbox column | Composition | Composition layout |
| Checkbox internal geometry | Checkbox component | Checkbox metrics |

The composition may allocate space and position a child without taking ownership of the child's internal design. For example, the composition owns the checkbox column and the gap beside it; the checkbox owns its square dimensions and stroke.

## 8. Fixed-size exceptions

Some properties intentionally remain fixed. Exceptions are valid only when deliberate, narrow, and documented.

Every exception must specify:

1. Exact property.
2. Fixed canonical value or tier.
3. Reason for remaining fixed.
4. Component or composition scope.
5. Whether it applies to the entire component or only one property.

The Interactive Checklist spectrum tag is a source-defined 20px / Mini exception. That does not exempt the entire tag family or unrelated tag instances from normal sizing rules.

Exceptions must be property-scoped, tested at all tiers, and must not conceal broken scaling or introduce arbitrary dimensions.

## 9. Responsive behavior is separate from tier scaling

The global size selector controls canonical tier selection. Responsive behavior controls arrangement within the available viewport. A narrow viewport must not silently become an alternative size tier.

Preserve the selected canonical tier while adapting layout through documented reflow, stacking, or alignment rules. Avoid clipping, overflow, and unintended compression. Responsive breakpoints must not create undocumented tiers or overwrite the composition's reference blueprint.

## 10. Composition metadata

Every composition opted into this system needs machine-readable metadata. The following is a conceptual example; adapt it to the repository's existing registry and naming conventions rather than introducing a duplicate framework.

```js
{
  id: "interactive-checklist",
  referenceTier: "Standard",
  scaling: {
    enabled: true,
    policy: "preserve-ratios"
  },
  children: {
    header: {
      originalTier: "Standard",
      policy: "follow-base"
    },
    addTaskInput: {
      originalTier: "Standard",
      policy: "follow-base"
    },
    addTaskButton: {
      originalTier: "Standard",
      policy: "follow-base"
    },
    subtitle: {
      originalTier: "Compact",
      policy: "preserve-ratio"
    },
    checkbox: {
      originalTier: "Supreme",
      policy: "preserve-ratio"
    },
    spectrumTag: {
      originalTier: "Mini",
      policy: "fixed",
      exception: {
        property: "size",
        value: "Mini",
        reason: "Preserve the source-defined compact tag design."
      }
    }
  }
}
```

Required metadata includes a stable ID, explicit reference tier, opt-in state, child identities, immutable original tiers, child policies, property ownership, fixed exceptions, and canonical metric dependencies.

If required metadata is absent or invalid, preserve existing behavior and report the configuration problem. Do not guess a reference tier or infer child origins from the rendered DOM.

## 11. Runtime architecture

Keep the system modular, but map responsibilities onto existing repository modules before adding files.

| Responsibility | Contract |
|---|---|
| Canonical metrics and tokens | Sole source of tier and family measurements |
| Composition registry/metadata | Stable identity and reference blueprint |
| Pure ratio resolver | Deterministic canonical tier calculations |
| Global tier integration | Applies resolved assignments to opted-in compositions |
| Component renderers | Preserve canonical component geometry |
| Composition CSS | Owns structural layout and consumes shared values |
| Validation/tests | Verify metadata, math, isolation, and behavior |

### 11.1 Pure resolver

The ratio resolver must be pure and deterministic. It must not depend on DOM queries, computed CSS, rendered dimensions, browser layout, current CSS classes, prior resolved tiers, or mutation of composition state.

Its inputs should explicitly include the reference composition tier, active composition tier, original child tier, child policy, relevant canonical metrics, and supported property-specific rules.

Its output is a set of resolved canonical assignments. It must be testable without rendering the composition.

### 11.2 Global tier integration

When the global tier changes:

1. Read the active tier.
2. Identify compositions explicitly opted into this system.
3. Retrieve each immutable reference blueprint.
4. Resolve children from original tiers.
5. Resolve composition-owned layout metrics.
6. Pass assignments to canonical component renderers.
7. Leave non-opted-in compositions unchanged.

Extend the existing global tier application mechanism carefully. Do not replace unrelated behavior or silently migrate every composition.

### 11.3 CSS and dependency order

CSS should consume canonical tokens and resolved values. Avoid duplicated tier-specific blocks, copied component geometry, `!important` corrections, arbitrary transforms, and hardcoded dimensions that bypass the canonical metrics.

Document and verify the actual module/script dependency order. Conceptually, tokens and metrics must be available before the resolver and tier integration; composition metadata must be registered before it is resolved; rendering must consume the resolved assignments.

A missing dependency is an integration defect, not justification for a hidden fallback sizing system.

## 12. Global selector integration

The existing global size selector remains the single user-facing source of the active tier. Do not create a separate composition selector unless a distinct product requirement calls for one.

A tier change must:

- Preserve fixed and non-opted-in compositions.
- Apply follow-base assignments.
- Resolve preserve-ratio children from original tiers.
- Retain documented fixed exceptions.
- Update composition-owned properties from canonical metrics.
- Leave the reference blueprint unchanged.

Returning to the reference tier must restore the exact original child assignments.

## 13. Worked example: Interactive Checklist

The Interactive Checklist is the first full case study. Its reference tier is Standard.

| Part | Original tier | Policy | Owner |
|---|---|---|---|
| Outer module/header | Standard | Follow-base | Composition/module |
| Add-task input | Standard | Follow-base | Input component |
| Add-task button | Standard | Follow-base | Button component |
| Task title input | Standard | Follow-base | Input component |
| Subtitle input | Compact | Preserve-ratio | Input component |
| X checkbox | Supreme | Preserve-ratio | Checkbox component |
| Spectrum tag | Mini / 20px | Fixed exception | Tag component |
| Row gaps and padding | Standard reference | Composition scaling | Composition |
| Progress structure | Documented source metrics | Composition scaling | Composition |

The Supreme-origin checkbox is the intended reference design. If an older implementation or document says Standard, reconcile that stale assignment rather than letting it override the intended blueprint.

### 13.1 Standard to Supreme

Scale factor: 60 / 44 ≈ 1.364.

| Part | Original | Target | Resolved |
|---|---:|---:|---|
| Main module | Standard | Follow-base | Supreme |
| Add-task input/button | Standard | Follow-base | Supreme |
| Task title input | Standard | Follow-base | Supreme |
| Subtitle input | Compact | 38.18px | Medium |
| X checkbox | Supreme | 81.82px | Macro |
| Spectrum tag | Mini | Fixed | Mini |

### 13.2 Standard to Compact

Scale factor: 28 / 44 ≈ 0.636.

| Part | Original | Target | Resolved |
|---|---:|---:|---|
| Main module | Standard | Follow-base | Compact |
| Add-task input/button | Standard | Follow-base | Compact |
| Task title input | Standard | Follow-base | Compact |
| Subtitle input | Compact | 17.82px | Mini |
| X checkbox | Supreme | 38.18px | Medium |
| Spectrum tag | Mini | Fixed | Mini |

### 13.3 Layout and behavior

The row is composition-owned; the checkbox is child-owned. The checkbox column must accommodate the resolved checkbox, while row padding and gaps follow composition metrics. Do not compress canonical checkbox geometry to compensate for incorrectly scaled row layout.

Scaling must not change task creation, editing where supported, checkbox state, progress calculation, removal, keyboard/touch interactions, dynamic row creation, or state updates. Verify initial and populated states at every tier.

The repository's existing `docs/interactive-checklist-composition.md` remains the source-specific anatomy and implementation reference. Keep it aligned with this system specification.

## 14. Operations: Create, Adjust, Redesign

These are distinct workflows because they have different effects on the reference blueprint.

### Create

Establish a new composition identity and reference blueprint. Identify reusable building blocks, choose a reference tier, record original child tiers, define policies and ownership, document exceptions, implement, register, and verify all eight tiers.

### Adjust

Modify an existing composition while preserving its established reference tier and original child assignments. Layout, labels, alignment, responsive behavior, and content can change without silently regenerating the blueprint. Every new child receives an explicit original tier and policy.

### Redesign

Intentionally change the original design identity, component hierarchy, reference tier, or original child proportions. Establish a new reference blueprint and update metadata, documentation, expected outputs, and tests. A redesign must never happen accidentally during an adjustment.

## 15. Implementation and migration workflow

1. **Audit:** inspect global defaults, canonical metrics/tokens, tier propagation, composition logic, component contracts, manifests, CSS, module load order, tests, and existing documentation.
2. **Define the contract:** validate the manifest and ownership model against the Interactive Checklist before expanding.
3. **Implement the pure resolver:** prove calculations and canonical resolution independently.
4. **Integrate globally:** apply the resolver only to opted-in compositions; preserve legacy behavior elsewhere.
5. **Integrate layout:** connect composition-owned spacing and structure to shared metrics without taking ownership of child geometry.
6. **Migrate the checklist:** reconcile source and documentation against the intended Standard reference blueprint.
7. **Verify:** run tests and inspect actual rendered output at all eight tiers on desktop and mobile.
8. **Expand selectively:** migrate other compositions only after the first case study passes.

Do not merge stale donor branches wholesale or assume a file/module exists because an earlier plan named it. Inspect the target branch and use its current source structure.

## 16. Testing and visual acceptance

### Resolver tests

Cover all eight active tiers and all supported original child tiers, follow-base, preserve-ratio, fixed exceptions, family-specific metrics, nearest-tier selection, deterministic ties, clamping, missing metrics, invalid metadata, and deterministic output.

### Reversibility tests

At minimum, test:

- Standard → Supreme → Standard.
- Standard → Compact → Standard.
- Standard → Titanic → Micro → Standard.
- Repeated transitions across several tiers.

Final assignments must exactly match the immutable reference blueprint. No accumulated rounding or tier drift is allowed.

### Isolation and integration tests

Prove that non-opted-in compositions, shared primitives, other compositions, and unrelated global selector behavior remain unchanged. Test dynamic insertion/removal, multiple instances, initial load, state updates, and dependency order.

### Visual verification

Inspect all eight tiers in actual rendered output, desktop and mobile. Verify component proportions, internal geometry, text readability, label alignment, checkbox/row alignment, split controls, borders, spacing, progress indicators, overflow, clipping, and responsive reflow.

Mathematical tests are necessary but do not certify visual correctness. Source-only assertions are not a substitute for rendered browser verification.

## 17. Documentation architecture

Keep authoritative documents distinct and cross-linked rather than duplicating the same rules:

- **Composition Design & Scaling System:** overall hierarchy, blueprint, policies, ownership, exceptions, and operations (this document).
- **Canonical Size Metrics Reference:** tier and component-family metrics, with the existing registry/tokens remaining authoritative.
- **Composition Sizing Resolver Reference:** pure resolver inputs, outputs, formula, canonical resolution, ties, clamping, and validation.
- **Interactive Checklist Composition:** source-specific anatomy, reference assignments, and implementation details.
- **Composition Testing & Visual QA:** reusable automated and rendered acceptance criteria.

Update existing documents when their rules conflict with this specification. In particular, do not leave a five-tier-only composition contract in place beside the eight-tier global sizing contract. The eight-tier ladder is selectable globally; structural baselines and component-specific exceptions must be described separately from selectable tiers.

## 18. Governance

1. Every scalable composition declares its reference tier.
2. Never infer a reference tier from children.
3. Original child tiers remain immutable during normal scaling.
4. Every child has an explicit policy.
5. Every scalable property has an owner.
6. Fixed exceptions are explicit and property-scoped.
7. Scaling is opt-in.
8. Existing compositions retain behavior until deliberately migrated.
9. Resolved dimensions use canonical tiers or documented fixed canonical exceptions.
10. The existing shared metrics and token sources remain authoritative.
11. The resolver is pure and deterministic.
12. CSS consumes shared resolved values.
13. Scaling is reversible.
14. Shared components remain independent of composition layout.
15. Every opted-in composition is tested at all eight tiers.
16. Visual verification accompanies mathematical verification.
17. Adjustments preserve the reference blueprint.
18. Redesigns explicitly establish a new blueprint.
19. Documentation and implementation must agree.
20. Changes to global defaults and shared metrics require consumer-impact review.

Before changing a shared metric, primitive, component, or global default, identify affected consumers, tiers, exceptions, and tests. Prefer one metrics source, one resolver, one metadata contract, and shared validation. Do not add abstractions without a demonstrated need.

## 19. Definition of done

A composition is integrated only when it has an explicit reference blueprint, original child tiers, policies, ownership rules, and documented exceptions; uses canonical metrics; has no hidden inferred sizing; resolves deterministically; scales reversibly; preserves non-opted-in behavior; passes automated checks and visual inspection at all eight tiers; and has documentation matching the implementation.

## 20. Foundational principle

The global selector establishes the active scale. The composition reference blueprint establishes the original design identity. Original child tiers establish intended proportions. Property ownership determines which system controls each dimension. The resolver translates those relationships into canonical tiers. Components preserve their own geometry. Composition layout coordinates them into a coherent whole.

**A composition is a designed system of independently owned parts, coordinated through an explicit reference blueprint and the shared canonical sizing system.**


## 21. Building-block relationships and composition identity

The taxonomy and reuse role are defined in [Building Blocks](./building-blocks.md). A building block is an existing Element, primitive, component, module, or composition being reused as a part; it is not an extra hierarchy level. Composition design must preserve the identity and contract of each child while declaring the relationships that make the arrangement work.

For each child relationship that affects behavior, sizing, ownership, or maintenance, the blueprint should identify:
- the stable child identity and canonical source;
- its structural parent and placement/order;
- the relationship (contains, consumes, pairs, shares-perimeter-with, or depends-on);
- its immutable original tier and the composition's immutable reference tier;
- the existing scaling policy (follow-base, preserve-ratio, or fixed/property-scoped);
- composition-owned versus child-owned properties;
- explicit exceptions, consumers, dependencies, and evidence/status.

### Structural relationships are not scaling policies

Composition layout may use grouping, alignment, ordering, responsive reflow, or adaptive arrangement. Those are structural/layout decisions and must be owned by the composition. They do not add a new tier-scaling policy and must not be implemented by a competing resolver. The sizing system remains limited to the established policies in Sections 6–8 and the pure canonical resolver. Never store a resolved tier as the child's new origin or calculate from a previously resolved value.

### Compound as a constrained assembly pattern

A Compound is exactly two existing components assigned the same canonical tier in the reference configuration, directly connected and sharing one continuous outer perimeter. It is an assembly pattern, not a new taxonomy level or a general name for compositions. Preserve both child contracts and assign one owner to the shared perimeter/seam. If the arrangement does not meet every condition, classify it by its actual module/composition structure. See building-blocks.md and composition-ownership-and-layout.md.

### Reference tier remains a structural decision

The composition reference tier expresses the intended structural identity of the complete arrangement. It is not the maximum child tier. A composition may contain a Supreme child and a Compact child while retaining a Standard reference tier when Standard is the intended structural baseline. The immutable child origins and composition reference tier are separate blueprint facts; the existing resolver calculates any opt-in target from those original facts only.
