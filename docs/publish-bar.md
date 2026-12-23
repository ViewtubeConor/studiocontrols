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

## Rules
- No tier value is declared in `publish-bar.css`; all geometry comes from `tokens.css`.
- Press and hold uses the number-controls timing (350ms delay, 100ms repeat), accelerating to 25ms.
- Events: `publishchange`, `publishschedule` (detail: `{ date, minutes }`).

## Repository changes
1. Add `publish-bar.css`, `publish-bar.js`, `docs/publish-bar.md`, `tests/publish-bar.test.mjs`.
2. In `index.html` add `<link rel="stylesheet" href="./publish-bar.css">` and `<script defer src="./publish-bar.js"></script>`.
3. Add a row to README Architecture and `building-blocks.md`.
4. Run `npm test`.
