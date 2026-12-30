# Kanban Composition — A10 / C4 / C5 Integration

## Status
Implemented on `feat/kanban-composition-integrate-a10-c4-c5-2026-12-30`. Focused source-contract tests are included; browser visual review and runtime interaction QA remain open.

## Source and intent
The integration follows the pinned reconstruction at `reference-html/studio-controls-kanban-reconstruction.html` (commit `d808dab03bd29a203b180081e67e8774de31f946`). The Kanban board is a first-class Studio **Composition**. It consumes the promoted library designs rather than keeping private copies of their markup or styling.

## Composition contract
- Primitive ID: `StudioKanbanComposition`.
- Immutable composition reference: **Standard**.
- Tier policy: **preserve-ratios**.
- Board structure, column widths, scrolling, card layout and responsive behavior belong to the composition.
- Kanban card shells follow the selected composition tier; card child controls preserve immutable Mini origins.
- Child data-size values are pre-resolved from their immutable origins for the supplied `size` before the first global tier pass; later global changes recalculate from those same origins.
- Stage surfaces use the canonical 12-color spectrum pairs; card tags use the canonical alphabetical spectrum resolver. Stage-header icons and count badges use the shared double-split module header geometry: an inner-tier header face with square end rails plus one shared divider. No private rail dimensions are defined.
- A10, C4 and C5 remain the authoritative implementations for priority cells, owner identity badges and statistics.
- All child tiers resolve from immutable origins using the shared global `applyTier` mechanism.

## Promoted building blocks
| Design | Kanban role | Tier contract |
|---|---|---|
| A10 Divided Cell Buttons | Five-cell interactive priority control on each card | Mini origin, preserve-ratio |
| C4 Initials Rail | Non-interactive owner identity badge | Mini origin, preserve-ratio |
| C5 Stat Grid | Live totals, in-production, overdue and published metrics | Nested Standard-reference badge composition; value Compact and label Micro origins |

A10's `bind(root)` method attaches delegated click and keyboard behavior to any composition root, not only the standalone library specimen. Its `studio:change` event updates the corresponding card priority and is forwarded to the optional callback.

C4 is created through `StudioInitialsRail.create`; the Kanban composition assigns only its tier-origin metadata. C4 continues to own the square footprint, while global defaults own its height and typography.

C5 is created through `StudioStatGrid.create` with live values derived from the board state. The Kanban host suppresses only the nested specimen heading; it does not restyle the stat badge cells.

## Data and API
`StudioKanbanComposition.create({ cards, size, onCardMove, onPriorityChange })` returns a composition element. Cards accept:
- `id`: stable string identifier.
- `title`: card title.
- `stage`: one of `idea`, `script`, `storyboard`, `filming`, `editing`, `review`, or `published`.
- `format`: display label such as Long-form, Short or Live.
- `priority`: integer from 0 to 5.
- `owner`: zero to three initials.
- `tags`: string array.
- `overdue`: boolean.

The returned element exposes `kanban.getCards()`, `kanban.refresh()` and `kanban.search(value)`. Drag/drop and Alt+ArrowLeft/Alt+ArrowRight move cards between adjacent stages. Priority controls support pointer and keyboard operation through A10. This is an interactive composition specimen, not a persistence or CRUD layer: the host application owns storage, editing dialogs, creation and deletion.

## Ownership
- Composition markup, state and events: `kanban-composition.js`
- Composition layout: `kanban-composition.css`
- Priority cells: `divided-cell-buttons.js` and `divided-cell-buttons.css`
- Owner badges: `initials-rail.js` and `initials-rail.css`
- Statistics: `stat-grid.js` and `stat-grid.css`
- Global size resolution: `app.js`, `interactive-checklist-sizing.js` and `tokens.css`
- Library placement: Compositions → Kanban in `library-groups.js`
- Tests: `tests/kanban-composition.test.mjs`

## Verification
- [x] Donor APIs and tier metadata are connected in source.
- [x] A10 delegated event binding is reusable outside its specimen.
- [x] C4 and C5 are reused through their public creation APIs.
- [x] Composition registered under Compositions and scripts loaded after donors.
- [x] Eight focused Kanban source-contract tests pass in CI, including JavaScript syntax checks and all-eight-tier child-origin resolution.
- [ ] Full repository suite: 48 pre-existing failures remain.
- [ ] Eight-tier runtime sizing and reversible scaling.
- [ ] Browser review at desktop, tablet and narrow-mobile widths.
- [ ] Keyboard, drag/drop, search and priority-change interaction QA.
