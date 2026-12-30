# Unified source architecture

> **Authority:** The [Studio Controls Global Source of Truth](../../../STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md) §11 is the normative contract for canonical ownership, import/load-graph rules and dependency direction. This reference supplies the detailed audit workflow and relationship-record practices; it must not create a competing token, settings, import or exception registry.


## Governing principle

**One authoritative source, many consumers.**

Matching settings, styles, configurations, geometry and behavior should be defined once and consumed through a shared source whenever their contracts are genuinely the same.

## What should be unified

- Global tier values and semantic tokens.
- Shared typography and spacing defaults.
- Palette stops and primary/secondary pair semantics.
- Split-shell rail, divider and perimeter geometry.
- Shared focus, disabled, selected and interaction behavior.
- Common render/configuration helpers where data and lifecycle contracts match.
- Canonical family defaults and shared accessibility patterns.
- Documentation that repeats the same authoritative fact.

## What should remain specialized

Keep family-specific rules when the component has a genuinely different contract, such as StudioSpectrumTag's 16px/20px Vault-specific geometry, dropdown listbox behavior, slider track/handle geometry, module header/body composition, radio build/orbit/spiral animation, or a family-specific resolver and keyboard model.

Do not centralize merely because two selectors look similar. Similar appearance is not proof of shared responsibility.

## Canonical source registry

For each shared concern, record:
- Concern / contract.
- Canonical source file and exact symbol, token or selector.
- Consumers.
- Intentional exceptions.
- Tests or audits that protect it.
- Last verified branch and commit.

Initial registry, to be verified on each task:

| Concern | Candidate canonical source | Consumers |
|---|---|---|
| Global pair/tier tokens | tokens.css | All control families |
| Shared shell and common geometry | studio-controls.css + tokens.css | Split buttons, fields, dropdowns, modules and related controls |
| Square rail element construction and state | studio-rail-elements.js / studio-rail-elements.css | Icon rails, directional chevrons, disclosure rails, reset buttons and icon buttons |
| Active page and load order | index.html | Browser entry |
| Direct primitive markup/interactions | app.js | Direct primitive specimens |
| Binary behavior | binary-controls.js | Binary family |
| Word/bar toggle behavior | word-toggles.js | Word/bar family |
| Segmented selection behavior | segmented-controls.js | Segmented family |
| Spectrum resolver and tags | spectrum-tags.js | Spectrum tags and consumers |
| Executable contracts | tests/ | Source and behavior regression protection |

## Consolidation workflow

1. Inventory definitions and consumers.
2. Identify the current owner from code, imports, load order, tests and docs.
3. Compare definitions and determine whether they are truly equivalent.
4. Classify each as canonical, intentional specialization, duplicate, stale, or unresolved.
5. Consolidate only equivalent responsibilities.
6. Update consumers and remove obsolete paths only after reference tracing.
7. Check circular dependencies and dependency direction.
8. Run focused and full tests; inspect responsive and interaction behavior when affected.
9. Update the registry and supporting docs in the same change.

## Dependency direction

Prefer one-way flow:

tokens/shared contracts -> shared primitives and family modules -> page composition/specimens -> documentation and evidence.

Experimental prototypes may read or reproduce documented DNA but must not become imports for production source. Production code must not depend on prototype files, catalog screenshots, or documentation-generated styles.

## Required audits

- Duplicate token/setting audit.
- CSS selector and declaration ownership audit.
- Import and script-load graph audit.
- Duplicate helper/listener/render-path audit.
- Configuration/default audit.
- Circular dependency and stale consumer audit.
- Documentation consistency audit.

Report confirmed duplicates separately from plausible candidates. Never delete a candidate merely because a search found repeated text.

## Reuse relationships and the design graph

The single-source rule applies to both implementation ownership and design identity. A reusable design may have many consumers and parent compositions, but it keeps one canonical implementation owner. **Building block** names the reuse role; it does not create another taxonomy class or justify copying the source.

Maintain two connected but distinct views:

1. **Canonical source ownership:** which file, API, token, selector, or contract owns each value or behavior.
2. **Design relationship graph:** which identified designs contain, consume, pair with, share a perimeter with, depend on, version, vary, or supersede other designs.

The relationship graph links to canonical source records rather than mirroring their values. Record known parents/consumers, source provenance/revision, dependencies, immutable child tier and composition reference tier where applicable, existing scaling policy, property ownership, exceptions, tests, evidence status, and lifecycle links. See [Source Registry Template](./source-registry-template.md) and [Building Blocks](./building-blocks.md).

A Compound does not merge the canonical source identities of its two components. It records the assembly relationship and one explicit owner for the shared perimeter/seam. A composition may contain mixed-tier children; its reference tier remains an explicit structural decision. Keep composition layout relationships—grouping, ordering, alignment, responsive reflow—separate from the existing tier resolver and scaling policies.

When a source changes, traverse the relationship graph to find consumers and dependent compositions, then verify their contracts. Do not infer dependencies from visual similarity alone or treat an unverified relationship as an implementation fact.
