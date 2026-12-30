# Canonical source registry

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

The table above remains the canonical-source ownership register. When a design is reused or assembled into a larger design, extend the registry with a linked relationship record rather than duplicating the source entry or copying implementation values.

| Field | Record |
|---|---|
| Stable design ID | Durable identity of the Element, primitive, component, module, compound assembly, or composition |
| Classification | Taxonomy type; do not use “building block” as a classification |
| Reuse role | Parent/context in which the design is used as a building block |
| Relationship | Contains, consumes, pairs, shares-perimeter-with, depends-on, version-of, variant-of, or supersedes |
| Canonical source | Authoritative implementation/document owner and source revision |
| Parent / consumers | Known composition/module parents and direct consumers |
| Child original tier | Immutable child origin, when tiered |
| Composition reference tier | Immutable parent structural baseline, when applicable |
| Scaling policy | Existing follow-base, preserve-ratio, or fixed/property-scoped policy; never invent a parallel policy |
| Ownership boundary | Parent-owned layout/perimeter/divider versus child-owned internal geometry/semantics |
| Exceptions | Exact property, scope, rationale, and evidence |
| Dependencies / tests | Canonical dependencies and relevant test/QA references |
| Lifecycle / evidence | Version lineage, supported variants/states, maturity, verification status, deprecation/supersession |

Use stable links or IDs to connect related records. A child may have multiple consumers; its canonical implementation entry remains singular. A compound assembly may have its own composition/assembly identity, but its two child components retain their independent canonical source entries. Unknown values must remain blank or explicitly unverified until audited. This relationship record is descriptive metadata, not a runtime resolver or a second source of CSS/token/API values.
