# StudioPublishBar

A video publish date/time composition with a full-width responsive split trigger and an open calendar/time dropdown.

## Composition (reuse canonical Elements and primitives)

| Part | Library building block |
|---|---|
| Trigger shell | `.sc-control.sc-split-shell` |
| Calendar / clock icon sections | `.sc-rail.sc-split-rail` (rail track = `--sc-split-rail-track`) |
| Date and time text | `.sc-split-label.sc-face` |
| Date increment/decrement | `StudioChevronButtons.createRail` using the canonical vertical up/down chevron rail |
| Month/year navigation | `StudioChevronButtons.createRail` using the canonical horizontal left/right chevron rail |
| HOUR / MIN labels | `StudioFieldLabels.createFixedLabel` |
| Minute up/down chevrons, AM/PM | `.sc-word-rail` + `.sc-side-action` |
| Panel, rows and day cells | `.sc-menu` and `.sc-option` |
| Schedule button | `.sc-control.sc-button` |

## Calendar navigation

- The calendar header has one month/year controller showing the current month and year together.
- Its only navigation control is the canonical horizontal arrow-toggle primitive: one left chevron and one right chevron, created by `StudioChevronButtons.createRail`.
- The arrows move the visible calendar by one month; previous-month navigation is disabled at the current month.
- There are no separate month/year dropdowns, disclosure buttons, or duplicate navigation arrows.
- The date trigger has its own canonical up/down chevron rail to move the selected date forward or backward by one day; the previous-day action is disabled at today.
- Today / Tomorrow / Next Day shortcuts, 42 date cells, and UTC-safe date arithmetic remain intact.
- Selecting any quick-date shortcut closes the menu immediately.

## Geometry and typography

- The trigger shell is always 100% of its available container width, whether its date/time sections occupy one row or stack into separate full-width rows.
- On a single row, each section retains its natural content width; when responsive tier breakpoints stack them, each section and its face expands to the full row width.
- The time face reserves the width of `12:58` so minute stepping does not shift the rails.
- Hour and minute grids remain adjacent, with three buttons per row in each grid.
- Numeric hour/minute button text and calendar day numerals are 30% smaller than their previous rendered sizes.
- HOUR and MIN use the shared Fixed Label Element factory from `field-labels.js` and are promoted exactly one Field Label size tier above the composition tier (Titanic remains capped at Titanic).
- The time row removes vertical padding and inter-label margins; only the label's own tier-sized height remains before its option grid.
- Rail geometry, strokes, radii, typography and tier metrics continue to come from canonical tokens and shared Element sources.
- The Schedule Now action and its status row appear at the top of the open menu, above the calendar and time sections. A successful Schedule Now activation closes the menu.
- The shared `StudioDropdownLayer` closes any managed open dropdown on an outside pointer interaction (mouse, pen or touch); interactions inside the menu or its trigger do not close it.

## Behavior and events

- Press-and-hold minute stepping retains the number-controls timing (350ms delay, 100ms repeat, accelerating to 25ms).
- Escape closes the dropdown and restores focus to the date trigger.
- Outside pointer interaction closes the dropdown through the shared global menu-layer default and synchronizes expanded state.
- Events: `publishchange`, `publishschedule` (detail: `{ date, minutes }`).

## Tests

Run `npm test` to execute the repository's Node test suite, including Publisher Bar layout, Element-source reuse, arrow-toggle navigation, responsive full-width behavior, and tier-aware label spacing.
