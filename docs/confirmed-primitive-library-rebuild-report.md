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

A split shell is a zero-gap grid with a flexible face and square rails sized to the active tier. The outer control owns one black perimeter. A leading rail owns only its right divider; a trailing rail owns only its left divider. Double-split therefore has exactly two dividers. For split buttons, the native button owns the perimeter and the inner face is layout-only (`faceOnly`); rails are not nested interactive buttons.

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

## Appendix A — Detailed source research

The full research document is maintained separately to preserve a focused, independently updateable source audit. It is incorporated into this report by reference above; do not treat this report's summary tables as a replacement for its source paths, inspected blob identifiers, detailed interaction contracts, and discrepancy notes.

