# PK1 — Twin Ledger

A compact two-sided thumbnail comparison composition with two header configurations over one shared module architecture.

- Production: `pk1-twin-ledger.js` / `pk1-twin-ledger.css`, API `window.StudioPK1TwinLedger` (`createSplit`, `createSwitch`).
- Reference: `reference-html/compositions/pk1-twin-ledger-2026-12-30.html` (exploratory).
- Contract test: `tests/pk1-twin-ledger.test.mjs`.

## Shared body

Two equal columns separated by one centre stroke. Each column owns one `StudioThumbnailContainer` (16:9), flush and media-only, using the module perimeter as the single black edge. Selection recolours the container's inset stroke only; it never changes layout.

## Version A — divided double top split

Two equal header halves. The A rail sits on the outer left and the B rail on the outer right; the rails carry the `A` / `B` glyphs. Each half owns an editable title (`contenteditable="plaintext-only"`, placeholder `TITLE A` / `TITLE B`). Clicking a rail, or focusing a title, selects that side: the selected half swaps its rail and title faces, matching the selected split-button treatment.

## Version B — centered StudioRectSwitch

The header is the existing `StudioRectSwitch` `center` layout (PR #229) created through `window.StudioRectSwitch.create`, with endpoint text `A` and `B`. No new toggle is introduced. Unchecked selects A, checked selects B.

## Geometry

All dimensions derive from the shared tier tokens (`--sc-height`, `--sc-stroke`, `--sc-radius`, `--sc-rail-size`, `--sc-split-rail-track`). The CSS declares no tier values. Load order: `studio-thumbnail-container.js` and `rect-switch.js` must precede `pk1-twin-ledger.js`.
