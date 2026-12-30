# Studio Controls Intelligence — Documentation Backlog

**Purpose:** Maintain a prioritized, repository-aware plan for completing the Studio Controls design-system documentation, reference library, standalone HTML systems, and agent operating knowledge.

This backlog is a planning document, not a claim that every listed system is missing or that every proposed feature already exists. Before creating a document, inspect the current repository and linked sources. Reuse, extend, consolidate, or replace existing material rather than creating competing authorities.

## 1. Completion rules

1. **Audit before authoring.** Search the repository, branches, merged PRs, existing HTML references, and canonical implementation before declaring a document missing.
2. **One normative authority per concern.** A document may summarize or route to an authority, but must not redefine its rules.
3. **Separate rules, guides, and references.**
   - Rules specify mandatory contracts and invariants.
   - Guides explain how to use, create, edit, and maintain a system.
   - References provide source maps, verified examples, tables, and interactive HTML specimens.
4. **Ground documentation in the implementation.** Distinguish implemented and verified, documented but not verified, planned, and deprecated.
5. **Use the canonical eight-tier system.** Do not introduce competing tier tables or undocumented dimensions.
6. **HTML is a reference surface, not a second design system.** Reuse canonical tokens and component behavior where possible; clearly label isolated prototypes.
7. **Update the indexes and skill routes.** A new specialist reference is incomplete until the Intelligence README and relevant task routes point to it.
8. **Prefer focused documents.** Avoid giant catch-all manuals and duplicate per-component documents when one family guide plus a verified catalog is clearer.
9. **Keep evidence honest.** Do not claim browser, responsive, accessibility, or regression verification unless it was actually performed.
10. **Close the loop.** Each completed item should have an owner/source, links, validation evidence, and a review date or commit reference.

## 2. Status vocabulary

Use these labels when tracking each item:

- **Existing — verify:** A likely reference already exists; inspect completeness and accuracy before changing it.
- **Extend:** An existing document covers the topic but needs a defined addition.
- **Create:** No suitable document or asset has been found after repository inspection.
- **Consolidate:** Multiple documents overlap and should be reconciled into one authority plus pointers.
- **HTML asset:** A standalone, interactive visual reference is required or materially useful.
- **Conditional:** Create only if the feature/family exists or is approved for implementation.

Do not mark an item complete merely because a file exists. Completion means its content is accurate, linked, source-grounded, and validated to the level it claims.

## 3. Existing foundation to preserve and audit

The Intelligence System already indexes substantial foundation material. Treat these as existing references to verify and improve, not automatic new-document requests:

| Existing reference | Role |
|---|---|
| `STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` | Normative global defaults, tiers, geometry, states, family defaults, and exceptions |
| `studio-controls-authoring-guide.md` | Source-first authoring and maintenance workflow |
| `references/agent-operating-manual.md` | Required end-to-end agent workflow and authority resolution |
| `references/design-classification-decision-tree.md` | Classification boundaries and design routing |
| `templates/design-specification.md` | Reusable design-contract template |
| `references/verification-gates.md` | Observable acceptance and evidence-reporting gates |
| `references/adaptive-rule-governance.md` | Rule authority and adaptive guidance |
| `references/capability-map.md` | Capability routing |
| `references/unified-source-architecture.md` | Canonical sources and consumers |
| `references/source-registry-template.md` | Source ownership register |
| `references/global-defaults.md` | Navigation router to the Global Source of Truth and executable owners; no duplicate global values |
| `references/building-blocks.md` | Component and family reuse index |
| `references/system-dna-and-creative-moves.md` | System DNA and controlled creative direction |
| `references/creative-moves-catalog.md` | Creative move catalog |
| `references/variance-protocol.md` | Controlled variance and provisional status |
| `references/primitive-engineering.md` | Primitive admission, anatomy, variants, and tests |
| `references/component-family-engineering.md` | Family inventory, inheritance, and regression |
| `references/composition-architecture.md` and its specialist references | Composition architecture, sizing, ownership, resolver, QA, and checklist case study |
| `references/css-ownership-map.md` | CSS/JS ownership |
| `references/css-audit-and-change-control.md` | CSS cascade and change control |
| `references/quality-and-regression.md` | Quality and regression |
| `references/standalone-html-lab.md` | Standalone HTML experimentation |
| `references/production-promotion.md` | Prototype-to-production gates |
| `references/legacy-migration-map.md` | Previous skill-system migration |
| `references/repository-map.md` | Repository structure and load order |
| `references/task-routing-and-playbooks.md` | Task execution routes |
| `references/pr-reconciliation.md` | PR preservation and reconciliation |
| `references/skill-validation-benchmarks.md` | Skill behavior benchmarks |

**Audit action:** verify these files still exist on the current target branch, links resolve, referenced paths are current, and the rules agree with the actual implementation. Update rather than duplicate.

## 4. Prioritized documentation work

### P0 — Source-of-truth completeness and system contracts

These documents determine whether all later references can be trusted.

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P0.1 | Source-of-truth authority map | Extend existing global source-of-truth and source registry | Clear precedence for global rules, family defaults, scoped exceptions, elements, primitives, components, and compositions |
| P0.2 | Global defaults coverage matrix | Extend global defaults index | Every global concern maps to its canonical rule and source file |
| P0.3 | Eight-tier metrics and family metric registry | Extend canonical tier reference | All eight tiers are documented; family-specific measurements are distinguished from generic tier reference height |
| P0.4 | Exception registry | Create or extend approved exception index | Every exception has scope, rationale, owner, source, and affected properties |
| P0.5 | Color/pair and state reference | Extend existing global foundation where appropriate | Twelve-color pair system, tone behavior, focus/selection/error/disabled states are grounded in current tokens |
| P0.6 | Typography and text-formatting reference | Extend existing global foundation | Font, weight, casing, line-height, truncation, and text-format rules have canonical ownership |
| P0.7 | Geometry and split-control reference | Extend global geometry documentation | Shared dimensions, square rails, stroke/inset rules, dividers, and split variants are unambiguous |

**Do not create parallel global-defaults or size-tier specifications if the current source-of-truth document already owns those details.** Prefer a concise index and linked tables where possible.

### P1 — Elements system

Elements need a clear taxonomy and implementation contract, separate from full interactive primitives.

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P1.1 | Elements system overview and taxonomy | Extend `element-architecture.md` and `elements-design-and-authoring-system.md` | Reconcile existing taxonomy, source registry, and cross-links; do not create a competing overview or duplicate registry |
| P1.2 | Element authoring and change guide | Extend `elements-design-and-authoring-system.md` | Keep admission, reuse, variants, sizing, source ownership, accessibility, tests, and maintenance in the existing specialist authority |
| P1.3 | Element geometry and tier contract | Create or extend | Elements use canonical tier metrics and documented scoped exceptions |
| P1.4 | Field-label system reference | Extend existing label work | Floating, fixed, side, and inline label variants; compatibility by control type; spacing and alignment |
| P1.5 | Chevron rail reference | Create or extend | Up/down/left/right anatomy, divider rules, shared geometry, states, and usage |
| P1.6 | Icon and icon-container reference | Create or extend | Icon sizing, stroke, square containers, alignment, and button distinction |
| P1.7 | Tooltip reference | Conditional | Trigger, placement, delay, stacking, touch behavior, keyboard, and accessible description |
| P1.8 | Badge reference | Extend existing badge work | Square and split badge contracts, button geometry reuse, tones, and tier behavior |
| P1.9 | Tag and status-label reference | Create or extend | Tag vocabulary, tones, dimensions, text rules, and interaction variants |
| P1.10 | Feedback and overlay element reference | Conditional | Alerts, toasts, notices, popovers, modal/drawer surfaces, layering and dismissal contracts |

### P2 — Primitive and component-family coverage

Complete the specialist coverage without duplicating the primitive and family engineering authorities.

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P2.1 | Primitive inventory and source map | Extend `building-blocks.md` and `source-registry-template.md` | Each primitive has one canonical source, family, dependencies, test location, and linked parent/consumer relationships; building-block is a reuse role, not a taxonomy class |
| P2.2 | Primitive sizing and geometry catalog | Extend | Every primitive's tier behavior and geometry are sourced from canonical metrics |
| P2.3 | Buttons family reference | Create or extend | Standard, split, icon, and relevant special button variants documented |
| P2.4 | Text-fields family reference | Create or extend | Single-line inputs, textareas, textboxes, containers, and label compatibility |
| P2.5 | Dropdown family reference | Create or extend | Trigger, menu, option, placement, stacking, scrolling, and selection behavior |
| P2.6 | Number-controls family reference | Create or extend | Slider, numeric input, reset, increment/decrement, and family-specific dimensions |
| P2.7 | Switches/toggles family reference | Create or extend | Switches, word toggles, labeled and split toggles |
| P2.8 | Badges/tags family reference | Create or extend | Shared element dependencies and family-specific semantics |
| P2.9 | Modules family reference | Create or extend | Module headers, bodies, dividers, disclosure, nested modules, and split structures |
| P2.10 | Family variants and settings matrix | Create | One cross-family index of available variants, settings, tier support, and exceptions |

Each family guide should contain a short purpose statement, variant/settings matrix, canonical source paths, dependencies, default/exception rules, tier behavior, accessibility contract, examples, anti-patterns, and validation links.

### P3 — Standalone HTML reference system and assets

The HTML library should make the system inspectable and comparable. Build it in layers, using shared reference CSS/JS and canonical token exports rather than copying styles into each file.

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P3.1 | HTML reference system contract | Extend `standalone-html-lab.md` | Defines directory, naming, metadata, shared assets, versioning, and prototype status |
| P3.2 | HTML authoring and accessibility guide | Create | Semantic markup, keyboard use, responsive layout, reduced motion, labels, and no fake interactions |
| P3.3 | HTML-to-production comparison guide | Create | Defines visual/behavioral parity checks and evidence capture |
| P3.4 | Shared HTML reference foundation | HTML asset | Shared CSS tokens, typography, tier controls, navigation, and reusable specimen shell |
| P3.5 | Global foundation and eight-tier specimen | HTML asset | All eight tiers, global defaults, pair colors, typography, geometry, and states |
| P3.6 | Elements catalog | HTML asset | Element variants and tier/state comparisons |
| P3.7 | Primitives catalog | HTML asset | Canonical primitive examples and supported variants |
| P3.8 | Component-family catalog | HTML asset | Family examples and settings |
| P3.9 | Split-controls comparison | HTML asset | Split buttons, rails, badges, toggles, inputs, and geometry |
| P3.10 | Field-label settings specimen | HTML asset | Label styles and compatibility rules demonstrated interactively |
| P3.11 | Chevron and number-control specimens | HTML asset | Directional rails, slider, numeric control and tier behavior |
| P3.12 | Dropdown/menu specimen | HTML asset | Trigger widths, menu positioning, z-index, scroll, and selection states |
| P3.13 | Module/composition specimen | HTML asset | Module anatomy, nested structures, divider ownership, and responsive behavior |

Do not create every HTML asset before the shared foundation is approved. Each specimen should declare whether it is a production mirror, isolated experiment, or proposed design. It must not silently become a second implementation source.

### P4 — Composition catalog and application compositions

The composition sizing system and Interactive Checklist case study already exist. The next work is cataloging and documenting the other actual compositions.

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P4.1 | Composition inventory/catalog | Create | Lists compositions, reference tier, scaling policy, source, dependencies, maturity, and HTML specimen |
| P4.2 | Composition authoring guide | Create | Reuse-first assembly, ownership, metadata, sizing, state, accessibility, and responsive rules |
| P4.3 | Composition configuration contract | Create | Separates user-configurable settings from structural invariants |
| P4.4 | Composition interaction/state contract | Create | Parent/child actions, focus order, keyboard behavior, dynamic children, and state propagation |
| P4.5 | Vault composition guide | Conditional | Folder/project/tag model, grid/list behavior, filters, and grouping rules as implemented |
| P4.6 | Publisher Bar guide | Conditional | Day controls, time selection, dropdown anatomy, and exact trigger/menu behavior |
| P4.7 | Toolbox/sub-toolbox guide | Conditional | Hierarchy, navigation, nesting, and catalog interactions |
| P4.8 | Settings-menu composition guide | Conditional | Settings groups, selectors, side toggles, and control compatibility |
| P4.9 | Progress/status composition guide | Conditional | Progress indicator ownership, completion state, and reusable status patterns |
| P4.10 | Composition HTML index/specimens | HTML asset | Each approved composition links to an accurate interactive reference |

### P5 — CSS and implementation architecture

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P5.1 | CSS ownership and cascade map | Extend existing CSS ownership references | Token, element, primitive, family, composition, and page ownership clearly separated |
| P5.2 | Design token registry | Create or extend | Token name, value, purpose, source, consumers, and deprecation status |
| P5.3 | CSS duplication/override prevention | Extend CSS audit guide | Clear rules for duplicate declarations, specificity, `!important`, and corrective patches |
| P5.4 | Component dependency graph | Create | Shows source dependencies and impact radius for shared changes |
| P5.5 | Single-source import/load-order contract | Extend unified-source architecture | One canonical import path, dependency ordering, and no duplicate bundles |
| P5.6 | Legacy migration playbook | Extend migration map | Safe migration, compatibility, deprecation, rollback, and regression proof |
| P5.7 | Implementation patterns/anti-patterns | Create | Approved recipes and prohibited shortcuts with examples |

### P6 — Testing, visual QA, and regression

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P6.1 | Eight-tier visual coverage matrix | Create | Defines tier coverage per primitive, family, element, and composition |
| P6.2 | Global-default regression checklist | Create | Detects accidental shared geometry, color, typography, and state regressions |
| P6.3 | Family regression matrix | Extend | Related variants and dependent components are tested together |
| P6.4 | Composition integration test guide | Extend composition QA | Covers original tiers, selected tiers, reversibility, dynamic children, and isolation |
| P6.5 | HTML/reference versus production QA | Create | Checks design and behavior parity, with explicit evidence levels |
| P6.6 | Accessibility audit guide | Create or extend | Keyboard, focus, semantics, contrast, labels, touch targets, and reduced motion |
| P6.7 | Visual evidence protocol | Extend QA | Repeatable screenshots, viewport/tier metadata, before/after, and honest claims |
| P6.8 | Documentation integrity checks | Create | Detects broken links, missing source files, stale paths, and orphan references |

### P7 — Agent intelligence, workflows, and governance

| Item | Deliverable | Action | Acceptance criteria |
|---|---|---|---|
| P7.1 | Repository reconnaissance playbook | Extend task routing, PR reconciliation, and the Agent Operating Manual | Agent inspects branch, source files, dependencies, tests, current work, and design relationships before edits |
| P7.2 | Element editing playbook | Create | Safe edit workflow with impact analysis and verification |
| P7.3 | Primitive editing playbook | Extend primitive engineering | Safe primitive changes with family-wide regression |
| P7.4 | Family editing playbook | Create | Variant-level work with shared-source and dependency checks |
| P7.5 | Composition editing playbook | Extend composition routing and building-block crosswalk | Composition blueprint, child identity, ownership, sizing, state, parent/consumer relationships, and all-tier validation |
| P7.6 | HTML-to-production workflow | Extend promotion guide | Prototype, review, approve, implement, compare, test, and promote gates |
| P7.7 | Source-conflict resolution protocol | Create or extend adaptive governance | Resolves conflicts among user requirements, canonical docs, source, HTML, and legacy behavior |
| P7.8 | Design decision record template/process | Create or extend templates | Captures decision, alternatives, rationale, scope, source, and migration impact |
| P7.9 | Documentation maintenance contract | Create | Every system change updates affected references, indexes, examples, and tests |
| P7.10 | Skill benchmark expansion | Extend benchmarks | Exercises audits, edits, new designs, migrations, composition scaling, and HTML parity |

### P7 operating-system consolidation status

The shared agent operating layer is now present in this consolidation branch: `agent-operating-manual.md`, `design-classification-decision-tree.md`, `templates/design-specification.md`, and `verification-gates.md`. The Intelligence README and master skill route to these references. This establishes the common workflow and quality gates; it does not mark every specialist playbook or benchmark as complete. Element-, primitive-, family-, and composition-specific task depth remains governed by the specialist references and the remaining P7 backlog.

## 5. Recommended delivery sequence

Deliver in dependency order rather than writing every document in one batch.

1. **Audit existing foundation:** verify P0 references, canonical source paths, tier metrics, exceptions, and current implementation.
2. **Complete the elements taxonomy:** P1.1–P1.6 first, then conditional elements.
3. **Build the reusable HTML foundation:** P3.1–P3.5 before individual specimen pages.
4. **Complete primitive/family source maps:** P2.1–P2.10, reusing the HTML foundation.
5. **Catalog actual compositions:** P4.1–P4.4, then guides for compositions confirmed in the repository.
6. **Close CSS/dependency gaps:** P5, aligned with the canonical implementation.
7. **Establish coverage and evidence:** P6, then use it to validate the references and application.
8. **Complete agent workflows:** P7, incorporating lessons from real repository tasks and benchmark results.

## 6. Document template

Every substantial specialist document should use this structure where relevant:

1. Purpose and scope.
2. Status: implemented/verified, documented/unverified, planned, or deprecated.
3. Authority and related documents.
4. Terminology and system boundaries.
5. Mandatory rules and invariants.
6. Variants, settings, and tier behavior.
7. Canonical source files and dependency map.
8. Examples or HTML reference links.
9. Exceptions and rationale.
10. Accessibility and interaction requirements.
11. Testing and visual QA.
12. Common mistakes and anti-patterns.
13. Change/maintenance requirements.

Avoid empty sections when they do not apply. Never invent source paths, dimensions, behavior, or implementation status.

## 7. Backlog maintenance record

For each work item, track:

| Field | Meaning |
|---|---|
| ID | Stable backlog identifier, e.g. P1.4 |
| Status | Existing — verify, Extend, Create, Consolidate, HTML asset, or Conditional |
| Owner/source | Canonical implementation owner or responsible reference |
| Dependencies | Prerequisite documents, systems, or decisions |
| Output | Exact path(s) to create or update |
| Evidence | Tests, source inspection, browser inspection, or review |
| Last reviewed | Date/commit of last verification |
| Notes | Decisions, blockers, and follow-up work |

### Completion gate

A backlog item is complete only when:
- Repository inspection confirms the right scope and no duplicate authority was introduced.
- The document or HTML asset exists at its agreed path.
- Claims match the current implementation or are explicitly labeled as proposed.
- Relevant source links and cross-references work.
- The Intelligence README and applicable task routes are updated.
- Required tests/visual checks are recorded honestly.
- Any superseded document is reconciled, redirected, or removed through an explicit change.

**Operating instruction:** Treat this file as the living backlog. Update its status and paths as work lands. Do not generate the entire backlog mechanically; use it to plan coherent, reviewable batches.


## 9. Kanban reconstruction promotion — A10, C4, C5

Source: `reference-html/studio-controls-kanban-reconstruction.html` at `d808dab03bd29a203b180081e67e8774de31f946`.

| Priority | Design | Destination | Work |
|---|---|---|---|
| P1 | A10 Divided Cell Buttons | Buttons → Divided Cell Buttons | Merged via PR #439. This Kanban integration adds reusable delegated event binding so the control works outside its library specimen. |
| P1 | C4 Initials Rail | Badges | Merged via PR #443; five focused contract tests pass. Browser verification across all tiers remains open. |
| P1 | C5 Stat Grid | Badges | Merged via PR #447; four focused contract tests pass. Browser verification across all tiers remains open. |
| P1 | Kanban composition | Compositions | Implemented on `feat/kanban-composition-integrate-a10-c4-c5-2026-12-30`; focused tests and browser QA remain. |

A10 is merged via PR #439, C4 via PR #443, and C5 via PR #447. Their focused source-contract tests pass; browser review and eight-tier visual QA remain open. The Kanban integration branch reuses the public component APIs and must not be marked complete until its tests and runtime visual/interaction review pass.
