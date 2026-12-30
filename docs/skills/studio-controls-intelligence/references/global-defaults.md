# Global System Contract — Intelligence Router

**Normative authority:** [Studio Controls Global Source of Truth](../../../STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md)  
**Executable authorities:** `tokens.css` and the canonical source that owns the relevant markup, behavior, family styling, composition, or load order.  
**Role of this file:** Navigation and conflict-routing only. It is not a second register of token values, tier metrics, palette stops, family defaults, or exceptions.

## Start here

Use the Global Source of Truth whenever a task may affect a shared design rule. It is the single normative contract for global identity, inheritance, size tiers, geometry, appearance, interaction states, family defaults, composition ownership, and registered exceptions.

| Concern | Global Source of Truth |
|---|---|
| Authority, inheritance, source ownership, conflict handling | §1 Source-of-truth hierarchy |
| Canonical tier ladder, tier meaning, complete metrics and ratios | §2 Global size-tier defaults |
| Width, shell, stroke, corners, split geometry, rails, modules, overflow | §3 Global geometry defaults |
| Color roles, 12-color palette, typography, surfaces, icons, alignment | §4 Global appearance defaults |
| Focus, hover, pressed, selected, disabled, menus, motion, semantics | §5 Global interaction and state defaults |
| Family-level defaults by library group | §6 Component-family global defaults |
| Composition ownership, reference metadata, immutable origins, fixed exceptions | §7 Composition-owned settings and exceptions |
| Registered family, variant and individual exceptions | §8 Exception register |
| Global settings, setting values/defaults, tier presentation order and library navigation groups | §9 Canonical global settings and indexes |
| Element/primitive/component/family/Compound/module/composition/tool/specimen boundaries | §10 Design identity, taxonomy and assembly relationships |
| Canonical source ownership, imports, CSS/JS load order and dependency audits | §11 Unified canonical source, import and dependency architecture |
| Agent route, design specification, task workflow and verification evidence | §12 Agent operating workflow, skills and verification |
| Documentation ownership, source conflicts, exception changes, PR reconciliation and merge gates | §13 Documentation, provenance and change control |
| Evidence, policy, known drift and implementation/documentation rules | Evidence, policy and known drift ledger; Implementation and documentation rules |

## Authority model

1. **User requirements and protected decisions** define the requested outcome and constraints.
2. **The Global Source of Truth** defines the normative global design contract.
3. **Executable canonical sources** define what currently runs: tokens, shared styles, factories, family stylesheets, composition sources, and the active load graph.
4. **Specialist references** define narrower anatomy, APIs, workflows, scaling, testing, and evidence.
5. **Specimens and examples** demonstrate a design; they do not independently establish global defaults or production status.
6. **Historical material** supplies provenance only. It must not silently override current authority.

The source that runs and the contract that should govern it are not interchangeable. If they disagree, record the drift, identify the owner, and reconcile the narrowest responsible source. Do not treat accidental implementation drift as an approved design exception.

## Related routes

- [Studio Controls Authoring Guide](../../../studio-controls-authoring-guide.md) — repository workflow and implementation conventions.
- [Building Blocks](./building-blocks.md) — taxonomy, reuse role, Compound qualification, and relationship terminology.
- [Unified Source Architecture](./unified-source-architecture.md) — canonical source ownership and dependency consolidation.
- [Composition Architecture](./composition-architecture.md) — composition-specific reference map and routing.
- [Variance Protocol](./variance-protocol.md) — versions, variants, states, tiers, experiments, and promotion.
- [Agent Operating Manual](./agent-operating-manual.md) — required execution sequence and source-conflict handling.
- [Design Specification Template](../templates/design-specification.md) — material design contract and acceptance criteria.
- [Verification Gates](./verification-gates.md) — evidence and acceptance checks.

The old Foundation and Global Defaults & Exception Index paths are compatibility pointers. They are not parallel authorities. Do not add new global rules to those pointer files or copy their former contents into another summary.

## Update procedure

1. Confirm the exact rule and its owner in the Global Source of Truth.
2. Inspect the current target-branch executable source and affected consumers.
3. Change the canonical implementation owner when runtime behavior or appearance must change.
4. Update the Global Source of Truth only when the normative global contract or registered exception changes.
5. Update the specialist reference only when its local contract or workflow changes.
6. Update this router only when navigation or authority changes.
7. Verify links, source claims, affected tests, and consumer coverage.

**Do not store duplicated metrics here.** When a value is needed, link to the canonical section and executable token/source.