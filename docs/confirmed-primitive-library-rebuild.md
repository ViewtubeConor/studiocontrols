# Studio Controls — Confirmed Primitive Library Rebuild

**Repository:** ViewtubeConor/studiocontrols  
**Phase:** 1 — Direct Primitives (first pass complete); 2 — Compositions (added 2026-12-30)  
**Status:** Source research documented; first implementation and contract-test pass completed; browser parity verification remains open  
**Upstream reference:** ViewtubeConor/Viewtube, branch `fix/studio-controls-regression-recovery-2026-10-31` (repository default at research time).  
**Rule:** ViewTube is a visual/behavioral source reference. No upstream runtime dependency is added to this standalone project.

## Objective

Reconstruct the source-backed Studio design system for exactly five Direct Primitive designs (Phase 1). Prefer the current production token and primitive contracts over old screenshots, historical notes, or the previous standalone prototype. Keep adjacent families and retired accordion patterns out of Phase 1 scope; compositions are covered by Phase 2 below.

## Five designs and source-supported variants

1. **StudioSplitButton** — one native button owns the single outer perimeter; shared split-face anatomy supports `none`, `left`, `right`, and `double`. This standalone API absorbs the old `StudioButton`/split-button naming family per D1; rails are decorative spans inside the button, never separate nested buttons.
2. **StudioTextInput** — one native input family with `simple`, `floating-label`, and `fixed-label` presentations. It is not a generic split-rail input; `StudioSplitLeftTextInput` and SideTextCounter are adjacent source families and are outside Phase 1.
3. **StudioDropdown** — one single-select listbox family. The standalone preview exposes four shared-shell rail arrangements: `none` (inline chevron), `left` (leading secondary icon rail + inline chevron), `right` (trailing chevron rail), and `double` (leading icon + trailing chevron rails). The upstream production API specifically names `default`, `simple`, and `split-left`; `split-left` is the double-rail icon/chevron composition. The other two preview arrangements are compositions of the same documented shell, not claims that the upstream API exports four split enum values.
4. **StudioTopSplitModule** — non-collapsing header/body module with `none`, `left`, `right`, and `double` header layouts; `default` and `accent` header tones. Its body is a distinct white region.
5. **StudioCollapsingTopSplitModule** — production collapsing counterpart, built with native `details/summary` semantics. The disclosure is a trailing secondary rail for `none` and `left`; `left` additionally has its leading icon rail. `right` has one trailing disclosure rail; `double` has leading and trailing rails. It is not the retired split-rail accordion.

## Canonical global token contract

The machine-readable source is `src/studio-ui/tokens.ts`, especially `STUDIO_GLOBAL_DEFAULTS`, `STUDIO_COLOR_ROLES`, `STUDIO_CONTROL_SIZE_BASE`, `STUDIO_DROPDOWN_TOKENS`, `STUDIO_DROPDOWN_MENU_TOKENS`, and `STUDIO_FOCUS_INTERACTION_TOKENS`.

| Tier | Height | Border | Radius | Type / icon | Text stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 0.5px | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.4px | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 0.4px | 0.65px |

Global rules: Inter/system font stack; weight 1000; uppercase; letter-spacing 0 in the current token object; line-height 1; full-row width; zero internal split gap; 4px external spacing unit; no shadow, lift, or shell movement; clipped single-line overflow. Width is full-row by default; intrinsic/content width is a named, source-backed exception only.

**Source discrepancy:** an older section of `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md` describes `-0.02em` tracking, including Micro. The current `STUDIO_GLOBAL_DEFAULTS` and `STUDIO_CONTROL_SIZE_BASE` objects both specify 0. This implementation follows the current machine-readable token source and records the discrepancy rather than silently mixing values.

## Palette, primary/secondary roles and states

- Primary is `--pair-a`; secondary is `--pair-b`. They are active toolbox pair variables, not fixed per-component colors.
- Upstream fallback values observed in the control system are primary cyan `#36e0f6` and secondary coral `#ff7f6b`. These are fallbacks only; the live pair variables take precedence.
- The 12-stop ViewTube spectrum is `#FA618A`, `#FF7F6B`, `#FFA85C`, `#FFDA47`, `#C0F240`, `#3FEE56`, `#4EE4BE`, `#36E0F6`, `#528FFA`, `#A467F4`, `#F55EFC`, `#FF7AC8`. Active pair selection is resolved by the host toolbox palette; this standalone preview does not invent a new fixed A/B pair.
- Split rails use secondary fill and square corners. The face uses primary fill. Accent module tone is source-backed `#ffda47`.
- Canonical split geometry uses a black outer perimeter and black single dividers. The source control tokens explicitly define the border role as black; the separate no-black widget/dashboard rule is not a Studio Controls rule.
- Editable fields rest with a 50% white / 50% primary fill, primary text/glyph stroke, primary caret and persistent primary inset stroke. Focus changes the fill to 85% white / 15% primary, text/glyph stroke to black, retains the primary caret/inset, and draws a secondary outline at 65% of the tier border width with 0px offset. The outline/text/fill transition is 500ms; interaction focus hold is 1500ms where that focus helper is used.

## Shared split-shell anatomy

- Full-row shell, `min-width: 0`, `gap: 0`; the flexible center face takes remaining width.
- The visible rail face is square at `--sc-rail-size` (tier height minus both perimeter strokes); the grid track adds one divider stroke.
- The shell/button owns exactly one outer perimeter. Inner rails own only their divider: start rail `border-right`, end rail `border-left`.
- Double split has two rails and exactly two dividers. No duplicated face perimeter, adjacent borders, white seam, or shadow compensation.
- Button uses the split shell in `faceOnly` mode: its native button owns the perimeter and the inner face is a layout-only composition.
- Split button face is primary; rails are secondary; rails and glyphs are square/centered.

## Text input family

- One native `input` with simple, floating-label and fixed-label wrappers; all inherit the global tier typography (Supreme 52, Standard 38, Compact 24, Mini 17.5, Micro 10).
- Floating label is 80% of the input font size and raises on focus or non-empty value; raised offset ratio is 1.2.
- Fixed label is an independent, top-left secondary label chip, not an inline placeholder. Upstream standard contract: 20px label height, 14px type, 3px stroke; compact: 14px height, 9px type, 2px stroke.
- The field keeps a block caret, zero tracking and no right padding. Typed value/placeholder can reach the right field edge; the left inset remains.
- The input border is black; primary inset is a separate inner stroke. Focus outline is secondary and does not shift layout.

## Dropdown family

- Upstream `StudioDropdown` has default/simple/split-left variants; default menu is a listbox and split-left composes a leading icon rail plus trailing chevron rail through `StudioSplitShell` in faceOnly mode.
- Menu offset: 8px below trigger; padding: 4px; row gap: 3px; menu fill: primary; row fill: white; selected row: secondary; row border: one control stroke; menu and row radii follow the active tier; menu max-height 280px.
- Dropdown chevron token sizes: Supreme 38px, Standard 28px, Compact 18px, Mini 14px, Micro 8px. Chevron stroke: Supreme 3.41, Standard 2.5, Compact 1.65, Mini 1.2, Micro 1.
- Interaction contract: click/Enter/Space toggles; ArrowDown/ArrowUp open and move active item; Home/End move to first/last enabled item; Escape closes; pointer outside closes; selection updates controlled/uncontrolled value and closes. The original production component tracks active options; this standalone build provides equivalent preview interactions and visible active/selected states.

## Modules

- Top split module defaults to Compact size upstream, is full-row, and has a single black outer perimeter. The header is primary by default; accent tone is yellow `#ffda47`. Rails are secondary and square. Header bottom is one black divider. The content body is separate white with 8px padding / 14px text at standard and 6px / 12px at compact.
- Collapsing counterpart defaults to Compact size and closed. Native `details/summary` supplies disclosure keyboard semantics. A trailing chevron/disclosure rail remains present in the none/left forms; left adds a leading icon rail. Open-state chevron rotates through the shared 180ms chevron motion contract. This standalone implementation preserves the semantic open/closed behavior and rotation; the detailed drop-rise/press-pop animation is not yet claimed as pixel-identical.

## Source authority and inspected revisions

Inspected from the ViewTube repository default branch at research time. File blob SHAs are recorded so this audit can be repeated against a later upstream revision.

| Upstream source | Inspected blob SHA / scope |
|---|---|
| `src/studio-ui/tokens.ts` | `2872f69f08ece4a6d0250442b84e85673b9ab58` — global defaults, color roles, size tiers, dropdown/focus tokens |
| `src/studio-ui/primitives/StudioControls.tsx` | `40a68cb891cd6c28ad9d23e5bc163202b84a41da` — StudioSplitShell, StudioTopSplitModule, StudioCollapsingSplitModule, StudioDropdown |
| `src/studio-ui/primitives/StudioTextInput.tsx` | `c8d7cbe7ffb3d842cf1be9b245efd659532eb261` — simple/floating/fixed native input API |
| `src/studio-ui/index.ts` | `5e798b7f33c9084972267c80ad53965ac9b93bc0` — CSS entry and public exports |
| `src/styles/studio-control-entry.css` | `41b9e7f6f5d4fe2d66ed869b3f8db97ca08abbd2` — actual imported CSS cascade |
| `src/styles/studio-control-system.css` | `bf01fdb2d3248a0a7b332c2f1970670279a61c88` — shared tier, fields, dropdown and module rules |
| `src/styles/studio-control-fields.css` | inspected — input field border/focus/inset contract |
| `src/styles/studio-split-foundation.css` | inspected — grid, one perimeter and rail dividers |
| `src/styles/studio-split-button-geometry.css` | `7f002790e09ea1dc15499f02c93ad026880d653` — faceOnly button perimeter and rails |
| `src/styles/studio-chevron-dropdowns.css` | inspected — trigger grid and centered label |
| `src/styles/studio-chevron-motion.css` | inspected — shared chevron size, 180ms rotation and drop-rise motion |
| `src/styles/toolboxPalette.ts` | inspected — 12-stop palette and dynamic pair resolution |
| `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md` | `73cdf2ab75e08efb3b4bf0224b84e85673b9ab58` — normative defaults and known doc/token discrepancy |

The canonical stylesheet is not a single file: `studio-control-entry.css` imports generated variables, shared system/core, split foundation, fields, refinements and final geometry layers. The standalone project intentionally condenses the behavior into one owned stylesheet but must not reproduce the upstream late-override cascade.

## Phase 2 — Compositions

Added 2026-12-30. Phase 2 admits compositions built from existing Studio Controls building blocks. It does not change the five Phase 1 primitives.

- **StudioVaultSplitGrid (Vault Split Rail Grid)** — specified in [vault-split-grid.md](vault-split-grid.md); source in `vault-split-grid.js` and `vault-split-grid.css`.
- **Modes:** the same composition replaces the Vault page designs in grid, masonry and list modes.
- **Short-row list variant:** for list mode, rows are much shorter. The type badge and pin strip are hidden, and smaller checkboxes are used. Assets are still shown.
- **Status:** planned. The list variant, reference HTML under `reference-html/vault/`, and inventory entry are pending. Browser verification at all global tiers remains open.

## Verification and acceptance

- [ ] Five tiers render at exact dimensions, stroke, radius, type, icon and focus widths.
- [ ] Global size selector updates every specimen.
- [ ] Pair A/B variables drive primary and secondary roles; fallbacks are visibly identified as fallbacks.
- [ ] Split button has one perimeter and one divider per rail boundary.
- [ ] Text input variants retain correct native semantics, label geometry, caret, zero tracking and no right inset.
- [ ] Dropdown menu spacing, selection, keyboard navigation, outside dismissal and focus restoration work.
- [ ] Top split module renders four header layouts, default/accent tones and separate white body.
- [ ] Collapsing module uses native details/summary, correct rail mapping and expanded/collapsed content.
- [ ] Node contract tests pass.
- [ ] Browser computed-style and screenshot comparison against ViewTube is completed before visual parity is certified.


## Documentation and delivery status update — 2026-12-20

The source research is now part of the formal project report and remains available as a detailed standalone technical appendix. Keep these three documents synchronized:

- **[Rebuild report](confirmed-primitive-library-rebuild-report.md)** — executive findings, source-backed design contract, implementation status, decisions, known discrepancies and remaining verification.
- **[Source research and implementation blueprint](source-research-and-implementation-blueprint.md)** — detailed upstream file paths, inspected blob revisions, token values, CSS entry/import order, primitive behavior and source discrepancies.
- **This plan** — implementation scope, sequencing, acceptance criteria and next actions.

### Updated phase status

| Workstream | Status | Evidence / next action |
|---|---|---|
| Upstream source audit | Complete for the five-design scope | Detailed source paths and inspected revisions are recorded in the research blueprint. |
| Global tokens and five tiers | Implemented; contract-checked | Verify computed browser values against ViewTube at all five tiers. |
| Palette pair and field states | Implemented as source-led tokens/styles | Verify live host `--pair-a` / `--pair-b` propagation and resting/focus computed styles. |
| Split-button shell | First implementation present | Screenshot-check one perimeter, square rails and one divider per boundary. |
| Text input variants | First implementation present | Compare simple/floating/fixed labels, block caret and zero right inset. |
| Dropdown | First implementation present | Compare production menu geometry, keyboard flow, focus restoration and chevron motion. |
| Top split module | First implementation present | Compare all four layouts, both tones and white body. |
| Collapsing top split module | First implementation present | Confirm native details/summary mapping and chevron behavior. |
| Automated contract tests | Passing in latest checked Actions run | Keep tests green after visual corrections. |
| Browser visual parity | Not yet verified | Capture and compare source/standalone screenshots and computed styles. |

### Updated implementation sequence

1. Preserve the five-design Direct Primitives boundary for Phase 1 and use the research blueprint as the source-of-truth reference. Phase 2 compositions are added separately and do not alter the Phase 1 primitives.
2. Complete browser comparisons at Supreme, Standard, Compact, Mini and Micro; include the requested Standard and Compact module layouts and accent tone.
3. Correct measured differences in global geometry, pair colors, input field/focus states, split rail boundaries, dropdown/menu/chevron behavior and module body/header.
4. Add or adjust contract tests for every source-backed correction; retain native input, button and details/summary semantics.
5. Record screenshot/computed-style evidence in the rebuild report and update the acceptance checklist below.
6. Only then mark visual parity complete. Keep the pull request open until the user explicitly authorizes merge.

### Acceptance checklist status clarification

The Node contract test suite has passed. This satisfies only the automated source-contract gate; it does **not** satisfy the browser comparison gate or establish pixel-perfect parity. Any acceptance item requiring visual/computed-style comparison remains open until evidence is added to the report.
