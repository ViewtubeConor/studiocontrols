# Global Size-Tier Scaling Contract

**Status:** Eight-tier global sizing contract for the Confirmed Primitive Library.  
**Canonical selector:** `#size-tier` in `index.html`.  
**Canonical token source:** `tokens.css`; application propagation and composition calculations: `app.js`.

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

## Ratio systems

Three related ratios must remain distinct:

1. **Tier scale ratio** — tier height divided by the Standard 44px reference. This is `--sc-scale-ratio`.
2. **Composition scale ratio** — selected composition height divided by the composition's declared base height. This is `--sc-composition-scale`.
3. **Element tier override** — an explicit `data-size` / `data-fixed-size` choice for an element within a composition.

Composition scopes can use largest or dominant base classification and responsive desktop/mobile baselines. A tier selection updates the composition scope and all eligible descendants while retaining fixed-size exceptions and deliberate per-element tier assignments. Offset-based nested tiers must move through the full eight-tier ladder and clamp at its endpoints.

## Complete geometry set

Every size-bearing design must derive or inherit:

- Outer control height and constrained dimensions.
- Border, divider and inline stroke widths.
- Corner radius.
- Typography, text stroke, line-height and internal padding.
- Icon dimensions and stroke.
- Chevron dimensions and stroke.
- Focus outline and glow geometry without changing layout dimensions.
- Split rail inner size and track width.
- Composition spacing, menu gaps, padding and declared proportional insets.

Split rails derive from the active tier: `--sc-rail-size = height - 2 × stroke`; the split track derives from rail size plus stroke. Do not hard-code a separate rail ladder.

## Composition behavior

- **Uniform:** eligible descendants follow the composition's selected tier.
- **Relative:** elements can declare `data-size-tier-offset` to remain a fixed number of ladder steps above or below their owning composition tier; offsets clamp at Titanic and Micro.
- **Independent:** explicit `data-fixed-size` child overrides remain independent; explicit element offsets remain relative to the owning composition.
- **Constrained:** child scaling is clamped to its declared tier range.
- **Fixed:** explicitly fixed controls and structural shells retain their specified size.

The composition ratio governs only dimensions declared proportional. Invariant dimensions, including any fixed 4px external spacing contract, remain invariant unless the owning composition explicitly opts into scaling.

## Coverage requirement

The global selector at the top of the page must update every eligible design across every library group, including dynamically inserted specimens and compositions. It must not stop at direct primitives. Coverage includes buttons, split controls, text fields, textareas, dropdowns and open menus, elements, modules, segmented controls, sliders, badges, switches, Toolbox/SubToolbox compositions, Component Grid, Publisher Bar, Vault compositions and future registered designs.

Named donor-exact family exceptions must be explicitly documented and tested; they must not accidentally become hidden ninth tiers.

## Verification

Tests must cover all eight picker values, complete token maps at root and nested scopes, ratio calculations, responsive composition baselines, tier offsets, fixed-size exceptions, per-element overrides, dynamic specimens, and every library group. Browser/computed-style verification is required at all eight tiers. Source-only assertions do not certify visual correctness.
