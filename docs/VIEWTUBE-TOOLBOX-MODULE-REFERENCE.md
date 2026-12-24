# ViewTube Toolbox and SubToolbox Reference Modules

## Source authority

These specimens recreate the structural shells documented by the ViewTube Toolbox UI master resource and implemented by:

- `src/components/Toolbox.tsx`
- `src/components/subtoolbox/tokens.ts`
- `src/styles/toolbox-system.css`
- `src/styles/subtoolbox-system.css`

The source defines a structural hierarchy separate from ordinary control-size variants. The Toolbox and SubToolbox shells must not be flattened into generic Studio modules.

## Canonical desktop geometry

| Level | Role | Header height | Stroke | Radius | Shadow offset | Title | Icon |
|---|---|---:|---:|---:|---:|---:|---:|
| T0 | Main Toolbox | 80px | 5px | 16px | 10px | 26px / 1000 | 34px |
| T1 | SubToolbox | 56px | 4px | 12px | 6px | 20px / 1000 | 28px |
| T2 | Interior controls | 48px | 3px | 8px | 4–5px | 18px / 1000 | token-owned |
| T3 | Dense interior controls | 32px | 2px | 6px | 2–4px | 12px / 1000 | token-owned |

The source's collapse affordance uses the animated four-direction Expand/Shrink symbol. Disclosure motion is 600ms ease-out; reduced-motion users receive no transition.

These values describe the ViewTube donor design. In the Studio library, each rendered header face now resolves to the exact active Studio tier geometry rather than retaining independent 80px/56px sizing. The source dimensions remain the design reference for shell proportions, spacing and motion.

## Mobile shell overrides

The source master resource explicitly defines responsive header faces:

- Main Toolbox: 56px header, 14px radius, 6px shadow.
- SubToolbox: 44px header, 10px radius, 4px shadow.

Title and icon contracts remain at their level-owned desktop sizes; the header layout wraps/clips only according to the source header allocation rules.

## Global size-tier mapping

The five selectable global tiers remain Supreme (60), Standard (44), Compact (28), Mini (20) and Micro (12). Macro and Titanic are **structural composition baselines only** for these source-scale Toolbox shells; they are not options in the global picker and do not change the canonical five-tier control contract.

| Composition | Desktop base | Mobile base | Source reason |
|---|---|---|---|
| Main Toolbox (T0) | Titanic (92px) | Macro (76px) | Largest outer shell; the 80px source header is closest to the Titanic structural baseline on desktop and the Macro baseline on mobile |
| SubToolbox (T1) | Macro (76px) | Supreme (60px) | Nested shell; its 56px source header maps to Macro on desktop and Supreme on mobile |

The global selector scales every geometry value from the responsive composition baseline:

`composition scale = selected global tier height / active composition baseline height`

Macro and Titanic baseline heights are 76px and 92px. The ratio applies to header and interior heights, border/stroke, radius, shadow, title and text stroke, icon and disclosure-glyph dimensions, square icon rails, padding, gaps and interior controls. The baseline changes at the 767px responsive breakpoint; the global selected tier does not.

The specimens are not fixed-size. They remain responsive to Supreme, Standard, Compact, Mini and Micro, and the selector changes their complete geometry rather than width alone.

## Composition hierarchy and interior tiers

- **Level 0:** the main Toolbox shell; its active tier is the selected global tier.
- **Level 1:** SubToolbox shells; each uses one tier below Level 0.
- **Level 2:** framed interior modules, field frames and native select/dropdown controls; each uses two tiers below Level 0.
- **Level 3:** action buttons and dense utility controls; each uses three tiers below Level 0.

The level offsets are actual Studio size tiers, not approximate percentage reductions. For example, when the global picker is Standard, Level 0 is Standard, Level 1 is Compact, Level 2 is Mini and Level 3 is Micro. At the top of the ladder the same sequence becomes Supreme → Standard → Compact → Mini. Offsets clamp at Micro rather than creating unsupported sizes. Each level reads the canonical tier's exact height, stroke, radius, typography, text stroke, icon size/stroke, focus and rail tokens; the composition ratio is reserved for custom spacing and shadow.

The structural base references vary by breakpoint:

| Level | Desktop structural base | Mobile structural base |
|---|---|---|
| Level 0 Toolbox | Titanic (92px) | Macro (76px) |
| Level 1 SubToolbox | Macro (76px) | Supreme (60px) |
| Level 2 frames | Supreme (60px) | Standard (44px) |
| Level 3 actions | Standard (44px) | Compact (28px) |

Desktop rows use two equal columns. Grid rows stretch to equal height so paired SubToolboxes, Level 2 frames and their header/body boundaries align. The standalone SubToolbox sample uses its own Level 1 base and cascades its interior controls down from that base.

The examples cover generation, asset handoff, review/analytics and publishing. Every row uses the active primary/secondary pair. Main and SubToolbox headers use primary/secondary face ordering; level-two frames and action buttons continue that pattern. All strokes derive from the active Studio palette pair. The four-direction disclosure glyph remains on the right rail.

## Header divider invariant

The header's bottom border is the horizontal divider. It is part of the header's fixed box and stays at the same coordinate in expanded and collapsed states. Collapse animates only the body row below it. The border is never hidden, translated, removed, or replaced by a body border, so the collapsed header edge and expanded header/body divider remain exactly aligned.

## Composition classification

The Toolbox and SubToolbox are separate composition scopes because they have different structural base tiers at each breakpoint. Their internal Level 1/2/3 geometry scales from the parent composition ratio; it does not introduce new global picker options.

## Scope boundary

These are reference-library recreations, not a second production Toolbox implementation. They do not change the seven outer intermodules, their hierarchy, the inner subgroup shell, the existing direct primitive specimens or the application-level Toolbox implementation. Their content is mounted as ordinary specimens in the existing Modules group.
