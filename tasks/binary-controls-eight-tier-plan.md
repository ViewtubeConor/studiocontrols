# Binary Controls — Eight-Tier Global Sizing Plan

**Repository:** ViewtubeConor/studiocontrols  
**Base:** main  
**Branch:** feat/binary-controls-eight-tier-integration-rebased-2026-12-29  
**Status:** Implemented on the rebased feature branch; PR #402 is open as a draft. Native Node tests and visual verification remain.

## Goal
Connect every Binary Controls specimen to the canonical GLOBAL SIZE setting. Support the eight existing tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro, Titanic. Do not create a binary-only selector, tier registry, or duplicate global token values.

## Main-branch audit
- `tokens.css` already defines all eight tier metric sets and selectors.
- `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` already defines the eight-tier ladder.
- `binary-controls.js` still describes “Twenty Standard 44px specimens.”
- `tests/binary-controls.test.mjs` contains stale five-tier and four-column-at-mobile expectations.
- Binary CSS already consumes shared properties such as `--sc-height`, `--sc-stroke`, `--sc-radius`, and `--sc-focus`; switch proportions are relative to `--sc-height`.

The tiers exist globally; the gap is binary-family integration, layout behavior, and tests/docs that contradict the global contract.

## Family scope
Five designs: round switch, rectangular switch, radio, checkbox, X checkbox. Preserve all four skins (SOLID, COLOR SWAP, BLACK, WHITE), all 20 design/skin specimens, existing interaction, animation, accessibility, and state behavior.

## Tier and layout contract

| Tier | Canonical height | Skin variants per row |
|---|---:|---:|
| Micro | 12px | 4 |
| Mini | 20px | 4 |
| Compact | 28px | 4 |
| Medium | 36px | 4 |
| Standard | 44px | 4 |
| Supreme | 60px | 2 |
| Macro | 76px | 1 |
| Titanic | 92px | 1 |

Density changes arrangement only; it must not remove designs or skins. Density is tier-driven, with responsive behavior as an additional constraint. Narrow viewports may reduce columns further but must not cause clipping, hidden specimens, or horizontal overflow.

## Binary geometry contract
Use canonical variables as the sole tier authority:
- Height: `var(--sc-height)`
- Stroke: `var(--sc-stroke)`
- Radius: `var(--sc-radius)`, except registered shape anatomy
- Focus: `var(--sc-focus)`
- Switch width: `calc(var(--sc-height) * 1.72)`
- Switch handle: `calc(var(--sc-height) * .833333)`
- Switch inset: `calc(var(--sc-height) * .083333)`
- Checkbox/radio footprint: square and tier-derived
- Preserve mark paths, skin color pairings, disabled/focus/selected states and animation.

Treat these as family rules to verify against existing CSS first. Reuse correct existing relationships; do not duplicate or override them unnecessarily. Record exceptions by property and scope.

## Work phases
1. Trace active `index.html` load graph and GLOBAL SIZE propagation. Determine whether root `data-size` inheritance is automatic or requires a narrowly scoped family adapter.
2. Connect initial and dynamically created binary specimens to the active tier. Preserve checked/animation/accessibility state on tier changes.
3. Verify geometry for all five designs at all eight tiers.
4. Implement 4/2/1 specimen density and keep skin headings aligned with specimen columns.
5. Update stale tests; add eight-tier propagation, dynamic insertion, geometry, density, responsive and specimen-count coverage.
6. Add a focused family contract and standalone eight-tier reference HTML; update reference indexes per repository conventions.
7. Run targeted tests and full `npm test`; perform desktop/mobile visual checks.

## Expected files
- `binary-controls.js`: inheritance, dynamic propagation if needed, accurate family description.
- `studio-controls.css`: tier-derived geometry and 4/2/1 matrix layout.
- `app.js`: only if global propagation requires explicit family registration.
- `tests/binary-controls.test.mjs`: replace stale assumptions and add contract tests.
- `docs/binary-controls-eight-tier-contract.md`: family rules.
- `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`: narrow update only if a true normative gap is found; do not duplicate global tier definitions.
- `reference-html/binary-controls/`, `reference-html/README.md`, relevant index: standalone reference and navigation.

Do not overwrite `tasks/plan.md` or `tasks/todo.md`; those belong to the separate overlays-and-feedback work.

## Acceptance criteria
- All five designs inherit all eight global tiers.
- GLOBAL SIZE changes update existing specimens; newly created specimens inherit the current tier.
- No binary-specific tier selector or duplicate tier values.
- Five designs × four skins remain (20 specimens).
- Micro through Standard: four skins per row; Supreme: two; Macro and Titanic: one.
- Geometry, marks, focus, selected, disabled and animation states remain correct.
- Responsive layouts have no clipping or accidental specimen loss.
- Targeted tests and full `npm test` pass.
- Standalone reference opens directly and is indexed.
- No unrelated family regressions, broad overrides or `!important` patches.

## Safeguards
Treat five-tier tests as stale where they contradict canonical global source. Do not shrink large controls with arbitrary transforms. Use one authoritative grid definition for headings and specimens. Keep selectors family-scoped. Verify Micro and Titanic extremes as well as Standard. Record test and visual evidence before review.

## Execution
Use test-driven development: write/adjust failing contract tests before behavior changes, implement the narrowest changes, then run targeted and full suites. Work only on this feature branch, based on main. Do not merge to main without explicit approval.
