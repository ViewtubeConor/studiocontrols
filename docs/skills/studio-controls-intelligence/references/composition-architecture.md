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
