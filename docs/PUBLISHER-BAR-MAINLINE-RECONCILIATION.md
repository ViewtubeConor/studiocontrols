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
- The Schedule Now action row contains only its button; the expired-time warning and its reserved status space are removed.
- HOUR and MIN are plain semantic composition headings, centered above their own three-column grids with matched tier-relative sizing and controlled spacing. They do not use the Fixed Label Element factory or label-chip styling.
- Past date/time choices are disabled in the hour/minute grids. On the current date, an hour is disabled when no five-minute option remains in that hour, and minute choices are disabled when they are no longer in the future. Future dates remain fully selectable.
- Availability refreshes every 30 seconds while mounted. Schedule Now is disabled whenever the selected date/time is unavailable, without rendering an explanatory status message.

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
