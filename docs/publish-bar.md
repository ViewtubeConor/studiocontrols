# StudioPublishBar

A video publish date/time composition with a full-width responsive split trigger and an open calendar/time dropdown.

## Composition (reuse canonical Elements and primitives)

| Part | Library building block |
|---|---|
| Trigger shell | `.sc-control.sc-split-shell` |
| Calendar / clock icon sections | `.sc-rail.sc-split-rail` (rail track = `--sc-split-rail-track`) |
| Date and time text | `.sc-split-label.sc-face` |
| Date increment/decrement | `StudioChevronButtons.createRail` using the canonical vertical up/down chevron rail |
| Month/year navigation | `StudioWordToggles.createWordControl` using the canonical double-sided Word Controls Arrow Toggle |
| HOUR / MIN labels | Plain semantic Publisher Bar time headings (`.pb-time-heading`) |
| Minute up/down chevrons, AM/PM | `.sc-word-rail` + `.sc-side-action` |
| Panel, rows and day cells | `.sc-menu` and `.sc-option` |
| Schedule button | `.sc-control.sc-button` |

## Calendar navigation

- The calendar header has one month/year controller showing the current month and year together.
- Its only navigation control is the canonical Word Controls Arrow Toggle, created by `StudioWordToggles.createWordControl` with `layout: "arrow"` and `arrowSide: "double"`.
- The controller imports the Word Controls source directly, so its default Studio typography, text formatting, color pair, rail geometry, chevron appearance, focus behavior, interaction focus and arrow-control behavior are inherited without Publisher Bar-specific restyling.
- The shared word-control source supports a directional `canStep` guard. The calendar uses it to prevent navigation before the current month or beyond the supported future range while retaining the canonical Arrow Toggle interaction.
- The arrows move the visible calendar by one month, with month and year changing together across year boundaries.
- There are no separate month/year dropdowns, disclosure buttons, or duplicate navigation arrows.
- The date trigger has its own canonical up/down chevron rail to move the selected date forward or backward by one day; the previous-day action is disabled at today.
- Today / Tomorrow / Next Day shortcuts, 42 date cells, and UTC-safe date arithmetic remain intact.
- Selecting any quick-date shortcut closes the menu immediately.

## Geometry and typography

- The trigger shell is always 100% of its available container width, whether its date/time sections occupy one row or stack into separate full-width rows.
- On a single row, the date and time sections each occupy half of the complete trigger width. Their text faces flex to fill the space remaining after their fixed square rails; because the time side includes the additional AM/PM rail, its text face is correspondingly one rail-width narrower. The AM/PM control remains flush to the far right. When responsive tier breakpoints stack the sections, each section and its face expands to the full row width.
- The time face reserves the width of `12:58` so minute stepping does not shift the rails.
- Hour and minute grids remain adjacent, with three buttons per row in each grid.
- Calendar day, hour, and minute buttons use 82% of the canonical tier height rather than a square face.
- Day numerals and hour/minute values scale with the active tier, then cap to the actual available cell width using container-relative sizing. This keeps two-digit dates and three-character minute values such as `:55` and `:00` fully visible at every tier and trigger width.
- The horizontal month/year arrow rail explicitly overrides the generic vertical `.sc-word-rail` layout; its two buttons each occupy half of the rail, side by side.
- HOUR and MIN are plain semantic composition headings, not Fixed Label Elements. Each is centered over its own three-column grid, with matching tier-relative height, readable type, and one controlled gap before the options. They have no chips, borders, floating offsets, or Field Label factory overrides.
- The hour and minute groups use identical heading-to-grid spacing so both columns align cleanly.
- Weekday abbreviations use a larger tier-relative size with a lighter weight than the date numerals. TODAY / TOMORROW / NEXT DAY labels are slightly larger but use a reduced weight so the date values remain the visual emphasis.
- The Schedule Now action row contains only the action button. There is no expiry-message span, status label, or reserved status space.
- Rail geometry, strokes, radii, typography and tier metrics continue to come from canonical tokens and shared Element sources.
- The Schedule Now action appears at the top of the open menu, above the calendar and time sections. A successful Schedule Now activation closes the menu.
- The menu's vertical section gaps and top/bottom padding are compacted after the section reflow; horizontal panel padding remains tied to the canonical dropdown spacing token.
- The shared `StudioDropdownLayer` closes any managed open dropdown on an outside pointer interaction (mouse, pen or touch); interactions inside the menu or its trigger do not close it.

## Behavior and events

- Past dates are unavailable. On the current date, hour options are disabled when no five-minute choice remains in that hour, and minute options are disabled once their time is no longer in the future. Future dates keep all hour/minute choices enabled.
- Availability refreshes every 30 seconds while the Publisher Bar is mounted, so choices become disabled as time passes without requiring the menu to be reopened.
- Schedule Now is disabled whenever the currently selected date/time is unavailable; no explanatory status message or status-row footprint is rendered.
- Press-and-hold minute stepping retains the number-controls timing (350ms delay, 100ms repeat, accelerating to 25ms).
- Escape closes the dropdown and restores focus to the date trigger.
- Outside pointer interaction closes the dropdown through the shared global menu-layer default and synchronizes expanded state.
- Events: `publishchange`, `publishschedule` (detail: `{ date, minutes }`).

## Tests

Run `npm test` to execute the repository's Node test suite, including Publisher Bar layout, Element-source reuse, arrow-toggle navigation, responsive full-width behavior, and tier-aware label spacing.
