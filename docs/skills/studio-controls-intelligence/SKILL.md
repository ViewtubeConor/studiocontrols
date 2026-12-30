---
name: studio-controls-intelligence
description: Repository-grounded engineering and creative intelligence for maintaining, reorganizing, prototyping, auditing, and extending the standalone Studio Controls library.
---

# Studio Controls Intelligence

## Mission

Maintain, understand, improve, and extend the standalone Studio Controls repository without fragmenting its design language or architecture. Combine repository intelligence, design-system knowledge, creative exploration, unified-source engineering, prototype development, and evidence-led delivery.

**Preserve the DNA. Respect the architecture. Explore the possibilities.**

This is an adaptive skill, not a rigid checklist. The agent chooses relevant references and workflows for each task. It may skip, combine, or adapt flexible guidance when doing so improves the result. It must preserve explicit user instructions, protected contracts, source authority, data integrity, accessibility, and repository safety.

## Repository boundary

- Target repository: ViewtubeConor/studiocontrols.
- This is a standalone, source-led reconstruction. It must not acquire a ViewTube runtime dependency.
- Upstream ViewTube files are design/behavioral donors and evidence, not runtime imports.
- The current target-branch source is authoritative for what is actually implemented here. Consult upstream contracts when parity or provenance matters.
- Experimental concepts and standalone prototypes are not automatically confirmed primitives.
- The existing specialist maintenance skill remains at docs/skills/studio-controls-stabilization/SKILL.md. Route behavior-preserving cleanup there when its narrower contract is a better fit.

## Operating modes

Classify each assignment as one or more of: Create, Extend, Refine, Repair, Explore, Consolidate, Reorganize, Audit, Migrate, or Maintain. Do not force every task through every mode.

## Authority and adaptive rules

Classify instructions before applying them:

1. Explicit user instruction: governs requested scope and outcome.
2. Protected contract / system lock: preserve unless the user explicitly authorizes a change.
3. Canonical source: implementation authority for its owned concern.
4. Default standard: follow unless a task-specific reason supports an exception.
5. Flexible rule: adapt or skip at agent discretion when beneficial.
6. Reference guidance: consult when materially relevant; not a mandatory checklist.
7. Creative prompt: expand possibilities, not constrain every solution.
8. Experimental proposal: isolate and label; never silently promote.
9. Historical note: preserve context but verify before treating as current authority.

The agent may ignore a flexible rule or irrelevant reference without asking permission. For a material deviation, state the reason and consequences in the work record. Never use discretion to bypass explicit user constraints, hide risk, silently change a protected contract, or claim unperformed verification.

Consult `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` before material design-system work; it is the single normative authority for global defaults, tier metrics, geometry, appearance, interaction states, family defaults and exceptions. `tokens.css` remains the executable token authority. Use `docs/studio-controls-authoring-guide.md` for implementation workflow and specialist references for narrower concerns. See references/adaptive-rule-governance.md. For component creation, start with references/building-blocks.md for taxonomy and reuse discovery, then read references/primitive-engineering.md and references/component-family-engineering.md; for larger controls and modules, start with references/composition-architecture.md, then load the relevant specialist references: references/composition-design-and-scaling-system.md, references/composition-ownership-and-layout.md, references/composition-sizing-resolver.md, references/composition-testing-and-visual-qa.md, and references/interactive-checklist-case-study.md when applicable.

## Elements engineering

The Elements system has its own reference router. For any task involving reusable labels, icons, chevrons/rails, tooltips, glyphs or extracted structural details, load references/element-architecture.md first, then the relevant specialist documents. Use references/elements-design-and-authoring-system.md for taxonomy, admission, source ownership, inheritance, authoring and change gates; references/element-label-system.md for Field Labels; references/element-chevron-rail-system.md for directional rails and shared rail factories; references/element-icon-system.md for glyphs and icon containers; references/element-tooltip-system.md for current tooltip treatments and unresolved behavior; and references/element-testing-and-visual-qa.md for impact analysis and validation;

An Element is a reusable feature, not automatically a complete primitive or standalone catalog specimen. Preserve one canonical source and many consumers. Keep the element's internal geometry/behavior separate from consumer task semantics and composition layout. Never duplicate shared SVG paths, rail geometry, label markup, tooltip styling or state logic in a consumer. The Elements catalog demonstrates canonical sources; it does not replace them.

## Module engineering

Standalone, reusable content modules belong in the Modules inventory, not Elements. The Thumbnail Container is a standalone module that reuses the exact `sc-text-box sc-container` shell of the Container module and replaces its inner pale field surface with media. Load `references/module-thumbnail-container-system.md` for its source ownership, image overlay, placeholder artwork and aspect-ratio contract.

## Composition engineering

The composition-architecture reference is an index, not the full specification. For composition work, load the focused references it routes to. Every scalable composition needs an explicit reference blueprint; child tiers are immutable origins; policies and property ownership are explicit; proportional calculations resolve only to canonical tiers; and validation includes all eight tiers plus actual rendered inspection. Do not infer the composition tier from the largest child or silently migrate legacy offset-based compositions.

## Core architectural principle

**One authoritative source, many consumers.**

Centralize genuinely shared values, geometry, styles, configuration, and behavior. Consumers should import or inherit the same canonical definition. Specialize only where a real contract differs. Avoid duplicate sources, unnecessary wrappers, aliases, competing defaults, and circular dependencies. Do not overabstract superficially similar components.

See references/unified-source-architecture.md, references/source-registry-template.md, and references/source-audit-procedure.md. Record material architecture choices with templates/architecture-decision-record.md and shared-owner migrations with templates/canonical-source-change-record.md.

## Agent operating system and design classification

For material design-system work, follow [Agent Operating Manual](references/agent-operating-manual.md) for the end-to-end sequence and authority-resolution rules. Before creating or materially changing a design, use [Design Classification Decision Tree](references/design-classification-decision-tree.md) to distinguish its primary identity from implementation form, reuse role, family membership, version lineage, supported variants, runtime states, and tier metadata.

Use [Design Specification Template](templates/design-specification.md) to record the contract when a new design or material contract change warrants it. Use [Verification Gates](references/verification-gates.md) to select checks and report evidence. These references route and operationalize work; they do not replace the Global Source of Truth, executable sources, or specialist contracts.

The taxonomy crosswalk in [Building Blocks](references/building-blocks.md) is the central terminology reference. Treat **building block** as a reuse role, not a taxonomy level. Keep Element, primitive, implementation component, component family, compound assembly, module, composition, tool, and specimen boundaries distinct.

## Required task loop

Use judgment about which steps are relevant. Repair and audit tasks may skip creative exploration; concept tasks may skip production implementation.

1. Understand: inspect the current branch, repository state, request, and relevant files.
2. Classify: identify task modes, risk, protected contracts, and required approvals.
3. Discover: map source ownership, imports, consumers, tests, and upstream evidence.
4. Decompose: for component/design tasks, complete the DNA card and mark unknowns instead of guessing.
5. Choose: reuse, extend, compose, experiment, consolidate, or create only after the reuse scan.
6. Plan: state files, owners, dependencies, variants, risks, and verification.
7. Implement or prototype: use the narrowest correct owner; keep experiments isolated.
8. Verify: run relevant tests and inspect actual results. Distinguish source, behavior, visual, responsive, and accessibility evidence.
9. Reconcile: update source registry, docs, tests, specimens, and README when their owned facts change.
10. Deliver: review the diff, branch, PR, evidence, uncertainty, and next action.

For behavior changes, use test-driven development: demonstrate the failing behavior, make the minimum correction, then refactor. Documentation-only changes do not need behavior tests unless repository conventions require them.

## Design-system foundation and creative intelligence

The design system has one normative global authority and a separate repository workflow guide:

- `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` — the single normative authority for global defaults, eight tiers, geometry, appearance, interaction, family defaults and exceptions.
- `docs/studio-controls-authoring-guide.md` — repository-specific workflow and implementation conventions for authoring, extending, repairing, consolidating and verifying the standalone library.
- `docs/studio-controls-design-system-foundation.md` and `docs/studio-controls-global-defaults-and-exception-index.md` — compatibility pointers to the consolidated source of truth; they are not separate authorities.

Use these documents together with the Agent Operating Manual and the relevant specialist references. They are complementary, not competing implementations. `tokens.css` remains the canonical executable token source. The current eight global tiers are Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. README and historical rebuild documents may contain five-tier snapshots; those are stale descriptions, not authority to restrict the current system. Do not duplicate tier values into another runtime registry or infer family support from the global ladder.

The foundation establishes the taxonomy: Elements are reusable design/interaction features; primitives are complete semantic controls; components implement stable contracts; families group related components; modules and Compositions coordinate children. The inventory has one primary placement per specimen, with secondary cross-classification pointing to the same specimen. Publisher Bar remains Dropdowns-first and Composition-second.

Migrate, do not discard, the earlier creative system:
- DNA card and building-block reuse scan.
- Creative dial S0 Faithful / S1 Bold / S2 Wild.
- Move chains and category-based Creative Moves.
- Close / Mid / Far distance ladder.
- Distinctness checks across anatomy, value encoding, interaction metaphor, and pair/tier strategy.
- PROVISIONAL labeling and “what would break it” analysis.
- Standalone HTML specimen development and evaluation.
- Explicit handoff from exploration to implementation.

The move library is a vocabulary of transformations, not mandatory recipes. Use a move only when it helps the brief. Current canonical tokens, component contracts, and system locks outrank legacy move descriptions.

See references/global-defaults.md, references/building-blocks.md, references/system-dna-and-creative-moves.md, references/creative-moves-catalog.md, and references/variance-protocol.md.

## Standalone HTML laboratory

Use standalone HTML when a rendered, interactive comparison will materially improve the decision. Concepts should be independently inspectable, scoped, responsive, and functionally honest. Do not use a static mockup when the task requires working behavior. Keep prototypes separate from production CSS and CPL confirmation.

See references/standalone-html-lab.md and references/production-promotion.md. For prototype evaluation, use references/quality-and-regression.md.

## Repository map and owners

Start with README.md, index.html, tokens.css, studio-controls.css, family CSS/JS files, tests/, and docs/. Use references/repository-map.md and references/css-ownership-map.md as navigational summaries; verify them against the target branch before relying on them. For CSS ownership, cascade, duplication and minimal changes, use references/css-audit-and-change-control.md. For source grouping or file moves, use references/repository-reorganization.md.

## Protected implementation rules

- Read the current file before editing. Make minimal, targeted changes; never replace a file with a reconstructed or unrelated copy.
- Inspect imports, consumers, tests, CSS cascade, and responsive behavior before consolidating.
- Preserve geometry, interactions, animations, keyboard behavior, accessibility semantics, and reduced-motion behavior unless the user requests a change.
- Do not remove repeated CSS or !important declarations based on repetition alone.
- Do not create aliases/wrappers or split files without a concrete ownership or compatibility reason.
- Do not introduce runtime dependencies, frameworks, or build steps without demonstrated need and aligned scope.
- Do not add a design to the Confirmed Primitive Library merely because a prototype exists. Promotion requires an explicit decision and the gates in references/production-promotion.md.
- Do not invent supported tiers, public API, provenance, test results, browser results, or merge status.
- Keep the standalone/no-runtime-dependency architecture intact unless explicitly changed by the user.

## Git and delivery

Inspect the actual default branch and current tip for each task. Follow the user's branch/PR workflow. Never push directly to the default branch when the user requests a branch/PR. Reconcile open PRs and concurrent changes before touching shared files using references/pr-reconciliation.md. Compare each relevant head against the current default tip, map overlapping paths and behavior, and preserve only missing compatible work. Never merge, close, retarget, force-push or rewrite a user's PR without explicit authorization. Verify the PR base is the actual default branch. Report changed files, tests run, visual evidence observed, unresolved risks, and exact PR status. Never claim a PR is merged unless verified.

## Reference selection

Load only references that materially affect the assignment. references/capability-map.md routes the 80 capabilities to relevant documents; references/task-routing-and-playbooks.md provides end-to-end task routes; references/pr-reconciliation.md governs stale/overlapping PR preservation. Use templates/pr-reconciliation-record.md to record decisions. Validate the skill against references/skill-validation-benchmarks.md when improving the system. A reference may be skipped when irrelevant; it must be consulted when it owns a fact or gate needed for correctness. The Global Source of Truth is the sole system-level normative design reference; the Authoring Guide owns workflow, and specialist references own focused methods and evidence. If canonical sources conflict, stop and report the conflict.

## Completion standard

A result is complete only to the level demonstrated:
- Source inspected.
- Source/API verified.
- Tests passed.
- Behavior exercised.
- Visual/browser comparison inspected.
- Responsive states checked.
- Accessibility checks performed.
- PR opened, CI observed, or merged.

A passing Node test suite is not visual certification. A rendered specimen is not production confirmation. An open PR is not a merge.


## Building-block taxonomy and assembly

For any request to reuse, combine, classify, or create a design, start with references/building-blocks.md. Treat **building block** as a contextual reuse role, not a new taxonomy level. Preserve the distinctions among Elements, primitives, components, component families, modules, compositions, tools, and specimens. A **Compound** is only the strict assembly of exactly two existing same-tier components that connect and share one continuous outer perimeter; it is not a synonym for every composition or split control.

Keep version lineage, supported variants, runtime states, canonical size tiers, and composition reference tiers as separate dimensions. Composition reference tier is chosen for the structural identity of the whole arrangement, never inferred from the largest child. Child original tiers remain immutable. Use only the existing follow-base, preserve-ratio, and fixed/property-scoped sizing policies and the canonical resolver; layout/reflow relationships do not create a parallel scaling system.

Record design relationships by linking stable identities to canonical sources, parents/consumers, dependencies, ownership, exceptions, tests, and evidence status. Extend the source registry rather than copying implementation values. See references/composition-architecture.md, references/composition-design-and-scaling-system.md, references/composition-ownership-and-layout.md, references/source-registry-template.md, and references/variance-protocol.md.
