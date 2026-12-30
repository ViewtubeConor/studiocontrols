# A10 — Divided Cell Buttons

**Status:** Merged via PR #439. Kanban integration adds a reusable delegated binding API; browser verification across all tiers remains open.
**Source reconstruction:** `reference-html/studio-controls-kanban-reconstruction.html`, pinned source commit `d808dab03bd29a203b180081e67e8774de31f946`, specimen A10.
**Library placement:** Buttons → Divided Cell Buttons.

## Purpose

A10 is an editable, equal-cell division control. It is distinct from the existing text/icon Segmented Controls family and from Bar Toggle. The five-cell default expresses an ordered level or division value: selecting a cell fills that cell and all preceding cells.

## Anatomy

- One native outer control shell owns the complete perimeter.
- A central cell track owns equal-width cells.
- The default cell count is five; the public factory accepts 1–12 cells.
- Each cell is a native button with an accessible position label.
- Cell boundaries use the canonical global stroke token.
- The first selected cell through the selected value use a solid 100% primary fill; remaining cells use the muted primary mix.
- Optional split icon rails are non-interactive visual regions, not nested buttons.

## Split variants

| Variant | Structure |
|---|---|
| none | Five-cell track |
| left | Canonical left icon rail + five-cell track |
| right | Five-cell track + canonical right icon rail |
| double | Canonical left and right icon rails + five-cell track |
| double-step | Shared plus/minus action rails + five-cell track; minus removes one filled cell and plus adds one filled cell |

Icon rail regions reuse `StudioIcon.rail`. The adjustable double-step variant reuses `StudioRailElements.plusMinusRailMarkup`, the canonical chevron stroke token, and the shared `popChevron` motion helper. All rail tracks use the shared split-rail geometry token. They must not define private rail dimensions.

## Global inheritance

A10 consumes the active global values for height, stroke, radius, font and focus, plus the primary and secondary pair tokens. The library specimen is a normal tier scope and must visibly respond to all eight global tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic.

Do not add a local tier table or hard-code tier-specific dimensions in A10. The active global tier remains the sole source of geometry.

## Interaction contract

- Selecting cell N sets the value to N and fills cells 1 through N.
- In `double-step`, the left minus button decrements the filled-cell count by one and the right plus button increments it by one, clamped between zero and the total cell count. Both controls use the shared chevron pop-growth motion and remain keyboard-operable native buttons.
- The selected endpoint exposes `aria-pressed="true"`; other cells expose false.
- ArrowLeft / ArrowRight move to adjacent cells and commit the corresponding value.
- Home / End move to the first / last cell and commit the value.
- The group accessible name reports the current value and maximum.
- A bubbling `studio:change` event reports `{ value, max }`.
- `StudioDividedCellButtons.bind(root)` delegates pointer and keyboard behavior for any descendant A10 control, including controls composed outside the standalone specimen.
- `create({ split, cellCount, value, label, size, sizeTierOrigin, sizeTierScaling })` emits canonical size metadata. Use `follow-base` for a badge/control shell that follows its composition, or `preserve-ratio` with an immutable origin tier for a proportionally scaled child.
- Read-only division displays are separate presentations and must not be implemented by disabling the interactive A10 control.

## Canonical source files

- `divided-cell-buttons.js` — factory, reusable delegated binding, mount, interaction and keyboard contract.
- `divided-cell-buttons.css` — A10 layout and cell treatment, consuming global tokens.
- `index.html` — asset loading.
- `library-groups.js` — Buttons subgroup registration.
- `tests/divided-cell-buttons.test.mjs` — source, tier inheritance, variant and accessibility contract tests.

## Verification status

Automated tests and browser visual QA must run in CI before this implementation is considered fully verified. Confirm all eight tiers, all four split variants, focus visibility, keyboard operation, and the library's existing regression suite.
