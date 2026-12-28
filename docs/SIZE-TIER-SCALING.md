# Global Size-Tier Scaling Contract

**Status:** Eight-tier global sizing contract for the Confirmed Primitive Library.  
**Canonical selector:** `#size-tier` in `index.html`.  
**Canonical token source:** `tokens.css`; application propagation and composition calculations: `app.js`.  
**Composition reference blueprint and proportional scaling:** [Composition Design and Scaling System](./COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md).

## Canonical eight-tier ladder

The eight tiers are selectable global settings, not merely structural baselines.

| Tier | Height | Ratio to Standard (44px) |
|---|---:|---:|
| Titanic | 92px | 2.090909 |
| Macro | 76px | 1.727273 |
| Supreme | 60px | 1.363636 |
| Standard | 44px | 1.000000 |
| Medium | 36px | 0.818182 |
| Compact | 28px | 0.636364 |
| Mini | 20px | 0.454545 |
| Micro | 12px | 0.272727 |

Each tier requires a complete geometry and typography contract: height, border stroke, radius, font size, text stroke, icon size and stroke, focus outline, chevron size and stroke, and derived split-rail geometry. Do not add a tier to the selector without completing every consumer mapping.

## Three distinct sizing concepts

Keep these concepts separate:

1. **Tier scale ratio** — tier height divided by the Standard 44px reference. This is `--sc-scale-ratio`.
2. **Composition scale ratio** — selected composition metric divided by that composition's explicitly declared reference metric. This is `--sc-composition-scale`, where supported.
3. **Element tier assignment** — an intentional per-element canonical tier assignment, fixed exception, or legacy discrete offset within a composition.

A composition's reference tier must be explicit and must not be inferred from its children or current rendered state. For compositions opting into proportional scaling, calculate from immutable original child tiers and resolve to the nearest canonical tier using the relevant component-family metric. See the [Composition Design and Scaling System](./COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md) for the complete contract.

## Existing inheritance and offset behavior

Existing compositions may use established inheritance, largest/dominant base classification, responsive desktop/mobile baselines, fixed overrides, and `data-size-tier-offset`. Preserve those behaviors for existing consumers unless a composition is deliberately migrated.

A discrete `data-size-tier-offset` moves a child a fixed number of steps on the canonical ladder. It is not the same as preserve-ratio scaling and must not be silently reinterpreted as such. New proportional-scaling behavior is opt-in and uses an explicit reference blueprint.

The composition ratio governs only dimensions declared proportional. Invariant dimensions, including any fixed 4px external spacing contract, remain invariant unless the owning composition explicitly opts into scaling.

## Complete geometry set

Every size-bearing design must derive or inherit:

- Outer control height and constrained dimensions.
- Border, divider, and inline stroke widths.
- Corner radius.
- Typography, text stroke, line-height, and internal padding.
- Icon dimensions and stroke.
- Chevron dimensions and stroke.
- Focus outline and glow geometry without changing layout dimensions.
- Split rail inner size and track width.
- Composition spacing, menu gaps, padding, and declared proportional insets.

Split rails derive from the active tier: `--sc-rail-size = height - 2 × stroke`; the split track derives from rail size plus stroke. Do not hard-code a separate rail ladder.

## Composition behavior

Existing composition consumers may implement these behaviors:

- **Uniform:** eligible descendants follow the composition's selected tier.
- **Relative offset:** elements use `data-size-tier-offset` to remain a fixed number of ladder steps above or below an owning composition tier; offsets clamp at Titanic and Micro.
- **Independent:** explicit `data-fixed-size` child overrides remain independent.
- **Constrained:** child scaling is clamped to its declared tier range.
- **Fixed:** explicitly fixed controls and structural shells retain their specified size.

For newly opted-in proportional compositions, use the explicit reference-blueprint contract rather than deriving the composition base from largest/dominant children.

## Coverage requirement

The global selector at the top of the page must update every eligible design across every library group, including dynamically inserted specimens and compositions. It must not stop at direct primitives. Coverage includes buttons, split controls, text fields, textareas, dropdowns and open menus, elements, modules, segmented controls, sliders, badges, switches, Toolbox/SubToolbox compositions, Component Grid, Publisher Bar, Vault compositions, and future registered designs.

Named donor-exact family exceptions must be explicitly documented and tested; they must not accidentally become hidden ninth tiers.

## Verification

Tests must cover all eight picker values, complete token maps at root and nested scopes, ratio calculations, responsive composition baselines, tier offsets, fixed-size exceptions, per-element overrides, dynamic specimens, and every library group. Proportional compositions additionally require reference-blueprint, original-tier, ownership, reversibility, and isolation tests. Browser/computed-style verification is required at all eight tiers. Source-only assertions do not certify visual correctness.
