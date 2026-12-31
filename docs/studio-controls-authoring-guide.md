# Studio Controls Authoring Guide

**Repository:** ViewtubeConor/studiocontrols  
**Applies to:** primitives, reusable elements, components, families, compositions, specimens, tokens and documentation  
**Status:** Active workflow  
**Last reviewed:** 2026-12-28

## 1. Purpose

Use this guide when creating, extending, refining, repairing, reorganizing or auditing Studio Controls. It describes how to work in this standalone HTML/CSS/JavaScript repository while preserving the established design language and canonical ownership.

This is not a ViewTube React authoring guide. Do not add React, TSX, a ViewTube runtime dependency, a build system or a runtime package merely to imitate the upstream implementation.

Read the [Global Source of Truth](./STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md) for the normative system contract, the [Global System Contract router](./skills/studio-controls-intelligence/references/global-defaults.md) for section navigation, and this guide for authoring workflow. The old Foundation and Defaults Index files are compatibility pointers, not parallel authorities.

## 2. Before editing

### 2.1 Establish the repository state

1. Confirm repository, current branch, default branch and working tree.
2. Inspect the current target-branch version of every file you may change.
3. Read README.md and index.html to understand the current library structure and stylesheet/script load order.
4. Inspect tokens.css before proposing any global size, color, typography, focus or geometry value.
5. Inspect the relevant factory/primitive, family stylesheet, consumers and tests.
6. Check active branches and pull requests for overlapping work before changing shared files.
7. Do not assume a branch name, implementation or PR status from an earlier session.

### 2.2 Classify the task

Select the applicable modes: Create, Extend, Refine, Repair, Explore, Consolidate, Reorganize, Audit, Migrate or Maintain.

Identify:
- The exact user-visible outcome.
- The smallest correct source owner.
- Existing components/elements that can be reused.
- Protected behavior and geometry.
- Whether the task changes behavior, appearance, documentation or architecture.
- Required approvals and verification evidence.

Do not force creative exploration into a bug fix. Do not implement an exploratory concept as a confirmed control without an explicit promotion decision.

## 3. Find before building

Search the complete relevant source surface before creating a new implementation.

Inspect:
- Existing factories and exported/global APIs.
- Existing DOM classes and data attributes.
- Existing CSS variables and family selectors.
- The main library specimen and its group placement.
- Shared Elements already used by other families.
- Tests and documentation for the family.
- Existing branches for compatible in-progress work.

Choose one of these outcomes:

| Finding | Action |
|---|---|
| Same semantic control already exists | Reuse it |
| Existing control is close and the behavior is the same | Extend its named variant |
| Several controls share a real visual/behavioral element | Extract or reuse the canonical Element |
| New anatomy or interaction is genuinely distinct | Add a named primitive/family |
| Multiple controls form a coordinated layout/workflow | Build a Composition from existing sources |
| Evidence is incomplete | Mark the design PROVISIONAL and investigate |

Do not create a new component solely to get a different color, tier or split arrangement if an existing supported setting already owns that difference.

## 4. Design contract before implementation

For a material new or changed design, create a concise DNA card before editing.

Record:
- Name and semantic purpose.
- Primitive, Element, family or Composition classification.
- Intended primary inventory group.
- Reference tier and supported tiers.
- Pair A/Pair B roles and any named color exception.
- Outer geometry, internal ratios and split anatomy.
- Typography and text-format behavior.
- Rest, hover, focus, selected, pressed, disabled and error states.
- Keyboard and accessibility behavior.
- Responsive behavior.
- Reduced-motion behavior.
- Existing source to reuse.
- What would break the design or make it visually indistinct.

For exploratory design, choose a creative distance:
- S0 Faithful: preserve the source design and behavior.
- S1 Bold: make a deliberate, bounded variation.
- S2 Wild: explore a materially different visual/interaction direction.

Creative Moves are optional tools, not mandatory recipes. Preserve the Studio DNA and label experiments PROVISIONAL until promoted.

## 5. Token and tier rules

- tokens.css owns global values and all eight tier definitions.
- Use only Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic.
- Do not add intermediate or arbitrary custom primitive tiers.
- Do not duplicate global values in family stylesheets.
- Use family-specific values only when the family contract genuinely differs; document the exception.
- Standard is the reference scale tier.
- Composition scaling must be opt-in and declared by the composition. Resolve children from recorded origin tiers to canonical tiers; never scale from the last resolved result.
- Keep tier support honest. A family may support fewer than eight tiers.
- A size change must not silently alter pair semantics, interaction meaning, alignment or component anatomy.

For composition work, state the composition's reference tier, child origin tiers, scaling policy, fixed exceptions and resolution rule. Interactive Checklist has a specific proportional policy: its module follows the global composition tier, while child input/checkbox tiers are selected to preserve the source proportions. Use the nearest appropriate canonical tier; never invent an intermediate checkbox size.

## 6. Elements, primitives and compositions

### Elements

Reuse the canonical rail, chevron, reset, field-label, side-label, tooltip, indicator, slider track/value, progress and overlay elements. An Element should have one implementation owner and multiple consumers.

### Primitives and families

A primitive owns its semantic control behavior. A family owns its actual supported variants and exceptions. Do not force every primitive into a universal split enum or universal state skin.

### Compositions

A composition owns arrangement, cross-component state, responsive behavior and child coordination. It consumes existing primitives and Elements; it does not clone them. Give it one primary library placement and use cross-classification metadata/links for secondary categories rather than duplicating specimens.

Publisher Bar is primarily a Dropdown because it is an anchored expandable menu, with a secondary Composition classification because it combines scheduling controls.

## 7. Canonical source ownership

Use the narrowest owner:

| Concern | Owner |
|---|---|
| Shared tokens and tier dimensions | tokens.css |
| Shared control shell and base control styles | studio-controls.css |
| Library page structure and asset order | index.html |
| Shared rail/chevron/reset elements | studio-rail-elements.js / studio-rail-elements.css |
| Family markup and interaction | The family's JavaScript module |
| Family-specific visual rules | The family's CSS file |
| Composition structure/state | The composition's JavaScript module |
| Composition-only layout | The composition's CSS file |
| Library card/grid arrangement | studio-component-grid.css and library-groups.css, where applicable |
| Regression contracts | tests/*.test.mjs |

Do not use a specimen stylesheet to redefine production-family geometry. A gallery may own grid, spacing and explanatory labels; it must not become a second control implementation.

Do not duplicate an Element's markup or CSS inside every consumer. Do not extract a shared abstraction merely because two selectors look similar: verify that their semantic contract, geometry, state and lifecycle are genuinely shared.

### 7.1 Shared boundaries in stacked and grid layouts

For any new or revised multi-row, multi-section, module or grid design, apply the [Shared Boundary Geometry Rule](./shared-boundary-geometry-rule.md). Each shared border/divider must contribute to the measured footprint exactly once; the outer container owns its perimeter. Use segmented button groups as the reference for stacked-row accounting, and apply the same principle to both axes of grids and to nested compositions. The specialist rule defines the geometry checks and the required eight-tier/regression review. The Global Source of Truth remains the normative authority for global geometry.

## 8. HTML, CSS and JavaScript implementation rules

### HTML and semantics

- Prefer native button, input, textarea, select, details/summary and appropriate semantic containers.
- Use labels associated with their controls.
- Expose checked/selected/expanded/disabled states through the appropriate ARIA or native state.
- Avoid nested interactive controls.
- Static badge/tag surfaces should not be made interactive without a real action contract.

### CSS

- Use existing tokens and shared Elements.
- Keep selectors scoped to their family.
- Preserve the existing CSS load order; index.html imports are part of the cascade contract.
- Inspect the winning declaration before consolidating repeated selectors.
- Avoid inline style values for reusable visual rules.
- Avoid new !important declarations and avoid deleting existing ones without proving the cascade outcome.
- Do not create late overrides as a substitute for correcting ownership.
- Keep responsive and reduced-motion rules near the family that owns them.
- Preserve focus visibility and overflow needed by outlines, badges and supported effects.

### JavaScript

- Keep one canonical factory/initializer for each control family.
- Separate state transitions from specimen layout where that improves clarity.
- Preserve native keyboard behavior, pointer interactions, controlled/uncontrolled contracts and event callbacks.
- Avoid duplicate initialization and event listeners.
- Keep shared behavior in the canonical Element/factory rather than copying handlers.
- Respect prefers-reduced-motion and clean up listeners/observers when lifecycle requires it.

## 9. Field label authoring

Field labels are reusable Elements configured by the field family, not unrelated controls that happen to sit beside fields.

- Text areas, text boxes and containers may support floating, fixed and side-label placements where the family implementation provides them.
- Single-row input and button components do not support side labels where the anatomy cannot accommodate a vertical label rail.
- Keep the settings UI configuration-led: use a compact selector/settings menu to choose supported component type, split arrangement and label placement rather than stacking every possible label specimen as a permanent display.
- A labeled double-side toggle may expose component type on the left and split arrangement on the right, with supported values only.
- Never show an option that the selected component cannot support.
- Side-label treatments are named family variants. The current side-label stylesheet includes the colored L7 SPINE and black L24 EDGE TAPE treatments; preserve their explicit color/geometry contracts.
- A field label must not change the field's own typography, editable alignment, focus behavior or sizing unless its contract explicitly owns that property.

## 10. Verification

For any behavior change, use test-driven development:

1. Add or identify a regression test that demonstrates the expected behavior.
2. Confirm the test fails for the intended reason.
3. Make the smallest implementation change.
4. Run the focused test.
5. Run the complete npm test suite.
6. Inspect the rendered result at relevant tiers and states.
7. Check narrow and wide layouts, keyboard paths and reduced motion.
8. Review the diff for duplicate sources, accidental cascade changes and unrelated edits.

For documentation-only changes, run relevant documentation/link or source-contract tests if the repository provides them. Do not claim visual or behavior verification that was not performed.

Report separately:
- Source inspected.
- Tests run and results.
- Behavior exercised.
- Visual states inspected.
- Responsive/accessibility evidence.
- Remaining drift or uncertainty.

## 11. Standalone specimen workflow

Use a standalone specimen when visual comparison or interaction is necessary to resolve a design question.

A useful specimen should:
- Be rendered from the actual candidate source or a clearly isolated prototype.
- Expose the relevant tiers, variants, pair settings and states.
- Include real interactions when interaction is part of the decision.
- Work at wide and narrow widths.
- Respect reduced motion.
- Clearly distinguish confirmed production components from provisional concepts.
- Avoid copying the production component into a second implementation.

Promotion to the Confirmed Primitive Library requires source ownership, API/behavior review, regression coverage, specimen provenance and explicit approval. A screenshot or successful prototype alone is not promotion.

## 12. Git and delivery

- Work on a task-specific branch.
- Target the repository's actual default branch.
- Reconcile overlapping branches and PRs before editing shared files.
- Do not push directly to the default branch when the task workflow calls for a PR.
- Do not merge, close, retarget or rewrite existing PRs without explicit approval.
- Do not claim a PR is open, mergeable, merged or passing CI without checking current GitHub state.
- Keep commits scoped and messages descriptive.
- Review the final diff and ensure only requested files changed.

A complete delivery states:
1. What changed.
2. Which files changed.
3. Which source contracts were used.
4. Tests and verification performed.
5. Known limitations or unresolved conflicts.
6. Branch and PR status.

## Related documents

- docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md
- docs/shared-boundary-geometry-rule.md
- docs/skills/studio-controls-intelligence/references/global-defaults.md
- docs/skills/studio-controls-intelligence/references/building-blocks.md
- docs/skills/studio-controls-intelligence/references/agent-operating-manual.md
- docs/skills/studio-controls-intelligence/references/verification-gates.md
- docs/skills/studio-controls-intelligence/SKILL.md
- docs/skills/studio-controls-stabilization/SKILL.md
- docs/interactive-checklist-composition.md

## 13. Taxonomy, building blocks and assembly

Before creating or combining a design, use `docs/skills/studio-controls-intelligence/references/building-blocks.md` as the taxonomy and reuse crosswalk. **Building block** is a reuse role, not an additional taxonomy level. Preserve the distinct roles of Elements, primitives, components, component families, modules, compositions, task-oriented tools, and inspection specimens.

Use the narrowest existing contract:
- **Element:** recurring reusable feature intended for use inside larger controls or layouts; not a complete task-oriented control.
- **Primitive:** complete semantic control with its own task, value/state, interaction, and accessibility contract.
- **Component:** stable implementation/API for a design contract; it is not automatically a separate taxonomy level.
- **Component family:** related controls sharing task, interaction, anatomy, or canonical source ownership.
- **Module:** reusable functional grouping with a module-level contract.
- **Composition:** two or more building blocks arranged/orchestrated into an intentional design; child tiers may differ.
- **Compound:** only the strict assembly pattern of exactly two existing same-tier components, directly connected and sharing one continuous outer perimeter. Preserve both component contracts and give the shared perimeter/seam one owner.
- **Tool:** a task-oriented user experience, usually assembled from modules and compositions.
- **Specimen:** an inspection artifact, not a production design or API by itself.

Keep **version** (redesign lineage), **variant** (supported configuration), **state** (runtime condition), **tier** (canonical size assignment), and **composition reference tier** (structural baseline of the complete arrangement) separate.

Choose a composition reference tier from the composition's structural identity, never from its largest child. Child original tiers remain immutable. Use only the existing opt-in sizing policies and canonical resolver; layout/reflow relationships do not create another scaling engine.

Record reuse relationships by linking stable design identities to canonical sources, parents/consumers, dependencies, ownership, exceptions, tests, and evidence. Extend the existing source registry rather than duplicating API, token, CSS, or resolver values. The Intelligence references own the detailed crosswalk and composition-specific rules.

## 14. Agent operating route

For the complete inspect → classify → discover → specify → plan → implement → verify → reconcile → deliver sequence, follow `docs/skills/studio-controls-intelligence/references/agent-operating-manual.md`. Use the classification decision tree, design specification template, and verification gates linked from the Intelligence README. This guide remains the repository authoring reference; it does not replace the global contract or specialist implementation rules.
