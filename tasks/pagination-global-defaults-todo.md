# Studio Pagination — Global Defaults & Tier Integration Todo

**Status:** Planning only.
**Plan:** [pagination-global-defaults-plan.md](./pagination-global-defaults-plan.md)
**Target:** `ViewtubeConor/studiocontrols` `main`
**Working branch:** `plan/pagination-global-defaults-2026-12-29`
**Related merged work:** PR #403 added the Pagination composition to main. This todo covers global-default integration only; it does not recreate the component.

## Phase 1 — Baseline and global contract
- [ ] Confirm current `main` source and merged Pagination implementation before coding.
- [ ] Trace the global size selector and record the canonical eight-tier token map.
- [ ] Trace global typography, text formatting, palette pair, stroke, focus, and disabled settings.
- [ ] Verify whether Pagination instances update when global settings change.
- [ ] Record all Pagination-local values that duplicate canonical defaults.
- [ ] Confirm Segmented Button Group selectors and divider/perimeter conventions.
- **Checkpoint:** documented token map and ownership table; no implementation changes yet.

## Phase 2 — Canonical navigation rails
- [ ] Verify First and Last use the canonical double-chevron Rail Elements API.
- [ ] Verify Previous and Next use the canonical single-chevron Rail Elements API.
- [ ] Remove local SVG/rail geometry fallbacks where the canonical API supports the required behavior.
- [ ] Ensure each navigation face remains exactly 1:1 at Micro, Mini, Compact, Medium, Standard, Supreme, Macro, and Titanic.
- [ ] Verify canonical focus, disabled, pressed/held, pointer-cancel, and lost-capture behavior.
- [ ] Add tests proving Pagination does not redefine rail geometry or glyph paths.
- **Checkpoint:** all four navigation controls are canonical square Rail Element instances.

## Phase 3 — Flexible page-number cells
- [ ] Separate page-face selectors from navigation-button selectors.
- [ ] Give page faces a minimum square footprint derived from the active global tier.
- [ ] Allow page faces to grow horizontally to fit their content.
- [ ] Remove fixed width/max-width constraints that can clip or truncate page labels.
- [ ] Verify typography inherits every global text-format setting.
- [ ] Test all eight tiers with representative narrow and wide labels.
- **Checkpoint:** page cells are square-or-wider, never clipped, and never force navigation geometry.

## Phase 4 — Global settings and segmented composition
- [ ] Wire every Pagination specimen/instance to the active global size setting.
- [ ] Verify live updates when the global tier changes, without reload or stale state.
- [ ] Verify live global palette-pair and typography/text-format updates.
- [ ] Align shared outer perimeter and dividers with Segmented Button Group conventions.
- [ ] Keep Pagination as a single horizontal row at all viewport/container widths.
- [ ] Preserve control dimensions and use horizontal overflow; do not wrap or shrink.
- [ ] Confirm no duplicate global token values, local tier ladder, or `!important` patches were introduced.
- **Checkpoint:** global defaults own all shared presentation; Pagination owns only composition layout and pagination behavior.

## Phase 5 — Tests, reference, and handoff
- [ ] Add automated tests for global selector synchronization and eight-tier token resolution.
- [ ] Add tests for square nav rails and flexible page-cell minimums/content growth.
- [ ] Add regression tests for global typography, text formatting, palette pair, focus, disabled, and pressed/held states.
- [ ] Update the standalone reference with all eight tiers and representative global text settings.
- [ ] Update `docs/studio-pagination.md` to record the final source-of-truth and ownership contract.
- [ ] Run the full repository test suite and relevant CI checks.
- [ ] Perform browser QA at all eight tiers and narrow widths.
- [ ] Record visual/interaction verification evidence in the implementation PR.
- [ ] Submit implementation through a separate feature branch and PR; do not merge without explicit approval.

## Final acceptance
- [ ] All acceptance criteria in the plan are satisfied.
- [ ] Pagination is globally controlled and has no duplicate design authority.
- [ ] All four nav controls are canonical 1:1 rails.
- [ ] Page cells remain readable and expand without clipping.
- [ ] Existing Segmented Controls, Rail Elements, and other families have no regressions.
- [ ] Tests, CI, and browser QA are documented.
