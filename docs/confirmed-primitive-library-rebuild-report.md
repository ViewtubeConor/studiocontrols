# Studio Controls — Confirmed Primitive Library Rebuild Report

**Repository:** [ViewtubeConor/studiocontrols](https://github.com/ViewtubeConor/studiocontrols)  
**Implementation branch:** `build/standalone-studio-controls-library`  
**Upstream source:** [ViewtubeConor/Viewtube](https://github.com/ViewtubeConor/Viewtube), branch `fix/studio-controls-regression-recovery-2026-10-31` at the time of source inspection  
**Report status:** Source audit documented; first implementation and contract-test pass completed; visual parity verification remains open.

## Executive summary

This report records the source-led reconstruction of the ViewTube Studio Controls Direct Primitive Library. It combines the implementation status and decisions with the detailed source research that establishes the design-system contract.

The scope is deliberately limited to five requested designs:

1. `StudioSplitButton`
2. `StudioTextInput`
3. `StudioDropdown`
4. `StudioTopSplitModule`
5. `StudioCollapsingTopSplitModule`

The standalone project owns its HTML, CSS, tokens, interactions and tests. It does not import ViewTube application runtime code. Upstream files are the authority for visual and behavioral decisions; the standalone project consolidates their winning behavior rather than cloning the entire upstream CSS override cascade.

## Research integrated into this report

The detailed source audit is maintained as a companion research document and is the technical appendix for this report:

**[Source Research and Implementation Blueprint](source-research-and-implementation-blueprint.md)**

It records:
- Exact upstream TypeScript/CSS source paths and inspected blob revisions.
- The public Studio CSS entry and stylesheet import order.
- Five global size tiers and numeric geometry.
- Primary/secondary pair roles and the 12-stop ViewTube palette.
- Resting and focused input states, inset strokes and focus outline rules.
- Split-shell perimeter ownership, square rails and divider placement.
- Native input variants and their label/caret/padding exceptions.
- Dropdown menu geometry, selection colors and keyboard behavior.
- Top split module header/body composition and tone variants.
- Native details/summary collapsing module behavior.
- Source discrepancies, implementation exclusions and remaining parity checks.

The research document is authoritative for detailed source findings. This report summarizes the decisions and tracks delivery; the plan remains the task/acceptance checklist.

## Source-backed design contract

### Global defaults

| Tier | Height | Border | Radius | Font/icon | Focus outline |
|---|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 0.65px |

The current upstream machine-readable defaults specify Inter/system typography, weight 1000, uppercase, zero letter spacing, line-height 1, full-row width by default, zero internal split gap, black perimeter/dividers, no shadow/lift/movement, and 4px external spacing units. Intrinsic/content width is an explicit source-backed exception, not the default.

### Palette and states

- Primary color is the active `--pair-a`; secondary is active `--pair-b`.
- The active pair comes from the host toolbox palette. Cyan/coral values in the source are fallbacks, not fixed global colors.
- Studio Controls use black perimeters and dividers; the separate no-black dashboard/widget rule does not override this source contract.
- Editable fields rest at 50% white / 50% primary, with primary text/glyph/caret and a primary inset stroke.
- Focused fields use 85% white / 15% primary, black text/glyphs, retained primary caret/inset, and a secondary outline at 65% of the tier border width. The transition is 500ms with no layout shift.

### Shared split geometry

A split shell is a zero-gap grid with a flexible face and square visible rail faces sized to `--sc-rail-size` (tier height minus both perimeter strokes). Each grid track adds one divider stroke. The outer control owns one black perimeter. A leading rail owns only its right divider; a trailing rail owns only its left divider. Double-split therefore has exactly two dividers. For split buttons, the native button owns the perimeter and the inner face is layout-only (`faceOnly`); rails are not nested interactive buttons.

### Five designs

| Design | Required source-backed structure |
|---|---|
| StudioSplitButton | Native button perimeter; face-only split composition; none/left/right/double; primary face and secondary rails. |
| StudioTextInput | One native input family; simple/floating/fixed label variants; tier typography; 80% floating label; fixed label chip; zero tracking; no right inset; block caret. |
| StudioDropdown | Single-select menu/listbox; upstream default/simple/split-left variants; shared shell geometry; source menu spacing, selection colors, chevron and keyboard contract. |
| StudioTopSplitModule | Non-collapsing full-row module; four header layouts; default/accent tone; square secondary rails; separate white body. |
| StudioCollapsingTopSplitModule | Separate production collapsible primitive using native details/summary; disclosure rail mapping; not the retired split-rail accordion. |

The standalone showcase may demonstrate shell arrangements that are compositions of the source geometry. It must not mislabel these as additional exported upstream enum variants.

## Implementation status

The standalone repository currently contains:
- `tokens.css` — global size, palette-pair, focus and menu tokens.
- `studio-controls.css` — consolidated standalone control geometry and states.
- `app.js` — five primitive specimens and preview interactions.
- `index.html` — Direct Primitives showcase and global size selector.
- `tests/primitive-contract.test.mjs` — dependency-free contract checks.
- `docs/source-research-and-implementation-blueprint.md` — detailed research appendix.
- `docs/confirmed-primitive-library-rebuild.md` — implementation plan and acceptance checklist.

The latest checked GitHub Actions run completed the `npm test` step successfully. These are source/contract tests, not browser screenshot or end-to-end tests. The PR remains open and unmerged.

## Decisions and known discrepancies

1. Use the current machine-readable upstream token object over older prose when values conflict.
2. Letter spacing is 0 at every tier because the current global defaults and size-base tokens specify 0; older prose describing negative Micro tracking is recorded as a discrepancy.
3. Supreme input type is 52px from the shared token object, despite a component comment rounding it differently.
4. Micro global stroke/radius follow the canonical token object (1px / 2px), not a conflicting local fallback in one module CSS rule.
5. Keep the five-design scope. Split-left text input, SideTextCounter, badges, two-line buttons, switches, checkboxes, sliders, family/group modules, compositions and retired accordion designs are excluded from this phase.

## Remaining work before visual parity can be certified

1. Run browser-based side-by-side comparison against the actual ViewTube specimens at all five size tiers.
2. Verify computed dimensions, typography, stroke widths, radius, inset/focus geometry, palette pair resolution and full-row width behavior.
3. Confirm the active host `--pair-a` / `--pair-b` values flow through without the standalone fallback overriding them.
4. Verify split-button perimeter ownership and exact single-divider placement in all four arrangements.
5. Verify input caret, label movement, fixed-label chip and no-right-inset behavior at each applicable tier.
6. Verify dropdown menu positioning, row geometry, keyboard navigation, selection, outside dismissal and focus restoration.
7. Verify both module tones, all header layouts, separate white body and native disclosure behavior.
8. Match the source chevron drop-rise/press-pop motion if screenshot/interaction comparison confirms it is required for exact parity.
9. Re-run contract tests after any correction and record the browser comparison evidence.

## Linked project documents

- [Implementation plan and acceptance checklist](confirmed-primitive-library-rebuild.md)
- [Detailed source research and implementation blueprint](source-research-and-implementation-blueprint.md)
- [Repository README](../README.md)

---

## Appendix A — Full source research and implementation blueprint

The following appendix embeds the complete technical research document so the report is self-contained. The standalone research file remains maintained as a separate companion document; keep both synchronized when source findings change.

---

# ViewTube Studio Controls — Source Research and Implementation Blueprint

**Research target:** `ViewtubeConor/Viewtube`  
**Inspected branch:** `fix/studio-controls-regression-recovery-2026-10-31` (repository default branch at time of inspection)  
**Standalone target:** `ViewtubeConor/studiocontrols`, branch `build/standalone-studio-controls-library`  
**Scope:** the five requested Direct Primitive designs only.

## Executive findings

The source is not a small five-component package. The public Studio entry imports a layered CSS entry point; TypeScript tokens are the numeric authority; the production primitives own semantics and markup; and the Confirmed Primitive Catalog is the rendered specimen/provenance surface. The standalone rebuild deliberately consolidates the visual rules into one local stylesheet, but must reproduce the winning behavior rather than copying the upstream override cascade.

The five standalone designs are:

1. StudioSplitButton — one native button/perimeter with a face-only split shell.
2. StudioTextInput — native input with simple, floating-label and fixed-label variants.
3. StudioDropdown — single-select listbox; source API variants are default, simple and split-left. The split-left production variant composes an icon start rail and chevron end rail. The standalone specimen additionally demonstrates none/left/right/double shell arrangements.
4. StudioTopSplitModule — non-collapsing header/body module with four header layouts and default/accent tone.
5. StudioCollapsingTopSplitModule — production details/summary counterpart; it is not the retired split-rail accordion.

The former standalone version incorrectly made every primitive a generic four-split shell, used separately clickable rail buttons, used incomplete input variants, and implemented collapsing with a custom click handler. Those behaviors have been replaced with source-aligned anatomy and native semantics.

## Source authority hierarchy

1. `src/studio-ui/tokens.ts`: global defaults, color roles, five size tiers, dropdown and focus tokens.
2. `src/studio-ui/primitives/StudioControls.tsx`: StudioSplitShell, dropdown, button family, top split module and collapsing module markup/props.
3. `src/studio-ui/primitives/StudioTextInput.tsx`: native input API and label variants.
4. `src/styles/studio-control-entry.css`: actual stylesheet import order. This entry imports generated variables, system/core, split foundation, fields, motion, refinements and final geometry.
5. Imported stylesheets: computed visual behavior. Relevant authorities include `studio-control-system.css`, `studio-control-fields.css`, `studio-text-input.css`, `studio-split-foundation.css`, `studio-split-button-geometry.css`, `studio-chevron-dropdowns.css`, and `studio-chevron-motion.css`.
6. `src/styles/toolboxPalette.ts`: spectrum colors and dynamic palette pair resolver.
7. `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`: specimen/provenance surface; not a second primitive implementation.

## Global defaults and five-tier size contract

The current `STUDIO_GLOBAL_DEFAULTS` sets Inter/system font stack, font weight 1000, uppercase, letter spacing 0, line-height 1, primary text/glyph/caret roles, 50% primary field fill at rest, 15% primary field fill on focus, black perimeter, secondary focus outline at 65% of the border width, 0px outline offset, 500ms focus transition, full-row width, no shell movement, zero internal split gap, 4px external spacing unit, and clipped single-line overflow.

| Tier | Height | Border | Radius | Font/icon | Text stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 0.4px | 0.65px |

The source's machine-readable token says Micro stroke 1px and radius 2px. The old prose index has some contradictory table values; prefer the token object. Top split module CSS has a Micro fallback declaration using 1.5px stroke, which conflicts with the global token; the standalone implementation intentionally follows the global token and flags this as a source CSS inconsistency to review visually.

**Tracking discrepancy:** the old defaults/exception index contains a prose claim of `-0.02em` tracking for Micro, but the current `STUDIO_GLOBAL_DEFAULTS` and `STUDIO_CONTROL_SIZE_BASE` specify 0 for every tier. This implementation uses 0.

**Supreme input comment discrepancy:** `StudioTextInput.tsx` has a comment saying 51.82px Supreme, while the shared token object and generated CSS declare 52px. The implementation uses 52px from the canonical token object.

## Color pair system

- Primary: `--pair-a`.
- Secondary: `--pair-b`.
- Perimeter/divider: `#000000`.
- Primary face fill and editable field tint use the active primary pair.
- Split icon/action rails and focus outlines use the active secondary pair.
- Text/glyphs on button faces and rail icons are black in the source Studio Controls system.
- Editable fields use primary text/glyph/caret at rest and black text/glyphs when focused, while retaining the primary inset and caret.
- The actual pair is selected by the active toolbox palette; it is not a hard-coded universal A/B combination.

Observed source fallbacks: Pair A `#36e0f6` (cyan), Pair B `#ff7f6b` (coral). These fallbacks must never override host `--pair-a` / `--pair-b`.

The 12-stop source spectrum is:
`#FA618A` Rose · `#FF7F6B` Coral · `#FFA85C` Orange · `#FFDA47` Yellow · `#C0F240` Lime · `#3FEE56` Green · `#4EE4BE` Teal · `#36E0F6` Cyan · `#528FFA` Royal · `#A467F4` Purple · `#F55EFC` Magenta · `#FF7AC8` Pink.

The separate no-black widget/dashboard instruction does not govern Studio Controls; the source Studio token contract explicitly specifies black borders and dividers.

## Focus and field state contract

Resting input:
- background: 50% white / 50% primary;
- text and glyph stroke: primary;
- caret: primary;
- black perimeter;
- persistent primary inset stroke matching the control border width.

Focused input:
- background: 85% white / 15% primary;
- text and glyph stroke: black;
- caret remains primary;
- secondary outline at 65% of tier stroke;
- outline offset 0px;
- no layout movement;
- 500ms color/outline/fill transition.

The shared interaction focus token includes a 1500ms hold and 500ms outline fade for controls that use the focus helper.

## Shared split geometry

`StudioSplitShell` composes start rail, flexible center label/field, and end rail. The split foundation stylesheet sets a zero-gap grid. The visible rail face is square at `--sc-rail-size`; its grid track adds one divider stroke. The shell owns one black perimeter; rails own only their inner divider. Start rail divider is on its right; end rail divider is on its left. Double split therefore has exactly two dividers.

For buttons, the native button is the perimeter owner. The shared shell is rendered in `faceOnly` mode and contributes children/layout only. The face must not draw a second border. Rails are secondary; the face is primary; no shadow or movement is introduced.

## StudioTextInput exact variants

The TSX API is one native input family:
- `simple`: native input without wrapper label.
- `floating-label`: wrapper + native input + associated label. Label is 80% of field font, raises on focus or non-empty value, and uses the floating offset ratio 1.2.
- `fixed-label`: wrapper + native input + separate permanent top-left label chip. Standard chip is 20px high / 14px font / 3px stroke; Compact is 14px / 9px / 2px. The chip is secondary-filled, black perimeter and uppercase.

All variants share the tier type scale. Input padding is `0 0 0 12px`: right inset is deliberately zero, preserving the block caret and allowing value/placeholder to flow to the field edge. Tracking is 0. The field itself has the black perimeter and a separate primary inset.

The adjacent split-left text input and SideTextCounter families are not the same primitive and are excluded from this phase.

## StudioDropdown

The production `StudioDropdown` has `default`, `simple`, and `split-left` variants. The split-left variant uses `StudioSplitShell` in faceOnly mode with a left icon rail and right chevron rail. The standalone showcase also demonstrates none/left/right/double arrangements using the same source-backed split geometry; those are preview arrangements, not claims of four exported enum variants.

Menu contract:
- top offset: 8px;
- menu padding: 4px;
- row gap: 3px;
- menu fill: primary;
- option fill: white;
- selected option fill: secondary;
- black border at tier stroke;
- menu max height: 280px;
- row height: tier height;
- menu radius follows the tier.

Base dropdown chevron tokens are Supreme 38px, Standard 28px, Compact 18px, Mini 14px, Micro 8px, with base stroke 3.41 / 2.5 / 1.65 / 1.2 / 1. The final imported studio-chevron-motion.css layer overrides rotating dropdown and collapsing-module chevrons to 82% of control height and stroke 2.5; the no-split/left disclosure uses 58% of module height. This standalone build follows that final shared motion layer: 82% for dropdown and split-right rails; 58% for compact disclosure; 180ms drop-rise, 150ms rotation with 30ms delay, and 180ms press-pop. Reduced-motion disables transitions and animations.

Keyboard contract from production `StudioDropdown`: ArrowDown/ArrowUp open and move active option; Enter/Space open or select; Home/End jump to first/last enabled option; Escape closes. Pointer-down outside closes. Selection updates controlled/uncontrolled value and closes.

## StudioTopSplitModule

Production props: `title`, `children`, `split`, `startIcon`, `endIcon`, `sizeVariant`, `tone`, optional `as`. Defaults: split none, Compact size, default tone. Four layouts:
- none: title-only header;
- left: leading square secondary rail + title;
- right: title + trailing square secondary rail;
- double: leading and trailing square secondary rails.

Outer module fills row width and owns one black perimeter. Header is primary by default; accent tone is `#ffda47`. Header bottom divider is black. Body is separate white; standard padding/font is 8px / 14px, compact is 6px / 12px. This is a non-collapsing module, not an accordion.

## StudioCollapsingSplitModule

Production uses native `<details>` and `<summary>`, defaults to Compact size, double split, closed, default tone. The trailing disclosure is a secondary rail:
- none: title + trailing disclosure rail;
- left: leading icon rail + title + trailing disclosure rail;
- right: title + trailing disclosure rail;
- double: leading icon rail + trailing disclosure rail.

The right rail defaults to the chevron unless an explicit end icon is supplied. Native details/summary supplies keyboard behavior. Shared chevron motion is owned by `studio-chevron-motion.css`.

## CSS entry and consolidation strategy

The source `studio-control-entry.css` imports generated size variables first, then shared focus contract, control system/core, split foundation, field rules, motion, and multiple later parity/refinement/geometry sheets. This cascade is a source fact, not an architecture to copy. The standalone project consolidates only the relevant winning rules into `studio-controls.css` and keeps `tokens.css` as its single local token authority.

## Inspected source references

Line numbers below refer to the inspected upstream file versions at the time of research.

| Source | Lines | Relevant contract |
|---|---:|---|
| `src/studio-ui/tokens.ts` | 4–43 | global defaults, field rest/focus, pair roles, flat interaction |
| `src/studio-ui/tokens.ts` | 48–62 | five tier numeric values |
| `src/studio-ui/tokens.ts` | 95–125 | dropdown, menu and focus tokens |
| `src/studio-ui/primitives/StudioControls.tsx` | 1490–1525 | split icon section and faceOnly shell |
| `src/studio-ui/primitives/StudioControls.tsx` | 1655–1712 | top split module API and markup |
| `src/studio-ui/primitives/StudioControls.tsx` | 1714–1770 | native details/summary collapsing module |
| `src/studio-ui/primitives/StudioControls.tsx` | 2100–2250 | dropdown API, state and keyboard handling |
| `src/studio-ui/primitives/StudioTextInput.tsx` | 11–74 | native input prop variants |
| `src/studio-ui/primitives/StudioTextInput.tsx` | 74–228 | simple/floating/fixed markup and defaults |
| `src/styles/studio-control-entry.css` | 1–90 | actual CSS import order |
| `src/styles/studio-control-system.css` | 1–130 | global control/tier variables and state |
| `src/styles/studio-control-system.css` | 223–270 | dropdown menu geometry and colors |
| `src/styles/studio-control-system.css` | 445–488 | floating label geometry and raised state |
| `src/styles/studio-control-system.css` | 520–585 | fixed label geometry |
| `src/styles/studio-control-system.css` | 5034–5181 | top module and white body/tone |
| `src/styles/studio-control-system.css` | 5212–5260 | collapsing module disclosure rails |
| `src/styles/studio-text-input.css` | 1–170 | field size, no-right-inset and primary inset |
| `src/styles/studio-control-fields.css` | 1–180 | resting/focus field color and outline |
| `src/styles/studio-split-foundation.css` | 1–130 | zero-gap split grid, one perimeter, rail dividers |
| `src/styles/studio-split-button-geometry.css` | 1–100 | native button perimeter and faceOnly geometry |
| `src/styles/studio-chevron-dropdowns.css` | 1–77 | dropdown trigger grid and centered label |
| `src/styles/studio-chevron-motion.css` | 1–171 | shared chevron size, stroke, rotation and motion |
| `src/styles/toolboxPalette.ts` | 1–30 | 12-stop palette values |

### Inspected blob identifiers

- `tokens.ts`: `2872f69f08ece4a6d0250442b84e85673b9ab58`
- `StudioControls.tsx`: `40a68cb891cd6c28ad9d23e5bc163202b84a41da`
- `StudioTextInput.tsx`: `c8d7cbe7ffb3d842cf1be9b245efd659532eb261`
- `studio-control-entry.css`: `41b9e7f6f5d4fe2d66ed869b3f8db97ca08abbd2`
- `studio-control-system.css`: `bf01fdb2d3248a0a7b332c2f1970670279a61c88`
- `studio-split-button-geometry.css`: `7f002790e09ea1dc15499f02c93ad026880d653`
- `studio-control-defaults-index.md`: `73cdf2ab75e08efb3b4bf0224b84e85673b9ab58`

## Remaining verification

The source audit is now sufficient to implement the structural and token contract. It is not proof of pixel parity. Remaining work is browser-based computed-style/screenshot comparison at all five tiers, checking the upstream/standalone palette pair side-by-side, and matching the precise chevron drop-rise/press-pop motion if exact animation parity is required.

