# Composition Architecture — Intelligence Reference Index

This document is the entry point for composition-related work in the Studio Controls Intelligence System. The former short architecture note has been expanded into a set of focused, authoritative references. Load the specialist document relevant to the task rather than duplicating its rules here.

## Core principle

Compose stable primitives, elements, and components into modules and larger compositions. A composition owns arrangement and orchestration; child building blocks retain their own semantic, behavioral, accessibility, and internal geometry contracts.

A composition is not a uniformly resized collection of controls. When proportional sizing is enabled, it has an explicit reference blueprint, immutable original child tiers, property ownership, and declared scaling policies.

## Reference map

- [Composition Design & Scaling System](./composition-design-and-scaling-system.md) — foundational contract: hierarchy, eight canonical tiers, reference blueprint, scaling policies, metadata, opt-in migration, create/adjust/redesign workflows, and governance.
- [Composition Ownership, Structure & Layout](./composition-ownership-and-layout.md) — perimeter/divider ownership, child-vs-composition properties, split rails, modules, responsive layout, and interaction semantics.
- [Composition Sizing Resolver](./composition-sizing-resolver.md) — pure resolver inputs/outputs, follow-base and preserve-ratio calculations, canonical candidate selection, tie-breaking, and reversibility.
- [Composition Testing & Visual QA](./composition-testing-and-visual-qa.md) — automated, integration, isolation, eight-tier browser, responsive, accessibility, and evidence requirements.
- [Interactive Checklist Case Study](./interactive-checklist-case-study.md) — worked example with Standard reference, Standard module/input, Compact subtitle, Supreme X-checkbox, and fixed Mini spectrum tag.

## Which reference to load

| Assignment | Read |
|---|---|
| Create or redesign a composition | Design & Scaling System + Ownership & Layout |
| Change composition sizing or tier behavior | Design & Scaling System + Sizing Resolver |
| Change module, split, divider, or responsive structure | Ownership & Layout |
| Add or modify proportional resolver logic | Sizing Resolver + Testing & Visual QA |
| Migrate a composition to proportional scaling | Design & Scaling System + Resolver + Testing & Visual QA |
| Work on Interactive Checklist | Checklist Case Study + Design & Scaling System |
| Review or certify a composition | Testing & Visual QA + relevant case study |

## Protected architecture rules

- Every scalable composition explicitly declares its reference tier; never infer it from the largest child or current rendered state.
- Original child tiers are immutable during normal scaling.
- Child sizing resolves from original metrics and selected composition tier, never from a previously resolved tier.
- Only canonical Studio tiers are emitted; no intermediate/custom primitive tiers.
- Property ownership is explicit: composition layout does not override child component geometry.
- Fixed exceptions are intentional, documented, and property-scoped.
- Proportional scaling is opt-in; legacy offsets and existing compositions are not silently migrated.
- Shared canonical metrics and component sources remain authoritative.
- Resolver math is pure; rendering and CSS are separate.
- Returning to the reference tier restores original assignments exactly.
- Validate both calculations and actual rendered output at all eight tiers.

For the detailed normative rules, the Design & Scaling System is authoritative. For existing implementation facts, inspect the current target branch and canonical source files; these documents do not imply that every proposed runtime feature is already implemented.


## Building-block assembly and relationship model

Composition design starts with **existing, identified building blocks**. “Building block” describes the role an existing design plays when reused; it is not a new hierarchy layer and does not replace the Element, primitive, component, family, module, or composition taxonomy. Start with [Building Blocks](./building-blocks.md) for the crosswalk and reuse scan, then return here to select the composition-specific contracts.

A composition blueprint should make the following relationships explicit where applicable:

- **Contains / arranged-with:** structural parent-child membership and layout order.
- **Consumes:** a composition uses a building block's documented API or source contract.
- **Pairs / compound:** two existing same-tier components are directly connected and share one continuous outer perimeter. Use the strict qualification rules in building-blocks.md; this is an assembly pattern, not a generic synonym for composition.
- **Depends-on:** tokens, factories, family metrics, shared elements, or other canonical sources required for the composition.
- **Owns:** the composition-owned layout/perimeter/divider properties versus child-owned geometry, typography, state, and semantics.
- **Supersedes / version-of / variant-of:** design lineage and supported configuration; these are not interchangeable relationship labels.

### Keep layout relationships separate from tier scaling

The composition may declare layout behavior such as fixed placement, alignment, grouping, responsive reflow, or adaptive arrangement. These are layout/structural concerns. They do not create new tier-scaling policies or alter the existing resolver. For size behavior, use only the established composition policies and metadata in [Design & Scaling System](./composition-design-and-scaling-system.md): follow-base, preserve-ratio, or fixed/property-scoped behavior. Original child metrics remain immutable, and all resolved targets remain canonical Studio tiers.

### Reference-tier identity

Choose the composition reference tier to express the intended structural identity of the whole arrangement. A Standard module can remain a Standard composition while containing a Supreme checkbox and a Compact subtitle. Never derive the parent tier from the maximum child tier, a dominant control, or the current rendered dimensions. The composition blueprint and existing sizing resolver remain the only scaling authority.

### Route by concern

| Concern | Authority |
|---|---|
| Taxonomy, building-block eligibility, compound qualification, reuse terminology | [Building Blocks](./building-blocks.md) and the design-system foundation |
| Primitive admission and control contract | [Primitive Engineering](./primitive-engineering.md) |
| Component family boundaries and shared behavior | [Component Family Engineering](./component-family-engineering.md) |
| Element source and consumer contracts | [Element Architecture](./element-architecture.md) and its authoring reference |
| Composition blueprint, reference tier, and size policies | [Design & Scaling System](./composition-design-and-scaling-system.md) |
| Perimeter, divider, and property ownership | [Ownership, Structure & Layout](./composition-ownership-and-layout.md) |
| Deterministic tier calculation | [Sizing Resolver](./composition-sizing-resolver.md) |
| Evidence and certification | [Composition Testing & Visual QA](./composition-testing-and-visual-qa.md) |

This index routes work; specialist references own their detailed rules. Do not duplicate the resolver, invent parallel scaling metadata, or promote a specimen into a production building block without source and evidence checks.
