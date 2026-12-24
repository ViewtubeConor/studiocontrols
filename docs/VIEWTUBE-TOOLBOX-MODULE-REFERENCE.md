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

- **Level 0:** the main Toolbox shell and its two-column SubToolbox collection.
- **Level 1:** SubToolbox shells. Desktop rows use two equal columns; each row stretches to equal height so corresponding headers and body boundaries align.
- **Level 2:** framed interior modules, field frames and native select/dropdown controls. Their geometry is reduced relative to the outer shell using a shared level scale.
- **Level 3:** action buttons and dense utility controls, with a smaller height, stroke, radius, typography and icon scale than Level 2.

The examples cover generation, asset handoff, review/analytics and publishing. Every row uses the active primary/secondary pair. Main and SubToolbox headers use primary/secondary face ordering; level-two frames and action buttons continue that pattern. All strokes derive from the active Studio palette pair. The four-direction disclosure glyph remains on the right rail.

## Header divider invariant

The header's bottom border is the horizontal divider. It is part of the header's fixed box and stays at the same coordinate in expanded and collapsed states. Collapse animates only the body row below it. The border is never hidden, translated, removed, or replaced by a body border, so the collapsed header edge and expanded header/body divider remain exactly aligned.

## Composition classification

The Toolbox and SubToolbox are separate composition scopes because they have different structural base tiers at each breakpoint. Their internal Level 1/2/3 geometry scales from the parent composition ratio; it does not introduce new global picker options.

## Scope boundary

These are reference-library recreations, not a second production Toolbox implementation. They do not change the seven outer intermodules, their hierarchy, the inner subgroup shell, the existing direct primitive specimens or the application-level Toolbox implementation. Their content is mounted as ordinary specimens in the existing Modules group.
