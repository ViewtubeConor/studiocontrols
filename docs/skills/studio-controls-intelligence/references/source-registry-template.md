# Canonical source registry

> **Authority:** Follow §11 of the [Studio Controls Global Source of Truth](../../../STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md). This is a record template for verified ownership and relationships, not a parallel registry of global values, settings, tiers or exceptions. Populate entries only after inspecting the active target branch.


> Verify every entry against the active branch before use. Candidate entries are not authority until source ownership is confirmed.

| Concern | Canonical file | Symbol / selector / token | Consumers | Intentional exceptions | Tests / audits | Last verified |
|---|---|---|---|---|---|---|
| Global tier values |  |  |  |  |  |  |
| Palette stops |  |  |  |  |  |  |
| Pair roles |  |  |  |  |  |  |
| Shared typography |  |  |  |  |  |  |
| Shared split geometry |  |  |  |  |  |  |
| Focus behavior |  |  |  |  |  |  |
| Disabled behavior |  |  |  |  |  |  |
| Selected-state behavior |  |  |  |  |  |  |
| Family renderers |  |  |  |  |  |  |
| Module perimeter/divider |  |  |  |  |  |  |
| Browser entry/load order |  |  |  |  |  |  |

## Registry update rules
- Add or update an entry when ownership changes.
- Record deliberate specialization and why it is not consolidated.
- Mark unknown ownership as unresolved; do not guess.
- Record branch and commit for each verification pass.
- A registry entry never overrides the current source or explicit user instruction.

## Building-block and composition relationship record

The source-ownership table above remains the canonical implementation ownership register. When a design is reused or assembled into a larger design, add a linked relationship record rather than duplicating the source entry or copying implementation values.

| Field | Record |
|---|---|
| Stable design ID | Durable identity of the Element, primitive, component, module, Compound assembly, or composition |
| Classification | Primary taxonomy type; never use “building block” as a classification |
| Reuse role | Parent/context in which the design is used as a building block |
| Relationship | Contains, consumes, pairs, shares-perimeter-with, depends-on, version-of, variant-of, or supersedes |
| Canonical source | Authoritative implementation/document owner and source revision |
| Parent / consumers | Known module/composition parents and direct consumers |
| Child original tier | Immutable child origin, when tiered |
| Composition reference tier | Immutable parent structural baseline, when applicable |
| Scaling policy | Existing follow-base, preserve-ratio, or fixed/property-scoped policy; never invent a parallel policy |
| Ownership boundary | Parent-owned layout/perimeter/divider versus child-owned internal geometry/semantics |
| Exceptions | Exact property, scope, rationale, and evidence |
| Dependencies / tests | Canonical dependencies and relevant test/QA references |
| Lifecycle / evidence | Version lineage, supported variants/states, maturity, verification status, deprecation/supersession |

Use stable links or IDs to connect related records. A child may have many consumers but retains one canonical implementation owner. A Compound may have its own assembly identity, but both child components retain independent source entries. This relationship record is descriptive metadata, not a runtime resolver or a second source of CSS, token, or API values. Unknown fields remain blank or explicitly unverified until audited.
