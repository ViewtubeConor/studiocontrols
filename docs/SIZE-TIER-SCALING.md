# Global Size-Tier Contract

**Status:** Active implementation contract for the standalone Confirmed Primitive Library  
**Source of truth:** ViewTube `src/studio-ui/tokens.ts`, `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`, and `docs/Studio-Controls-Authoring-Guide.md` (donor guidance on complete ratio sets and fixed-ratio primitive families).

## Canonical tiers

The global picker exposes exactly five tiers. The numeric values below follow the live ViewTube TypeScript token source, which the ViewTube index explicitly identifies as the only sizing authority. Where an older generated table or historical CSS example differs, the TypeScript token object wins. Do not revive the experimental Titanic, Macro, or Medium tiers.

| Tier | Height | Border stroke | Radius | Text / icon size | Text stroke | Icon stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.9 | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.9 | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 2 | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 1.6 | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 0.4px | 1.5 | 0.65px |

Supreme intentionally shares Standard's 3px stroke and 6px radius. Micro uses its explicit 1px / 2px geometry. Text weight (1000), uppercase treatment, line-height, palette roles, alignment, and row-fill behavior remain invariant across tiers.

## Complete scaling set

A tier change must update the entire related geometry set, not just width:

- Outer control height and any height-constrained/min/max-height values.
- Border and inline/divider stroke widths.
- Corner radius.
- Text font size, text stroke, line-height where family-specific, and internal padding/gaps.
- Icon/mark face size, icon stroke, chevron size, and split-rail face size.
- Focus outline width and any derived glow/offset, without changing layout dimensions.
- Derived split geometry: `--sc-rail-size = height - 2 × stroke`; `--sc-split-rail-track = rail-size + stroke`.

The page/module row remains full-width. Fixed ratios apply to the actual face, mark, rail, or segment—not to the surrounding row. Square controls and split rails remain 1:1; the remaining label/value region flexes. Textareas are a documented family exception outside the one-line height lattice: they keep a 92px minimum writing surface and line-height 0.85, while their type/text stroke follow the dedicated five-tier tokens (Supreme 25px/.68px, Standard 18px/.5px, Compact 14px/.35px, Mini 17.5px/.4px, Micro 10px/.4px). Their inner padding scales from the textarea type size; border, radius, and focus still follow the selected tier.


### Additional family geometry

- Word/number value arrows and side actions use the global font-size and icon-stroke tokens; their glyph color is the lighter secondary pair. Disclosure chevrons inherit the same icon stroke and the split-rail face size rather than declaring a separate local size.
- Multi-section body text keeps its tier-derived type size and a small proportional text stroke. Inner-section bodies use the shared 220ms disclosure duration, retain horizontal body inset while closed, and use the full module-body inset while open; their bleed and closed-state spacing scale from the active height.
- StudioRectSwitch label insets, centered endpoint insets, and specimen gaps use height ratios (Standard baselines 10px, 8px, 4px and 8px respectively), not fixed pixel values.

## Composition behavior

Every primitive specimen is a `.sc-tier-scope`. Composite layouts declare `data-size-tier-scope="composition"` and use the same inherited token map. The global picker updates every declared `[data-size-tier-scope]` from the selected tier and its optional `data-size-tier-offset`. Offsets move by actual steps in the five-tier ladder and clamp at Micro. A size-bearing descendant inherits the tier of its nearest composition scope; a local `data-fixed-size` remains explicit. Each scope receives the complete token map and a composition ratio, so height, stroke, radius, typography, icon, focus, split rails, and ratio-derived spacing move together rather than only changing a label attribute.

Scopes may declare `data-size-tier-base` or responsive `data-size-tier-base-desktop` / `data-size-tier-base-mobile` baselines. Their `--sc-composition-scale` is the active scoped tier height divided by that baseline height. Use it for custom spacing and shadows; use the shared tier tokens for actual control geometry. Nested scopes calculate their offsets from the global selection and then become the nearest token owner for their descendants.

Composition policy labels describe how the composition's base tier is chosen:

- `dominant`: use the tier of the controls/primitives that make up most of the composition. Example: a Vault-style grid dominated by Standard controls stays Standard when Standard is selected, even if one X checkbox is explicitly Supreme.
- `largest`: use the largest tiered primitive that defines the composition's overall visual scale. This is the default for most other multi-primitive layouts.

These labels are descriptive policy metadata; the actual base tier follows the global picker. A genuine outlier is kept local with `data-fixed-size`. The global update preserves that explicit local tier rather than flattening every component to the selected value.

The Component Grid and Vault Asset List + Filmstrip are registered as `dominant` compositions; the Vault composition's base is Standard. The Publish Bar is registered as a `largest` composition. The Toolbox recreation uses responsive structural baselines: main Toolbox Titanic desktop / Macro mobile; SubToolbox Macro desktop / Supreme mobile. Its Level 1, 2, and 3 descendants step down through the actual five-tier ladder. Macro and Titanic are structural baselines only, never global picker options. Dynamic compositions must initialize their `data-size` from the current root tier when inserted after initial render.

## Intermodule preservation

The Supreme outer intermodules and Standard nested subgroup shells remain fixed-size exceptions through their existing `data-fixed-size` values and group-specific CSS. The global updater preserves those values; it must not flatten the shells to the selected tier. Their existing group organization and shell dimensions remain unchanged. Do not alter `library-groups.css` or the intermodule shell geometry. `library-groups.js` may register new specimens in the appropriate existing group; the Toolbox and SubToolbox specimens are registered under Modules. Specimen/composition contents follow the selected tier unless explicitly fixed.

## Verification requirements

- Verify all five picker choices, including the initial Standard state.
- Verify each tier's height, stroke, radius, text size/stroke, icon size/stroke, focus outline, rail geometry, and content spacing.
- Verify both global propagation and explicit `data-fixed-size` exceptions.
- Verify the Component Grid and Publish Bar after changing tiers, including their responsive/narrow layouts.
- Verify text fields, textareas, word toggles, switches, radios, checkboxes, dropdowns, sliders, counters, tags, and module compositions.
- Keep source/test verification distinct from browser/computed-style certification. Do not claim visual certification without inspecting rendered computed styles at all five tiers.


## Composition-specific tier ownership

- **Vault Asset List + Filmstrip** is a Standard-dominant composition. Its base tier is Standard; a Supreme-sized X checkbox or another isolated specimen must not promote the entire Vault composition. List/filmstrip spacing and minimum widths use the active composition scale.
- **StudioSliderInput** is one composition made from the reset cell, divided chevron rail, slider track, and editable value cell. Every part inherits the active Studio tier; reset glyph size and stroke come from the global icon tokens. The unfilled slider range is a 50% secondary mix over the primary-backed track.
- **Legend Multi Dropdown** lives inside the canonical Dropdown family. Its Standard specimen follows the global picker; its two compact reference specimens declare `data-fixed-size="compact"` and inherit the same Compact token map as every other control.
- **Toolbox / SubToolbox** use Titanic and Macro only as structural composition baselines. They are not global picker choices. Their header and nested control geometry resolves through the active five-tier Studio token set and composition scale.
- **Publisher date/time menus** retain the current mainline layout: Today / Tomorrow / Next Day on one compact row, and the hour/minute grids side by side. These are composition layout rules, not additional size tiers.

A fixed-size specimen must use the shared tier tokens for its full geometry. Do not add a local partial override for only height or font size; use the complete token map owned by its `data-size` tier.
