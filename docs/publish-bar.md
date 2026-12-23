# StudioPublishBar

A video publish date and time bar: a split trigger (date 2/3, time 1/3) that opens a calendar and time panel.

## Composition (no new primitives)

| Part | Library building block |
|---|---|
| Trigger shell | `.sc-control.sc-split-shell` |
| Calendar / clock icon sections | `.sc-rail.sc-split-rail` (rail track = `--sc-split-rail-track`) |
| Date and time text | `.sc-split-label.sc-face` (weight 1000, tier font size and text stroke) |
| Minute up/down chevrons, AM/PM | `.sc-word-rail` + `.sc-side-action` (as in number-controls.js) |
| Panel | `.sc-menu`; rows and days are `.sc-option` |
| Schedule button | `.sc-control.sc-button` |

## Geometry
- Every rail is a square face (tier height minus both strokes) plus one divider stroke, so its track is `--sc-split-rail-track` wide. The library `.sc-rail` max-width cap is overridden so the divider fits inside the track.
- Only the outer calendar rail and the AM/PM rail take the corner radius (`radius - stroke`). The clock and chevron rails are square.
- Rail icons use `min(var(--sc-font-size), 90%)` with the tier icon stroke and no vertical offset.
- The date face shows month/day numerals only (for example `12/24`) with half-stroke horizontal padding. The weekday stays in the aria label and the footer.
- Quick days are tall options: the name sits on top and a larger M/D date sits underneath.
- Hours (1-12) and minutes (in 5s) are three-per-row grids that show in full without scrolling. The month and year header uses the full tier font size.
- The time part sizes to its content and reserves the width of `12:58`, so stepping never moves the rails. The date part takes the remaining width. The parts stack only when the container is narrower than the bar's own minimum at that tier.

## Rules
- No tier value is declared in `publish-bar.css`; all geometry comes from `tokens.css`.
- Press and hold uses the number-controls timing (350ms delay, 100ms repeat), accelerating to 25ms.
- Events: `publishchange`, `publishschedule` (detail: `{ date, minutes }`).

## Repository changes
1. Add `publish-bar.css`, `publish-bar.js`, `docs/publish-bar.md`, `tests/publish-bar.test.mjs`.
2. In `index.html` add `<link rel="stylesheet" href="./publish-bar.css">` and `<script defer src="./publish-bar.js"></script>`.
3. Add a row to README Architecture and `building-blocks.md`.
4. Run `npm test`.
