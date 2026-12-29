# StudioPublishBar

A video publish date/time composition with a naturally sized split trigger and an open calendar/time dropdown.

## Composition (reuse canonical Elements and primitives)

| Part | Library building block |
|---|---|
| Trigger shell | `.sc-control.sc-split-shell` |
| Calendar / clock icon sections | `.sc-rail.sc-split-rail` (rail track = `--sc-split-rail-track`) |
| Date and time text | `.sc-split-label.sc-face` |
| Month/year selectors | `StudioRailElements.createDisclosureButton` |
| HOUR / MIN labels | `StudioFieldLabels.createFixedLabel` |
| Minute up/down chevrons, AM/PM | `.sc-word-rail` + `.sc-side-action` |
| Panel, rows and day cells | `.sc-menu` and `.sc-option` |
| Schedule button | `.sc-control.sc-button` |

## Calendar navigation

- The month and year selectors live inside the open dropdown calendar header.
- Each selector uses the canonical disclosure/down-chevron Element and exposes `aria-expanded`.
- Month selection displays all twelve months; past months in the current year are disabled.
- Year selection exposes the current year and the next eleven years.
- Selecting a month or year updates the visible calendar and closes the selector.
- Previous/next month navigation, Today / Tomorrow / Next Day shortcuts, 42 date cells, and UTC-safe date arithmetic remain intact.

## Geometry and typography

- Date and time trigger sections use natural content widths; no fractional 2/3–1/3 allocation remains.
- The time face reserves the width of `12:58` so minute stepping does not shift the rails.
- The trigger stacks only at the existing tier/container breakpoints when the natural combined width cannot fit.
- Hour and minute grids remain adjacent, with three buttons per row in each grid.
- Numeric hour/minute button text and calendar day numerals are 30% smaller than their previous rendered sizes.
- HOUR and MIN use the shared Fixed Label Element factory from `field-labels.js`; do not create local label markup or styling.
- Rail geometry, strokes, radii, typography and tier metrics continue to come from canonical tokens and shared Element sources.

## Behavior and events

- Press-and-hold minute stepping retains the number-controls timing (350ms delay, 100ms repeat, accelerating to 25ms).
- Escape closes the dropdown and restores focus to the date trigger.
- Events: `publishchange`, `publishschedule` (detail: `{ date, minutes }`).

## Tests

Run `npm test` to execute the repository's Node test suite, including Publisher Bar layout, Element-source reuse, selector and typography contracts.
