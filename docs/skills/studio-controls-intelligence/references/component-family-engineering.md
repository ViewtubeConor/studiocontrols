# Component family engineering

## Why families exist
A family groups related controls that share a recognizable task, interaction model, anatomy, or source ownership. Family membership must be justified by a real contract, not only visual similarity.

## Family inventory
For each family record:
- Family name and purpose.
- Canonical root/export and owning source files.
- Supported members and variants.
- Shared defaults and tokens.
- Family-specific differences.
- State and keyboard model.
- CSS and JS dependencies.
- Direct consumers and compositions.
- Tests and known gaps.
- Deprecations and migration path.

Keep this inventory grounded in current source. The building-blocks reference is a navigation aid, not a guarantee that every named specimen is currently exported.

## Family creation and extension
1. Search current source, tests, catalog and docs.
2. Identify the closest existing family and compare contracts.
3. Separate shared anatomy from family-specific semantics.
4. Define the family API and supported variant axes.
5. Identify canonical sources for shared settings and behaviors.
6. Add only the smallest extension that belongs to the family.
7. Test existing siblings for regressions.
8. Update family documentation and CPL only when explicitly authorized.

## Shared inheritance
If siblings use the same typography, tier mapping, split shell, focus treatment, pair behavior or disabled semantics, consume the same canonical source. Do not copy values into each family stylesheet.

Keep a family override only when it represents a deliberate specialization. Explain the reason near the override and add a test if the exception protects a contract.

## Family matrix
Maintain a matrix with rows for family members and columns for:
- Root element / role.
- Tier support.
- Split/rail configuration.
- State model.
- Keyboard behavior.
- Focus mode.
- Pair behavior.
- Responsive behavior.
- Canonical CSS/JS owners.
- Tests.

Use supported, unsupported, unverified, or not applicable; do not infer support from a screenshot or visual resemblance.

## Naming and API stability
Names should describe task and semantic responsibility. Avoid parallel aliases, wrappers that add no behavior, and one-off names for a supported variant. When a rename or deprecation is needed, identify all consumers, migration steps and compatibility window before removal.

## Family regression rule
A shared-source change must test every family that consumes it. A family-specific change must test the family and any shared building blocks it touches. Avoid treating a green isolated unit test as proof that sibling variants remain correct.


## Compound assemblies and building-block roles

A component can be reused as a building block without changing its family membership or canonical API. Record the consumer relationship and dependency rather than copying the component or promoting the consumer-specific arrangement into a new family.

Use **Compound** only for the narrow assembly pattern defined in [Building Blocks](./building-blocks.md): exactly two already-existing components, assigned the same canonical tier in the reference configuration, directly connected, and sharing a continuous outer perimeter. A compound is not a component family, a third child component, or a synonym for a split control. Preserve both component contracts and give the shared perimeter/seam one owner. If more than two parts participate, tiers differ, or coordinated orchestration is required, classify the result according to its actual module/composition contract instead.

Keep family membership based on shared task, interaction model, anatomy, and source ownership. Compound status describes how two members are assembled in one context; it does not redefine the family or create a parallel variant registry.
