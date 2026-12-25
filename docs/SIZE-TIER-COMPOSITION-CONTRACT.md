# Studio Controls global size-tier and composition contract

## Canonical picker

The global picker exposes exactly five tiers. Macro and Titanic are structural baselines for the Toolbox shell only; they are not selectable control tiers.

| Tier | Height | Stroke | Radius | Font | Text stroke |
|---|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1px |
| Standard | 44px | 3px | 6px | 38px | 1px |
| Compact | 28px | 2px | 4px | 24px | 0.5px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px |
| Micro | 12px | 1px | 2px | 10px | 0.4px |

The tier token contract also includes icon stroke, focus thickness, chevron sizing, icon size, rail size and split-rail track width. A tier change must update all of these together; component styles must not substitute independent fixed geometry for the shared tokens.

## Composition inheritance

Every resizable composition declares `data-size-tier-scope`. The picker assigns the selected tier to the composition and then propagates that tier to descendants unless a descendant has an explicit `data-fixed-size` override.

- `largest` composition policy chooses the largest tier used by its direct controls.
- `dominant` chooses the most frequently used tier; ties resolve toward the larger tier.
- `data-size-tier-offset` moves nested scopes down the canonical ladder by actual tiers and clamps at Micro.
- `--sc-composition-scale` is reserved for composition-specific spacing, gaps and shadows. It must not replace the canonical height, stroke, radius, typography, icon, focus or rail tokens.
- The active responsive base is recomputed when the viewport crosses the 767px mobile breakpoint.

## Toolbox hierarchy

The Toolbox and SubToolbox use the documented structural baselines: desktop Level 0 Titanic and Level 1 Macro; mobile Level 0 Macro and Level 1 Supreme. Level 2 and Level 3 are progressively smaller. The global picker remains the source of the active selectable tier. Each child level is one actual canonical tier below its parent, clamped at Micro.

See [ViewTube Toolbox and SubToolbox Reference Modules](./VIEWTUBE-TOOLBOX-MODULE-REFERENCE.md) for the donor geometry, hierarchy and interaction contract.

## Vault and Publisher

The Vault asset list and filmstrip are a tier-aware composition. Row height, preview dimensions, title/input typography, icon geometry, filmstrip controls, and spacing resolve from the active composition tokens. The square and 16:9 preview modes preserve their aspect ratios while scaling from the selected tier.

The Publisher is also a tier-aware composition. Its three quick-date shortcuts remain one compact row; the hour and minute groups remain side by side with two-column option grids; their labels remain centered; and the footer does not repeat the date already shown in the trigger. Its open panel uses the shared dropdown top-layer/anchoring runtime.

## Fixed library hierarchy

The seven existing outer intermodules remain Supreme and their nested component groups remain Standard. This integration does not redesign or replace those shells. New specimens must be assigned to the appropriate existing group or the existing unassigned-section classifier without causing the grouping pass to abort.

## Verification requirements

- Verify all five picker values and every canonical geometry token.
- Verify nested scopes, fixed overrides, responsive Toolbox offsets and viewport-breakpoint recalculation.
- Verify Vault list/filmstrip and Publisher geometry at every tier.
- Verify dropdown top-layer behavior and playlist search focus on open.
- Run the complete Node test suite and inspect the rendered desktop and mobile library before merging.
