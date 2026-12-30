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

Composition design begins with identified, existing building blocks. “Building block” describes the role an existing design plays when reused; it is not a new hierarchy layer and does not replace the Element, primitive, component, family, module, or composition taxonomy. Start with [Building Blocks](./building-blocks.md) for classification and reuse discovery, then use this index to select the composition-specific contracts.

A composition blueprint should identify these relationships where they affect structure, behavior, sizing, or maintenance:

- **Contains / arranged-with:** parent-child membership and layout order.
- **Consumes:** use of a child's documented API or source contract.
- **Pairs / compound:** the strict two-component shared-perimeter assembly; apply the full qualification rules in building-blocks.md.
- **Depends-on:** tokens, factories, family metrics, shared Elements, or other canonical sources.
- **Owns:** composition-owned layout/perimeter/divider properties versus child-owned internal geometry, typography, state, and semantics.
- **Supersedes / version-of / variant-of:** distinct lifecycle relationships; do not conflate them.

### Keep layout relationships separate from tier scaling

Grouping, alignment, ordering, responsive reflow, and adaptive arrangement are layout decisions owned by the composition. They do not create new tier-scaling policies or a competing resolver. For size behavior, use only the existing follow-base, preserve-ratio, or fixed/property-scoped policies and the canonical resolver. Original child metrics remain immutable, and resolved targets remain canonical Studio tiers.

### Reference-tier identity

Choose the composition reference tier to express the intended structural identity of the whole arrangement. Never derive it from the largest child, a dominant control, or current rendered dimensions. The immutable child origins and parent reference tier are separate blueprint facts.

### Route by concern

| Concern | Authority |
|---|---|
| Taxonomy, reuse role, Compound qualification | [Building Blocks](./building-blocks.md) |
| Primitive admission and control contract | [Primitive Engineering](./primitive-engineering.md) |
| Component family boundaries and shared behavior | [Component Family Engineering](./component-family-engineering.md) |
| Element source and consumer contracts | [Element Architecture](./element-architecture.md) and its authoring reference |
| Composition blueprint, reference tier, and sizing policies | [Design & Scaling System](./composition-design-and-scaling-system.md) |
| Perimeter, divider, and property ownership | [Ownership, Structure & Layout](./composition-ownership-and-layout.md) |
| Deterministic tier calculation | [Sizing Resolver](./composition-sizing-resolver.md) |
| Evidence and certification | [Composition Testing & Visual QA](./composition-testing-and-visual-qa.md) |

This index routes work; specialist references own their detailed rules. Do not duplicate the resolver, invent parallel scaling metadata, or promote a specimen into a production building block without source and evidence checks.
