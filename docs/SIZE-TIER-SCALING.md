# Studio Controls — Global Size-Tier Scaling Contract

**Status:** Active implementation contract  
**Applies to:** Global size selector, direct primitives, composed controls, Component Grid, Publish Bar, nested module content and tier-aware CSS.

## Authority

Use the ViewTube references:

- `ViewtubeConor/Viewtube/docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md` — especially §§1–3 and the multiline textarea contract.
- `ViewtubeConor/Viewtube/docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md` — shared token ownership, source-before-override discipline and verification requirements.

The ViewTube index defines the original five-tier foundation. The standalone library's current `main` branch extends it with Titanic, Macro and Medium; those additions are retained and tested here. They are not replacements for the five documented tiers.

The ViewTube index has a conflicting Micro row in a later summary table. Its normative five-tier statement and §2 explicitly define Micro as **12px height / 1px stroke / 2px radius / 10px type / 0.65px focus**. Those explicit requirements match the established tier contract and are authoritative over the contradictory later table cell. A regression test locks this choice.

## Canonical eight-tier ladder

| Tier | Height | Border | Radius | Type / icon | Text stroke | Icon stroke | Focus | Chevron |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Titanic | 92px | 6px | 12px | 80px | 1.4px | 2.1 | 3.9px | 58px |
| Macro | 76px | 5px | 8px | 66px | 1.2px | 2 | 3.25px | 48px |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.9 | 1.95px | 38px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.9 | 1.95px | 28px |
| Medium | 36px | 3px | 6px | 30px | 0.8px | 1.9 | 1.95px | 22px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 2 | 1.3px | 18px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 1.6 | 0.975px | 14px |
| Micro | 12px | 1px | 2px | 10px | 0.4px | 1.6 | 0.65px | 8px |

The heights sit on a 4px grid and retain the paired progression:

- Micro × 2 + 4px = Compact
- Mini × 2 + 4px = Standard
- Compact × 2 + 4px = Supreme
- Medium × 2 + 4px = Macro
- Standard × 2 + 4px = Titanic

The shared 4px spacing unit is an external gap between whole controls. It does not become a seam inside split shells. Composition-internal spacing may use the selected/base composition ratio.

## Ratio-preserving geometry

All dimensions derive from shared tier tokens. Do not scale only width or only the outer shell.

- Outer control height, border stroke, corner radius, type size, text stroke, icon size, icon stroke, focus outline and chevron geometry change together.
- The split rail's inner face remains square: `rail = height - 2 × stroke`. Its grid track includes the shared divider: `rail + stroke`.
- Chevron glyphs use tier-specific size and stroke tokens. Standard is 28px / 2.5px stroke; Compact is 18px / 1.65px stroke. The remaining tiers preserve the Standard glyph ratio.
- Textarea typography is the registered multiline exception: `clamp(7px, font-size × 0.473684, 24.6px)`, line-height `.85`, text stroke at half the tier's text-stroke, and minimum height `tier height × 2.090909`.
- Text-box typography and padding follow the same selected-height and selected-font ratios.
- Word toggles, tag editor, rectangular switches, closeable badges, module headers, nested module bodies, panel rails, icons and thumbnail compositions consume shared tier variables; do not maintain independent per-tier pixel tables.
- Named donor exceptions such as the Vault Spectrum Tag retain their registered geometry. An exception must be explicit and must not silently become a second global size system.

## Composition policy

Every primitive specimen or composed design participates in the global size feature through a `data-size-tier-scope`.

- `largest`: use the largest tier represented by a non-fixed descendant control. This is the default for ordinary compositions.
- `dominant`: use the most frequently represented tier; ties resolve to the larger tier. Use this for a composition whose global controls predominantly belong to one tier even when it contains a larger outlier. The Component Grid uses this policy so a Supreme checkbox does not promote an otherwise Standard grid.
- The base tier is captured before the global selection rewrites descendant tiers and is retained as `data-size-tier-base`.
- On selection, every descendant control adopts the chosen global tier. An intentional local exception marked `data-fixed-size` retains its explicit tier.
- `--sc-composition-scale` is the selected tier height divided by the composition's captured base-tier height. It scales composition-internal spacing while the shared 4px external spacing unit stays constant.
- Dynamically inserted compositions must register their scope and run tier application after their descendants exist.

The intermodule shells and their grouping/ordering are outside this change. Their Supreme/Standard fixed-size assignments remain intact; only the controls and compositions inside them participate in the global size feature.

## Verification

Run `npm test` (the package test script is `node --test tests/*.test.mjs`). The size-tier contract tests check the eight-option selector, tier token completeness, scope maps, composition policy, fixed-size preservation, ratio math, textarea/chevron sizing and the absence of independent tier tables.

A passing source test is not browser visual certification. Verify all eight tiers in a browser at desktop and narrow widths before declaring visual completion.
