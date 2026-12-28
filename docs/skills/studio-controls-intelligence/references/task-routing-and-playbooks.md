# Task routing and execution playbooks

This file routes task classes to concise playbooks. It does not require every task to use every reference.

## Create a primitive
Read: docs/studio-controls-design-system-foundation.md, docs/studio-controls-authoring-guide.md, docs/studio-controls-global-defaults-and-exception-index.md, primitive-engineering.md, building-blocks.md, global-defaults.md, unified-source-architecture.md.
1. Define task, purpose, contract and states.
2. Search for existing primitive/variant/composition.
3. Identify canonical shared sources and family owner.
4. Decide reuse/configure/compose/extend/create.
5. Prototype if visual alternatives would materially help.
6. Specify API, anatomy, tier, keyboard, accessibility and responsive behavior.
7. Implement in the correct owner with tests.
8. Verify consumers and update docs/CPL only with authorization.

## Add a component variant
Read: primitive-engineering.md, component-family-engineering.md, variance-protocol.md.
1. Confirm the variant belongs to the existing component.
2. Define the variant axis and valid combinations.
3. Preserve the default and sibling variants.
4. Reuse canonical tokens, geometry and behaviors.
5. Test all affected variants and unsupported combinations.
6. Document the public variant contract.

## Create a module or nested composition
Read: docs/studio-controls-design-system-foundation.md, docs/studio-controls-authoring-guide.md, composition-architecture.md, composition-design-and-scaling-system.md, composition-ownership-and-layout.md, building-blocks.md, css-ownership-map.md.
1. Identify child primitives and composition responsibility.
2. Assign perimeter, divider and interaction ownership.
3. Define header/body/footer and open/closed states.
4. Verify no nested interactive controls or duplicate borders.
5. Check responsive width and long content.
6. Test keyboard, disclosure and reduced motion.

## Explore multiple creative concepts
Read: system-dna-and-creative-moves.md, creative-moves-catalog.md, variance-protocol.md, standalone-html-lab.md.
1. Build a DNA card and identify unknowns.
2. Choose creative dial and variance independently.
3. Select diverse lead/support moves.
4. Generate Close/Mid/Far concepts with distinct silhouettes and purposes.
5. Label CONFIRMED-PARTS, EXTENDED or PROVISIONAL accurately.
6. Build an interactive standalone HTML file when useful.
7. Compare strengths, failures and production cost.
8. Keep concepts isolated until the user chooses/promotion is authorized.

## Repair a CSS or layout regression
Read: css-ownership-map.md, css-audit-and-change-control.md, quality-and-regression.md; also use the stabilization skill when its narrow behavior-preserving scope fits.
1. Reproduce the failing state and inspect current branch.
2. Read current file and complete selector/cascade context.
3. Trace consumers, media queries and load order.
4. Identify the canonical owner and smallest repair.
5. Add or run a regression assertion.
6. Change only the required owner.
7. Verify sibling components, responsive states and final computed behavior.

## Run a source consistency audit
Read: source-audit-procedure.md, unified-source-architecture.md, css-audit-and-change-control.md.
1. Record branch and commit; define read-only scope.
2. Inventory tokens, CSS ownership, imports, shared behavior/configuration and docs.
3. Trace consumers and source order; distinguish duplicate candidates from intentional specialization.
4. Classify findings by evidence, confidence and severity.
5. Recommend the smallest safe next action; do not modify production during a read-only audit.

## Consolidate duplicated sources
Read: unified-source-architecture.md, css-audit-and-change-control.md, component-family-engineering.md.
1. Inventory definitions and consumers.
2. Classify repeated definitions as duplicate, cascade layer, specialization or unknown.
3. Select the authoritative source based on ownership and contract.
4. Plan migration and circular-dependency checks.
5. Update consumers before removing old definitions.
6. Test every consumer and update the canonical source registry.

## Reorganize the repository
Read: repository-map.md, repository-reorganization.md, unified-source-architecture.md.
1. Inspect default branch, current PRs, files, references and dependencies.
2. Propose a file-to-group taxonomy.
3. Reorganize page/catalog presentation first without moving files.
4. Validate taxonomy and group ownership.
5. Move one logical group per PR.
6. Update paths and test loading, parsing and behavior.

## Update CPL / confirmed catalog
Read: production-promotion.md, primitive-engineering.md, component-family-engineering.md.
1. Confirm the production component/export exists.
2. Verify direct import and real source provenance.
3. Ensure specimen is a representative, not a wrapper or duplicate implementation.
4. Check taxonomy, naming and duplicate coverage.
5. Require explicit user authorization.
6. Update catalog and run coverage/contract checks.

## Reconcile open or stale pull requests
Read: pr-reconciliation.md and templates/pr-reconciliation-record.md.
1. Verify the actual default branch and current tip.
2. Inventory relevant open PRs, base/head SHAs, changed paths, reviews and CI.
3. Compare every relevant head against today's default branch.
4. Build a shared-file and behavior overlap map.
5. Classify each PR as keep, rebase candidate, selective port, superseded, blocked or close candidate.
6. Inspect current source and complete relevant patches before preserving work.
7. Port only missing, compatible behavior to a new current-base branch when authorized.
8. Never merge, close, retarget, force-push or rewrite a PR without explicit authorization.
9. Verify final PR status and report unresolved work.

## Documentation-only work
Read the Foundation for architecture/taxonomy, the Global Defaults & Exception Index for values/exceptions, and the Authoring Guide for process. Load specialist references only for the concern they own. Inspect current source for factual claims, update related navigation and registries, reconcile duplicate or stale guidance, check links, and avoid presenting historical notes as current authority.
