# Studio Controls — Global Size-Tier and Composition Contract

**Canonical selector:** `#size-tier` in `index.html`  
**Canonical tier ladder:** eight selectable global tiers  
**Detailed composition specification:** [Composition Design and Scaling System](./COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md)  
**Global sizing reference:** [Global Size-Tier Scaling Contract](./SIZE-TIER-SCALING.md)

## Canonical selectable tiers

All eight tiers are selectable global settings:

| Tier | Reference height |
|---|---:|
| Titanic | 92px |
| Macro | 76px |
| Supreme | 60px |
| Standard | 44px |
| Medium | 36px |
| Compact | 28px |
| Mini | 20px |
| Micro | 12px |

Each tier requires a complete geometry and typography contract. Height alone does not make a tier complete. Consumers must use the canonical shared metrics and tokens for strokes, radius, typography, icons, focus, chevrons, split rails, and family-specific dimensions.

Titanic and Macro may also serve as structural baselines in Toolbox/SubToolbox layouts. That structural role does not make them non-selectable or remove them from the global tier ladder.

## Composition reference and scaling

Every composition that opts into proportional scaling declares an explicit, immutable reference tier and a reference blueprint. Never infer the reference tier from the largest child, most common child tier, header, current selector value, or rendered dimensions.

The composition blueprint records original child tiers, child scaling policies, property ownership, and documented fixed-size exceptions. The two primary child policies are:

- **Follow-base:** the child follows the active composition tier.
- **Preserve-ratio:** the child retains its original proportional relationship to the composition reference tier, then resolves to the nearest canonical family tier.

Fixed-size exceptions are explicit and property-scoped. Scaling is opt-in; compositions not migrated to the contract retain their existing behavior.

The resolver must calculate from immutable original assignments, use canonical component-family metrics, and return canonical tiers only. It must be deterministic, reversible, and independent of DOM/computed-style measurements. Composition-owned layout properties remain distinct from child-owned component geometry.

See [Composition Design and Scaling System](./COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md) for the full blueprint, ownership, resolver, migration, testing, and governance requirements.

## Legacy composition behavior

Existing compositions may still use established inheritance, tier offsets, responsive baselines, or fixed overrides. Those mechanisms remain valid for their existing consumers unless explicitly migrated.

A discrete `data-size-tier-offset` is a legacy relative-ladder assignment; it is not interchangeable with preserve-ratio scaling. Do not silently reinterpret existing offsets or migrate compositions as a side effect of introducing the proportional resolver.

The composition ratio token (for example, `--sc-composition-scale`) applies only to dimensions explicitly declared proportional. It must not replace canonical component height, stroke, radius, typography, icon, focus, or rail tokens. Invariant dimensions remain invariant unless their owning contract explicitly opts into scaling.

## Toolbox hierarchy

Toolbox and SubToolbox may use documented structural baselines for desktop and mobile hierarchy. These are composition/layout assignments, separate from the global selectable ladder. Child-level offsets must use actual canonical tiers and clamp at the endpoints.

See [ViewTube Toolbox and SubToolbox Reference Modules](./VIEWTUBE-TOOLBOX-MODULE-REFERENCE.md) for donor geometry, hierarchy, and interaction requirements.

## Vault and Publisher

The Vault asset list and filmstrip are tier-aware compositions. Row height, preview dimensions, title/input typography, icon geometry, filmstrip controls, and spacing must resolve through canonical composition and component tokens. Square and 16:9 preview modes preserve their aspect ratios.

The Publisher is also tier-aware. Its three quick-date shortcuts remain one compact row; hour and minute groups remain side by side with two-column option grids; labels remain centered; and the footer does not repeat the date already shown in the trigger. Its open panel uses the shared dropdown top-layer and anchoring runtime.

## Fixed library hierarchy

Existing outer intermodules and nested component groups retain their documented structural assignments unless deliberately redesigned. Structural shell sizes are not a reason to remove tiers from the global selector.

## Verification requirements

- Verify all eight selectable picker values and complete canonical token maps.
- Verify nested scopes, fixed overrides, responsive Toolbox baselines, and viewport recalculation.
- Verify opted-in composition reference blueprints, child policies, property ownership, and fixed exceptions.
- Verify resolver math, canonical family-tier resolution, determinism, reversibility, and isolation.
- Verify Vault list/filmstrip and Publisher geometry at every applicable tier.
- Verify dropdown top-layer behavior and menu anchoring.
- Run the repository's complete Node test suite and inspect rendered desktop and mobile output at all eight tiers before merging.
