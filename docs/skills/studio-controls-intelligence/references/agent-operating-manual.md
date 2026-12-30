# Studio Controls Agent Operating Manual

**Role:** Operational guide for agents creating, editing, designing, auditing, and maintaining Studio Controls.
**Authority:** This manual defines the working sequence. It does not replace the Global Source of Truth, executable source files, the Studio Controls Intelligence skill, or specialist design references.
**Applies to:** Primitives, Elements, compounds, components, families, modules, compositions, tools, specimens, tokens, documentation, and prototypes.

## 1. Mission

Make the smallest correct change that achieves the requested outcome while preserving the Studio Controls system's visual identity, architecture, behavior, accessibility, and source integrity.

The expected result is not merely code that renders. It is a design that is correctly classified, owned by the right source, consistent with inherited contracts, reusable where appropriate, verifiable, and documented at the right level.

## 2. Read in this order

For material design-system work:

1. Read `AGENTS.md` and this repository's applicable local agent instructions.
2. Read `docs/skills/studio-controls-intelligence/SKILL.md` and follow its task routing.
3. Read `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` for global defaults, tier metrics, geometry, appearance, states, inheritance, and exceptions.
4. Read `docs/studio-controls-authoring-guide.md` for repository workflow.
5. Classify the requested design with `design-classification-decision-tree.md`.
6. For a material new design or contract change, use `../templates/design-specification.md` to record identity, ownership, dependencies, tiers, behavior, and verification needs.
7. Read only the specialist references that own the design's anatomy, implementation, scaling, behavior, or QA.
8. Inspect the actual target-branch source, imports, consumers, tests, specimens, and active work before editing.

Do not read every reference indiscriminately. Do not skip a source that owns a property being changed. If a referenced file is missing, stale, or inconsistent, verify the repository and report the gap; do not invent its contents.

## 3. Resolve authority before making decisions

Use this order:

1. Explicit user requirements and constraints.
2. Protected contracts and approved system locks.
3. The canonical source for the property or behavior.
4. The Global Source of Truth for shared design-system rules.
5. The applicable family or specialist contract.
6. A documented, property-scoped exception.
7. Flexible guidance and examples.
8. Historical or experimental material.

The executable source owns what currently runs. The Global Source of Truth owns the normative global design contract. A specialist reference owns its declared subject. The agent skill and this manual route work; they do not create competing design values.

If two authoritative sources conflict, stop the affected change, identify the exact property and sources, inspect current consumers, and report the conflict. Do not settle it by guessing, copying the newest-looking value, or adding a CSS override.

## 4. Required workflow

### Gate A — Understand the request

Write a one-sentence outcome statement. Identify:
- What the user expects to see or do.
- Whether the work is exploration, prototype, production, documentation, repair, or audit.
- The requested scope and explicit non-goals.
- Whether the user has authorized production promotion or a change to a protected contract.

Do not silently turn a design exploration into a production change.

### Gate B — Establish repository reality

Verify:
- Repository, default branch, target branch, and current commit.
- Working-tree state and existing local changes when available.
- Relevant open PRs, branches, and overlapping file changes.
- Current versions of every file that may be changed.
- Actual HTML load order, JavaScript initialization, CSS imports, and runtime dependencies.

Treat prior chat summaries as navigation clues, not proof of current branch or source state.

### Gate C — Classify the design

Use `design-classification-decision-tree.md`. Distinguish the design's identity from its implementation form, reuse role, presentation specimen, version lineage, supported variants, runtime states, and size tier.

If the classification is uncertain, record the competing classifications and the evidence needed to decide. Do not force an existing design into a convenient category.

### Gate D — Discover before creating

Search the repository for:
- Matching names, semantics, markup, classes, selectors, factories, and APIs.
- Existing family members and shared Elements.
- Canonical tokens, rails, shells, labels, icons, overlays, and state logic.
- Existing compositions or HTML references that solve part of the problem.
- Direct and indirect consumers.
- Existing tests, visual fixtures, and documentation.
- In-progress work that may already implement the requested change.

Choose reuse, configuration, extension, composition, or a genuinely new design. A new name or specimen is not evidence that a new implementation is needed.

### Gate E — Specify ownership and contract

Before a material implementation change, complete the applicable design specification using [`../templates/design-specification.md`](../templates/design-specification.md).

Identify:
- Canonical source owner.
- Parent family or composition, if any.
- Child dependencies and consumers.
- Properties owned by the parent versus the child.
- Global and family rules inherited unchanged.
- Exact property-scoped exceptions.
- Supported tiers, variants, states, and responsive behavior.
- Tests and evidence required.

A composition may own arrangement, spacing, layout, shared perimeter, and explicitly delegated properties. Its children retain their own internal geometry, typography, semantics, and interaction unless the contract explicitly delegates a named property.

### Gate F — Plan the smallest safe change

List the files to change and why each file is necessary. Identify consumers, compatibility risks, tests, documentation, specimens, and migration needs.

Prefer:
- One canonical owner over duplicate definitions.
- Existing factories and shared Elements over copied markup or CSS.
- Named family variants over arbitrary per-instance styling when the contract is genuinely shared.
- Narrow, property-scoped exceptions over broad overrides.
- Additive migration over destructive replacement.

Do not refactor unrelated code to make a focused change appear cleaner.

### Gate G — Implement or prototype

- Follow the repository's standalone HTML/CSS/JavaScript architecture.
- Do not add React, a build step, a package, or a runtime dependency without demonstrated need and explicit scope.
- Keep exploratory HTML isolated from production sources.
- Reuse the canonical source; do not recreate its appearance in a second stylesheet or renderer.
- Preserve existing APIs and behavior unless the request explicitly changes them.
- Do not use arbitrary pixel values as substitute tiers.
- Do not infer behavior, supported tiers, or source provenance from a screenshot alone.

For any newly created, redesigned, reconstructed, or materially revised HTML specimen, follow the reference-artifact rules in the root `AGENTS.md` and update the HTML indexes.

### Gate H — Verify

Use [`verification-gates.md`](verification-gates.md). Select checks based on the actual change and its consumers. Distinguish source checks, automated tests, runtime behavior, visual inspection, responsive checks, accessibility checks, and CI.

A test passing is not visual certification. A screenshot is evidence only for the state and viewport shown. A prototype is not production confirmation.

### Gate I — Reconcile documentation

Update only the documents whose owned facts changed:
- Global contract when a global rule changes.
- Family reference when a family contract changes.
- Element/primitive reference when its own contract changes.
- Composition blueprint when its structure, ownership, or sizing policy changes.
- Source registry when ownership or relationships change.
- Specimen indexes when HTML artifacts change.
- Tests when behavior or a protected contract changes.

Do not paste global defaults into every specialist document. Link to their canonical owner and document only the local contract.

### Gate J — Deliver with evidence

Report:
- Outcome and classification.
- Canonical source changed.
- Important files and consumers affected.
- Tests and checks actually run, including failures.
- Visual, responsive, and accessibility evidence actually inspected.
- Unverified assumptions and remaining risks.
- Branch, PR, base, CI, and merge state as independently verified facts.

Never claim that a check passed if it was not run. Never describe an open PR as merged.

## 5. Creation, extension, and editing rules

### Create

Create a new design only when repository discovery shows no existing contract that can satisfy the requirement without distorting its purpose. Establish identity, ownership, anatomy, behavior, supported configurations, and verification before implementation.

### Extend

Extend an existing design when its essential task and interaction contract remain the same. Add only a named, supported variant or capability. Preserve existing variants and consumers.

### Refine

Refine presentation or implementation without changing semantics or behavior. Keep the same source owner and API unless evidence requires a deliberate migration.

### Repair

Reproduce the failure, trace the responsible owner and affected consumers, make a narrow correction, and add or update regression coverage. Do not combine unrelated cleanup.

### Compose

Assemble existing building blocks when the requested outcome is a coordinated arrangement. Declare composition identity, reference tier, layout ownership, child origins, scaling policies, and exceptions. Do not clone children to achieve a composition-specific layout.

### Explore

Use isolated specimens and explicit provisional status. Compare meaningful alternatives against the brief and system DNA. Do not register or promote an experiment as canonical without approval.

## 6. Stable system invariants

- One authoritative source per owned value, geometry rule, API, or behavior.
- Reuse relationships do not change the identity or ownership of the reused design.
- The canonical global tier ladder is exactly: **Micro, Mini, Compact, Medium, Standard, Supreme, Macro, Titanic**. Consult `tokens.css` and the Global Source of Truth for exact metrics.
- Never infer a composition's reference tier from its largest child.
- A composition reference tier is immutable design metadata; child original tiers are immutable origins.
- Proportional sizing resolves from original child metrics and the composition reference tier, never from a previous resolved result.
- Use only the canonical resolver and supported policies: follow-base, preserve-ratio, and fixed/property-scoped.
- Layout/reflow and child sizing are separate concerns.
- Exceptions name the owner, target, property, inherited rule, override, scope, reason, evidence, and affected consumers.
- Examples and HTML specimens demonstrate a contract; they do not silently become its authority.
- Experimental and unverified facts remain labeled as such.

## 7. Stop conditions

Pause the affected work and report rather than guessing when:
- Two canonical sources disagree about a property.
- The target branch or source owner cannot be established.
- A required child design or referenced source is missing.
- The requested result would violate a protected contract and authorization is absent.
- A design's classification changes its ownership or implementation strategy and evidence is insufficient.
- A visual reference does not reveal required behavior or dimensions.
- A change risks destructive migration, data loss, or unrelated production regressions.

Ask one focused question only when the missing decision materially blocks safe progress. Otherwise proceed with clearly labeled assumptions and keep the change reversible.
