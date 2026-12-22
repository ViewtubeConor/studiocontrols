# Tag editor

`StudioTagEditor` lives in a `StudioContainer` (`.sc-text-box.sc-container`).

- The active row is a split-right text input. Its secondary + section is the add button; Enter also adds.
- Adding a tag keeps the same input element as the badge label. The input box (border, fill, inset stroke and + section) fades out over `--sc-focus-fade` (500ms, ease-out) while the closeable badge pill and close circle fade in, so the text does not move. The pill starts at the input's left edge and is sized from the measured text start and width plus the badge ratios (0.3 gap, 0.8 circle, 0.1 inset of the rail size).
- The + icon pulses slowly (2.8s, scale 1 to 1.22) only while the input has text. A click or Enter plays the chevron-rail pop (180ms, scale 1 to 1.24 to 1).
- The close circle swaps colors three times (180ms each), the badge fades over 1s, then the row collapses.
- Duplicate tags are ignored. Tags are limited to 14 characters.
- The editor dispatches `sc-tags-change` with `{ tags }` on the container.
