# Studio Controls Intelligence Skill

Master entry: SKILL.md

This is a modular, adaptive skill. Start with the master file, classify the assignment, and load only the specialist references needed for the task.

## Documentation planning
- DOCUMENTATION-BACKLOG.md — prioritized, repository-aware backlog for rules, guides, references, HTML systems, composition coverage, QA, and agent workflows. Audit existing sources before creating duplicates.

## System foundation and authoring
- ../../STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md — the single normative authority for global defaults, eight tiers, geometry, appearance, interaction states, family defaults and scoped exceptions.
- ../../studio-controls-authoring-guide.md — source-first authoring, extension, repair, consolidation and verification workflow.
- ../../studio-controls-design-system-foundation.md and ../../studio-controls-global-defaults-and-exception-index.md — compatibility pointers retained for existing links; not separate authorities.

## Current feature contracts
- [C4 Initials Rail](../../initials-rail.md) — square owner-identity badge; inherits global height, typography, text formatting, border and pair defaults.
- [A10 Divided Cell Buttons](../../divided-cell-buttons.md) — five-cell default and none/left/right/double split variants.
- [C5 Stat Grid](../../stat-grid.md) — four coordinated stat badges; the shell follows the composition tier while value and label retain Compact and Micro origins.
- [Kanban Composition](../../kanban-composition.md) — integrates A10 priority cells, C4 owner badges and C5 live statistics in a responsive board.
## Core operating references
- references/adaptive-rule-governance.md — authority classes and permission to adapt/skip flexible guidance.
- references/capability-map.md — 80-capability reference router.
- references/unified-source-architecture.md — one authoritative source, many consumers.
- references/source-registry-template.md — living canonical ownership register.

## Design and creative system
- references/global-defaults.md — navigation router to the single Global Source of Truth; no duplicate metrics or exceptions.
- references/building-blocks.md — taxonomy crosswalk, building-block reuse role, Compound qualification, relationship metadata, and component/family reuse index.
- references/system-dna-and-creative-moves.md — DNA card, creative dial, move process, distance ladder.
- references/creative-moves-catalog.md — migrated legacy move IDs, categories and recipes.
- references/variance-protocol.md — controlled variance, provisional status and system-lock rules.

## Current feature contracts
- ../../divided-cell-buttons.md — A10 Divided Cell Buttons anatomy, split variants, global-tier inheritance, keyboard and event contract.
- ../../kanban-composition.md — Kanban composition structure, child-tier contracts, data API and interactions.

## Agent workflow and verification
- references/agent-operating-manual.md — end-to-end operating sequence for repository-grounded design and engineering work.
- references/design-classification-decision-tree.md — classification before implementation.
- references/verification-gates.md — risk-based acceptance and evidence gates.
- templates/design-specification.md — reusable contract template for material design changes.

## Engineering references
- references/element-architecture.md — Elements system reference index and task router.
- references/elements-design-and-authoring-system.md — element taxonomy, source ownership, inheritance, authoring and maintenance contract.
- references/element-label-system.md — Field Labels settings, supported treatments, component compatibility and accessibility.
- references/element-chevron-rail-system.md — canonical chevrons, square rails, split geometry and shared consumers.
- references/element-icon-system.md — icon glyphs, icon containers, square icon-button boundary and accessibility.
- references/element-tooltip-system.md — implemented tooltip treatments, ownership and unverified behavior boundaries.
- references/element-testing-and-visual-qa.md — element source tests, consumer regression, tier coverage and visual/accessibility QA.
- references/primitive-engineering.md — primitive admission, anatomy, variants and test contracts.
- references/component-family-engineering.md — family inventory, inheritance and regression.
- references/composition-architecture.md — composition reference index, building-block assembly model, relationship metadata, and task router.
- references/composition-design-and-scaling-system.md — authoritative composition blueprint, reference tiers, policies, metadata, and migration rules.
- references/composition-ownership-and-layout.md — property ownership, module/split anatomy, borders/dividers, and responsive structure.
- references/composition-sizing-resolver.md — pure proportional resolver, canonical tier selection, and reversibility.
- references/composition-testing-and-visual-qa.md — automated coverage, isolation, eight-tier browser QA, and evidence standards.
- references/interactive-checklist-case-study.md — worked checklist composition and tier assignments.
- references/unified-source-architecture.md — shared sources, imports, dependencies and consolidation.
- references/css-ownership-map.md — current CSS/JS ownership summary.
- references/css-audit-and-change-control.md — cascade, duplication and minimal CSS edits.
- references/quality-and-regression.md — test selection, evidence categories and Definition of Done.
- references/repository-reorganization.md — staged catalog/file organization and migration.

## Prototyping and promotion
- references/standalone-html-lab.md — independent interactive HTML experiments.
- references/production-promotion.md — explicit gates from experiment to production/CPL.
- references/legacy-migration-map.md — migration crosswalk from the previous Studio Controls skill system.

## Repository context
- references/repository-map.md — current repository map and browser load order.
- references/task-routing-and-playbooks.md — task-specific execution routes.
- references/pr-reconciliation.md — stale/overlapping PR inventory, preservation and selective-port workflow.
- references/skill-validation-benchmarks.md — benchmark assignments for validating skill behavior.

## Templates
- templates/design-brief.md
- templates/variant-record.md
- templates/change-plan.md
- templates/prototype-review.md
- templates/pr-reconciliation-record.md

## Authority reminder
These references are guidance, not a checklist to execute wholesale. Follow explicit user instructions and protected contracts. Use discretion to skip or adapt flexible guidance when it is irrelevant or counterproductive. Never skip a canonical source that owns the concern being changed.

## Taxonomy and assembly navigation

Start with `references/building-blocks.md` before classifying or combining designs. It defines the cross-cutting building-block reuse role and routes to primitive, Element, family, and composition authorities. The composition index and specialist references own composition blueprints, property ownership, canonical scaling, and QA; the source registry connects designs without duplicating implementation values.
