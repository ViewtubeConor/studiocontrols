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
- The actual pair is selected by the active toolbox palette; it is not a hard-coded universal A/B combination. The standalone page exposes two pair selectors backed by the same twelve-stop spectrum so the primary/secondary roles can be inspected interactively; the default preview pair is cyan/coral.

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

`StudioSplitShell` composes start rail, flexible center label/field, and end rail. The split foundation stylesheet sets a zero-gap grid. The visible rail face is square at `--sc-rail-size` (tier height minus both perimeter strokes); its grid track adds one divider stroke so the face remains square inside the shell. The shell owns one black perimeter; rails own only their inner divider. Start rail divider is on its right; end rail divider is on its left. Double split therefore has exactly two dividers.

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


## Canonical shared split geometry correction

The five direct primitives now follow the geometry contract in ViewTube's production split foundation and split-button geometry styles:

- One shared outer shell owns the global tier height, perimeter stroke, corner radius, overflow clipping, primary face and zero-gap grid.
- Every split rail has a square visible secondary-pair face at `--sc-rail-size`. Its grid track adds one divider stroke; the rail is border-box sized to that track, vertically stretched and centred, with one black internal divider on its inner edge.
- Split button, split-left dropdown trigger and collapsing module header use the same shell and rail anatomy. The dropdown and collapsing header differ from the split-left button only by the right-side chevron rail.
- Split-left text inputs use the identical shell and left rail geometry; only the centre track is an editable field with the production tinted resting/focus surfaces and left-aligned text.
- Dropdown menu options use global tier typography and centred text. Split option rows include a separate secondary icon section and black divider; no emoji or decorative glyph text is used.
- Module headers share the split shell geometry. The outer module frame owns the perimeter and the expanded body owns one horizontal divider; the collapsed state retains one outer bottom edge, not a doubled header/body border.
- Chevron glyph sizing and stroke are owned by the shared chevron/rail tokens. Opening uses the current height-scaled drop-and-rise phase (approximately 15px at Standard) and a 450ms rotation, with reduced-motion support.

Source of truth: `src/studio-ui/primitives/StudioControls.tsx`, `src/studio-ui/primitives/StudioTextInput.tsx`, `src/styles/studio-split-foundation.css`, `src/styles/studio-split-icon-section.css`, `src/styles/studio-split-button-geometry.css`, `src/styles/studio-control-split.css`, `src/styles/studio-chevron-dropdowns.css`, and `src/styles/studio-chevron-motion.css` in `ViewtubeConor/Viewtube`.


## Shared split geometry and library icon fidelity

The current-main implementation unifies split buttons, collapsing module headers, dropdown triggers and split text inputs under the same split-shell geometry. It follows ViewTube's split foundation, split-button geometry and control-system styles: one perimeter, square tier-sized rails, one black divider per rail, primary face and secondary rail. The dropdown and collapsing header add a right chevron rail; their split-left treatment otherwise follows the split-left button. Text inputs retain the same rail geometry with the ViewTube field fill, inset primary keyline and left-aligned editable text.

Rail glyphs use Lucide artwork from the ViewTube Studio icon vocabulary: Plus, Search, Settings2 and ChevronDown. Split dropdown options use the Settings2 icon rail and centered global typography. Chevron rotation is 450ms and the Standard-tier opening drop is 15px before returning to rest.


## Shared split geometry and library icon fidelity

The current-main implementation unifies split buttons, collapsing module headers, dropdown triggers and split text inputs under the same split-shell geometry. It follows ViewTube's split foundation, split-button geometry and control-system styles: one perimeter, square tier-sized rails, one black divider per rail, primary face and secondary rail. The dropdown and collapsing header add a right chevron rail; their split-left treatment otherwise follows the split-left button. Text inputs retain the same rail geometry with the ViewTube field fill, inset primary keyline and left-aligned editable text.

Rail glyphs use Lucide artwork from the ViewTube Studio icon vocabulary: Plus, Search, Settings2 and ChevronDown. Split dropdown options use the Settings2 icon rail and centered global typography. Chevron rotation is 450ms and the Standard-tier opening drop is 15px before returning to rest.


## Module header tier height and disclosure seam

Module header content uses `--sc-rail-size`, not the outer tier height. The enclosing module's top perimeter, inner-height header content and one bottom separator compose the complete global tier height. The header owns the visible separator at its bottom edge when expanded; a closed disclosure hides that header separator so the enclosing module frame supplies the closed bottom perimeter. The module body does not add a second top border. Regression coverage is maintained in `tests/primitive-contract.test.mjs`.


## Additional source-backed controls: labeled word toggle and Legend Multi

The standalone library now includes two production designs from ViewTube; Legend Multi is inserted immediately after the canonical StudioDropdown section so both menus stay together:

- **Labeled Double Side Toggle** is a word-control composition, not a dropdown. Its anatomy is two independent `StudioSideToggle` controls with a secondary center cell: `[left side toggle] | SORT BY: / :VIDEOS | [right side toggle]`. The production primitive is `src/studio-ui/primitives/StudioLabeledDoubleSideToggle.tsx`; its two-line center type is 0.42 of the selected control font, weight 1000, line-height 1 and a 0.35px black text stroke. The outer frame owns the perimeter and shared focus treatment.
- **Legend Multi Dropdown** is part of the dropdown menu family. It supports independent multi-selection, a leading selected label, a `+N` count badge, the source solid-skin X-checkbox state, a scrollable options menu and a disabled-when-empty Clear All action. The production implementation lives in `src/studio-ui/primitives/StudioControls.tsx`; its style authority is the Studio control-system and dropdown-geometry CSS. The confirmed authoring guide specifies one full-width 44px Standard specimen and two 28px Compact specimens side-by-side on wide screens, stacked on narrow screens.

The legacy `viewtube-component-library 2.html` file contains the older dashboard `vt-dropdown` contract, not these later Studio primitives. Its dropdown is useful historical context only; the current ViewTube production exports and styles are the source of truth for these two additions.


## Library x2 Legend Multi canonical data

The standalone Legend Multi specimen follows the current generated ViewTube library values: `SERIES A`, `SERIES B`, and `SERIES C`, with `SERIES A` selected by default. The three specimen states are Standard with A selected, Compact with A and B selected, and Compact with C selected. The Legend family is rendered immediately after the canonical StudioDropdown family. The current main branch already contains the 160ms menu entrance, menu visibility accessibility state, and count-badge synchronization; those newer implementations are preserved during this reconciliation.
