# Publisher Bar Mainline Reconciliation

## Canonical library placement

- The Publisher Bar is registered exactly once in the **Dropdowns** group through `[data-primitive-family="publish-bar"]`.
- It is not duplicated in Compositions.
- The library registration mounts the bar closed (`create({ open: false })`) and appends its containing specimen before interaction.

## Trigger and open-menu contract

- The Publisher Bar uses the complete `.pb-bar` as the menu anchor.
- Shared dropdown menus default to trigger width. A caller may set `data-sc-layer-width` before attachment to explicitly request another width mode.
- CSS anchor positioning uses `anchor-size(width)`; the non-anchor fallback measures the trigger and uses the same trigger-width default.
- The panel is opened through the shared native Popover top layer, so it escapes clipping ancestors and remains above adjacent library specimens.
- The panel remains scrollable within the viewport; no scripted page scrolling is used.

## Menu composition

- Calendar section first.
- Hour and minute sections second, side by side.
- Each hour/minute section uses a two-column, equal-width option grid.
- Quick date shortcuts remain a compact three-column row: Today, Tomorrow, Next Day.
- Footer retains the Schedule Now action and only displays the expiry warning when relevant.

## Global size tiers

- Publisher geometry consumes shared Studio tokens; no local tier dimensions are defined in `publish-bar.css`.
- Responsive trigger stacking is scoped to the resolved composition tier and covers all eight tiers.
- The menu remains trigger-width at every tier; only the trigger's internal date/time parts stack when the container cannot fit the split-rail geometry.

## Reconciliation changes in this branch

- Changed the shared dropdown-layer default from a Publisher-specific content-width exception to trigger width, while preserving explicit per-menu overrides.
- Consolidated Publisher time-section styling into one explicit responsive grid rule, avoiding a combined selector that obscured the effective layout contract.
- Removed superseded duplicate responsive breakpoint blocks.
- Repaired the Publisher library registration test's invalid escaped-template-literal syntax.
- Updated Publisher layout and shared dropdown tests to assert the intended trigger-width and stacked calendar/time layout.

## Verification

Latest CI on this branch confirms the Publisher-specific registration, responsive eight-tier coverage, three-day shortcut, two-column time layout, trigger-width panel, fallback-width override, Schedule Now, and native top-layer tests all pass. Both workflow suites still fail on unrelated repository tests; the primitive suite reports 34 failures, including pre-existing family, split-rail, text-box, segmented-control, and global sizing contracts.

Do not merge while the full repository checks remain red. Triage the remaining failures against the current-main baseline separately rather than masking them by weakening tests. The Publisher-specific contracts are passing on this branch.
