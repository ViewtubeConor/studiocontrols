# Kanban Building-Block Reconstruction

**Status:** Phase 1 source audit and standalone specimen started  
**Working branch:** `feature/kanban-building-block-reconstruction`  
**Reference donor:** `reference-html/studio-controls-kanban.html`  
**Standalone specimen:** `reference-html/studio-controls-kanban-reconstruction.html`  
**Scope:** A4, A5, A8, A9, A10, A12, B6, C1, C2, C3, C4, C5 and C7

## Objective

Reconstruct the selected Kanban designs as native Studio Controls building blocks. The original Kanban HTML is a donor/reference inventory, not a new design-system authority. Reuse verified canonical elements and primitives, extend existing components only where necessary, and build new compositions from those shared sources.

The standalone reconstruction is the first design and interaction laboratory. A9 is the first selected design promoted from that specimen into the production library as a controlled integration; the remaining selected designs stay gated on their own source and visual reviews. Global design tokens are not changed.

## Repository audit findings

### Canonical system authority

- `tokens.css` defines the eight global tiers and their canonical metrics.
- `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` is the normative authority for inheritance, defaults, geometry, appearance, interaction states, family defaults and scoped exceptions.
- `README.md` documents the existing primitive library, architecture and inventory organization.
- The eight tiers, smallest to largest, are Micro (12px), Mini (20px), Compact (28px), Medium (36px), Standard (44px), Supreme (60px), Macro (76px) and Titanic (92px).
- The old Kanban donor contains a five-tier token block. The standalone reconstruction replaces that block with the current eight-tier metrics from `tokens.css`; the old dimensions are not treated as canonical.

### Verified donor and implementation map

| Selected design | Existing source / donor | Audit conclusion |
|---|---|---|
| A4 Action Buttons | `app.js` — `StudioSplitButton`; `studio-controls.css`; `studio-rail-elements.js` | Reuse the canonical split-button, rail and shared split geometry. |
| A5 Column Module | `app.js` — `StudioModuleCompositions.topSplit`; `studio-controls.css`; module header geometry styles | Reuse the exported Top Split Module composition. The Kanban column is a composition around it, not a new module primitive. |
| A8 Tag Editor | `closeable-badges.js` / `.css`, `StudioRailElements.createIconButton`, `StudioModuleCompositions.topSplit` | Build a new Kanban tag-editor composition from the closeable-badge visual contract and square icon buttons inside the exported Top Split Module. The closeable-badge file currently has no reusable factory; extract one before production integration. Do not import or mount `tag-editor.js` / `tag-editor.css`. |
| A9 Dropdown | `app.js` — exported `StudioDropdownPrimitive.create`; `dropdown-layer.js`; `spectrum-tag-dropdowns.js` — shared `checkboxMarkup`; `kanban-stage-dropdown.js` / `.css` | Added as a distinct Kanban stage dropdown specimen in the Dropdowns library group. Reuses the canonical StudioDropdown trigger and delegated keyboard/menu interaction. Menu panel and rows inherit global `.sc-menu` / `.sc-option` perimeter, surface, border, spacing, focus and selected-state defaults. Each stage row composes the existing Spectrum Checklist tinted X-checkbox square and alphabetical spectrum color resolver. |
| A10 Editable Priority Bars | Original Kanban segmented source silhouette + canonical Studio geometry from `tokens.css`, split rails and button primitives | Create a new editable divided-section primitive. Each section is its own equal segment with canonical tier height, border, radius, divider, pair colors, focus and selected states. Do not use `barToggle`, `StudioBarToggle` or its cell renderer. |
| A12 Kanban Checklist Composition | `StudioModuleCompositions.topSplit`, `StudioRailElements.createIconButton`, `StudioInputPrimitive.create` | A distinct new Kanban checklist composition. It is not the existing Interactive Checklist and must not import, mount, wrap or inherit that composition. Build its own row and add-item interaction from shared Studio primitives. |
| B6 Read-only Bar Display | New A10 divided-section primitive | Use the same divided-section geometry as A10 but render inert non-focusable segments with `role=img` and a meaningful accessible label. Do not reuse Bar Toggle or render disabled buttons. |
| C1 Kanban Card | `spectrum-tags.js` — `StudioSpectrumTag`; `app.js` — `StudioInputPrimitive.create`; `StudioModuleCompositions.topSplit`; A10/B6/C2 division | New composition. The standalone card uses a Standard reference tier, Mini-origin child scaling and the shared C2 priority rail. Production must add tier support to the existing Spectrum Tag helper rather than duplicate its spectrum resolver. |
| C2 Priority Rail | A10 / B6 divided-section primitive; canonical rail geometry | Vertical read-only orientation of the new divided-section primitive. No third accent color. |
| C3 Segment Meter | A10 segment language; `interactive-checklist.js` progress-bar element | New segmented meter. Keep it distinct from the existing continuous checklist completion bar. |
| C4 Initials Rail | `studio-rail-elements.js`; global typography and pair tokens | New square rail element. No circular avatar geometry or per-person hue system. |
| C5 Stat Grid | `component-grid.js`, `studio-component-grid.css`, `toolbox-modules.js`, `app.js`, `library-groups.js` | No `SubToolboxKpiCard` / KPI-card implementation was found in the inspected application, registry or toolbox sources. `StudioComponentGrid` is a two-column layout composition whose cells host existing controls; it is not a stat-card primitive. Build C5 as a new four-cell Stat Grid composition using canonical icon rails, per-cell pair zones, Compact-origin value text and Micro-origin label text. Do not duplicate or extend Component Grid into a KPI card. |
| C7 Drag State Language | Kanban donor card and board drag/drop behavior | Interaction contract for C1 and the board system, not a freestanding visual primitive. Preserve the shell; no lift or layout shift. |

### Explicit design boundaries (user-confirmed)

These are independent designs even when they share lower-level primitives. A8, A10 and A12 are marked PROVISIONAL in the specimen because they are new rebuilds, not confirmed reuse of the old implementations.

- **A8 is a new tag-editor composition.** Its enclosing box is a Top Split Module. Its contents are built from canonical closeable tags and the square icon-button contract represented by `StudioRailElements.createIconButton` in `studio-rail-elements.js`. The standalone specimen mirrors the canonical square rail face and focus/disabled states; production integration must call the shared factory rather than create a parallel rail primitive. Closeable tag child tiers scale from immutable Compact origin against a Standard composition reference tier. The existing Tag Editor implementation is explicitly excluded; do not import or mount `tag-editor.js` or its CSS as A8.
- **A10 is a new editable divided-section primitive.** Reconstruct the source's separated-section silhouette with canonical Studio geometry: tier-driven height, stroke, radius, internal dividers, focus and selected states. Preserve the donor's fill semantics: active sections are black; empty sections are a 50% primary mix. It is not `barToggle`, `StudioBarToggle`, or a wrapper around their cells.
- **B6 is the read-only presentation of that new divided-section primitive.** It uses inert elements, not disabled buttons; expose a meaningful accessible image label and no tab stops. It preserves the same black-filled / 50%-primary-mix appearance.
- **C2 is the vertical read-only orientation of the A10/B6 divided-section primitive.**
- **A12 is a new and completely separate Kanban checklist composition.** It is not the existing Interactive Checklist. Build its own row and add-item interaction from shared Studio primitives; do not import, mount, wrap or inherit the existing Interactive Checklist composition. Its check and remove controls use the shared square icon-button building block, have immutable Compact origin tiers, and resolve against the selected composition tier and Standard reference tier using canonical tier outputs only.
- Sharing a primitive (for example, the Top Split Module, closeable tag, square icon button, split rail or text input) does not make the consuming compositions the same design. Composition identity and source ownership remain separate.

`interactive-checklist.js` and its tests may remain untouched as a separate library composition. They are not evidence that A12 is already implemented.

`tag-editor.js` and its CSS may remain untouched as a separate library composition. They are not A8 sources.

`barToggle` may remain available for its existing unrelated consumers. It is not an A10/B6 source and must not be introduced into either implementation.

### C5 source audit

The current `main` branch was checked in `app.js`, `library-groups.js`, `toolbox-modules.js`, `component-grid.js`, `studio-component-grid.css`, and the Component Grid reference document. No `SubToolboxKpiCard`, KPI-card, stat-card or stat-grid component was found in those sources. `StudioComponentGrid` owns a two-column 2×2/2×3 frame and lets each cell host an existing control; its current option registry contains buttons, inputs, dropdowns, sliders, word toggles, counters and Bar Toggle, but no stat-card content primitive. It is therefore a layout donor, not the C5 card implementation.

C5 remains a new four-column desktop / two-column narrow-screen composition. Each cell owns a pair zone and square icon rail. Value text has immutable Compact origin; label text has immutable Micro origin. Both resolve against the composition's selected tier and Standard reference tier to canonical Studio tiers only. The four-cell composition owns grid placement, spacing and outer frame; child text and rail geometry remain independently tiered.
### A9 Kanban stage dropdown library integration

A9 is now mounted as its own `StudioKanbanStageDropdown` specimen in the primary Dropdowns group.

- `app.js` exports `StudioDropdownPrimitive.create(split, id)`, and the existing `StudioDropdown` specimen itself now delegates to that same markup factory. This keeps the trigger design sourced from one implementation.
- A9 creates the canonical StudioDropdown trigger and replaces only its sample menu options with the seven Kanban stages: Ideas, Scripting, Storyboard, Filming, Editing, Review and Published.
- The menu keeps the canonical `.sc-menu` panel and `.sc-option` row defaults. It does not add a competing panel background, perimeter, row border, radius, focus treatment or selected-row color.
- Each row reuses the exported `StudioSpectrumTagDropdowns.checkboxMarkup()` X glyph and the existing `.sc-tagdd-check` square styles. The row's spectrum tint comes from `StudioSpectrumTag.getAlphabeticalSpectrumColor`; the selected state fills the square with that tint and reveals its X.
- The existing app-level dropdown event handling owns open/close, native top-layer placement, keyboard navigation, active row and focus restoration. A9 emits `kanban-stage-change` when selection changes.
- Files: `kanban-stage-dropdown.js`, `kanban-stage-dropdown.css`; loaded after `app.js` and `spectrum-tag-dropdowns.js`, before `library-groups.js`.

### A8 reusable closeable-tag API audit

The main-branch source confirms two reusable APIs and one missing API:

- `window.StudioRailElements.createIconButton({ label, iconMarkup, disabled, className, onActivate })` is exported from `studio-rail-elements.js`. Use it for A8's square add action; do not create a parallel square-button primitive.
- `window.StudioModuleCompositions.topSplit` is exported from `app.js`. Use it as A8's enclosing module.
- `closeable-badges.js` and `closeable-badges.css` currently define the canonical closeable-badge specimen, but the JavaScript exports only `LABEL` and `mountCloseableBadges`. The `badgeMarkup` and `closeBadge` helpers are private; there is no `createCloseableBadge` factory.

Therefore, the standalone A8 specimen is a faithful design reconstruction, not yet a production import of a reusable closeable-tag API. Before A8 production integration, extract and export a parameterized closeable-badge factory from the existing implementation, preserving its shared geometry, focus treatment, reduced-motion behavior and remove event. The A8 composition should consume that factory and update its own tag state; it must not copy the badge markup or mount the full badge specimen.

A9's canonical sources are also confirmed: `StudioDropdown` is the dropdown primitive registered by `app.js`; `StudioDropdownLayer` owns native top-layer behavior; `StudioSpectrumTagDropdowns` exposes the Spectrum Rail and Spectrum Checklist donor designs. Keep the standalone's behavior as a specimen and use those actual sources during production integration.

C1 has a parallel Spectrum Tag API limitation. `spectrum-tags.js` exports `StudioSpectrumTag.createStudioSpectrumTag`, but its current `size` input is normalized to only `16px` or `20px`; it does not accept one of the eight canonical Studio tier names. The standalone `cardTag` helper demonstrates Mini-origin tier resolution for the card. Before production C1 integration, extend the shared Spectrum Tag helper with a canonical tier-aware variant while retaining its existing alphabetical spectrum resolver and current 16/20px behavior for existing consumers. Do not fork the spectrum color algorithm into a second production tag primitive.

A12's production input source is `window.StudioInputPrimitive.create` from `app.js`. Use that factory for the add-item field, preserving the square-corner Studio Text Input geometry; do not create a separate input shell.

### Source drift / risks to reconcile

1. `word-toggle-controls.js` contains an older five-tier allow-list. Do not use it as a size authority. Determine whether it is still active and whether it affects A10/B6 before changing it.
2. `word-toggles.js` contains a separate eight-tier metric map for bar-toggle behavior. Use the canonical eight-tier values from `tokens.css` for dimensions; family-specific bar widths/gaps may remain scoped family defaults.
3. The original Kanban's inline CSS hardcodes several child dimensions, title sizes, radii and spacing values. Those are donor measurements, not approved global defaults.
4. The existing continuous checklist progress bar is not the proposed segmented C3 meter.
5. C5 must be checked against the entire repository's module/KPI inventory before creating a duplicate.
6. The standalone specimen currently retains some donor-era fixed-size composition measurements for review. Treat them as unresolved specimen details, not approved production exceptions.

## Standalone reconstruction contract

File: `reference-html/studio-controls-kanban-reconstruction.html`

- Self-contained HTML with inline CSS and JavaScript; no external stylesheet or script dependency.
- Preserves the original source registry and behavior as a donor, but displays only the requested 13-design inventory.
- Includes the A/B/C identifiers and original status classification.
- Replaces the legacy five-tier map with the exact eight-tier metrics from `tokens.css`.
- Retains a separate board integration demo to exercise the source Kanban workflow; supporting donor parts may appear there without being promoted into the selected inventory.
- A8, A10, B6 and A12 are explicitly marked as new, independent designs with source-boundary tests.
- Any design that does not yet scale correctly must be explicitly recorded as a fixed/reference-tier exception; do not imply that the tier selector proves child-level scaling by itself.

## Implementation sequence after specimen review

1. **Audit exact imports and source ownership.** Confirm every donor path, exported factory, CSS owner, library registration and supported tier.
2. **Normalize primitives.** A4 split buttons, A5 module, A9 dropdown and the new A10/B6 divided-section primitive.
3. **Normalize elements.** C2 vertical divided-section rail, C3 segment meter and C4 initials rail.
4. **Build independent compositions.** A8 new tag editor, A12 new checklist, C5 stat grid after duplicate audit, and C1 Kanban card after child sources stabilize.
5. **Implement interaction system.** C7 pointer drag, insertion slot, target highlight and keyboard movement, without card-shell movement.
6. **Register inventory.** One primary library placement per specimen, with secondary composition classification only when useful. Reuse the same specimen rather than mounting duplicates.
7. **Document and test.** Update source maps, family contracts, composition tier manifests and source-contract tests.
8. **Submit a reviewable PR.** Keep the feature branch separate; do not write directly to `main`.

## Acceptance gates

- All 13 selected IDs appear exactly once in the standalone selected inventory.
- All eight canonical tiers are available in the standalone selector.
- Primitive geometry and typography change with the tier; outer-container-only scaling is insufficient.
- Composition child tiers are derived from immutable origin tiers and the composition's immutable reference tier; resolve to canonical tier names only and never scale from a previously resolved value.
- Pair A/B, strokes, alignment, focus, hover, selected and disabled states follow the global source of truth.
- All shared rails, chevrons, X/check marks, inputs and button faces come from canonical imports.
- A10 and B6 share only the new divided-section geometry while keeping editable and read-only semantics separate; neither uses Bar Toggle or its cells.
- A8 is a distinct composition built from closeable tags, square icon buttons and a Top Split Module container; it does not use the existing Tag Editor.
- A12 is a distinct checklist composition and does not use the existing Interactive Checklist.
- A8, A12, C1 and C5 declare machine-readable `compositionRefTier: standard` and `scalingPolicy: preserve-ratios`; child tier resolution receives that immutable reference tier explicitly.
- C1/C5 composition-owned layout is separated from child-owned geometry and typography.
- C1 card child controls (including Spectrum Tag variants, priority rail, title, owner, due badge and meter) resolve from immutable Mini-origin tiers against the Standard composition reference tier. The card reuses the canonical Spectrum Tag helper with a tiered variant rather than introducing a duplicate tag primitive.
- C5 value and label text resolve from immutable Compact and Micro origins respectively; grid spacing follows the selected composition tier.
- Every composition declares an immutable reference tier and explicit scaling policy.
- No duplicate primitives, per-component hardcoded global defaults or broad `!important` overrides.
- Keyboard interaction, accessible names and reduced-motion behavior are verified.
- Existing library tests and full `npm test` pass before PR completion.

## Phase 1 status

- [x] Inspect reference HTML registry and original donor contracts.
- [x] Inspect README and global source-of-truth document.
- [x] Verify current eight-tier token metrics.
- [x] Identify existing A12 implementation and tests as a separate composition, not the A12 design.
- [x] Create feature branch.
- [x] Add initial standalone reconstruction specimen.
- [x] Add source-contract test for selected inventory and tier contract.
- [x] Run repository tests through GitHub Actions on the draft PR; all twelve Kanban reconstruction contract tests pass on the latest tested code head.
- [x] Record user-confirmed exclusions for A8, A10, B6 and A12.
- [ ] Complete exact source/import audit for every selected design.
- [x] Add A9 as a distinct Kanban Stage Dropdown specimen in the primary Dropdowns library group.
- [x] Reuse the existing StudioDropdown renderer for the A9 trigger and the shared app-level menu/keyboard/focus behavior.
- [x] Reuse the Spectrum Checklist X-checkbox markup, square styles and Spectrum Tag color resolver for A9 menu row markers.
- [x] Add A9 source-contract tests, including browser-module syntax validation.
- [x] Add explicit immutable Compact-origin child-tier scaling for A8 closeable tags and A12 check/remove controls, resolved against the Standard composition reference tier.
- [x] Add immutable Mini-origin scaling for C1 card child controls, including the spectrum tags and vertical priority rail.
- [x] Add explicit immutable composition reference-tier and scaling-policy metadata for A8, A12, C1 and C5.
- [x] Align closeable-tag size metrics with all eight canonical Studio tier metrics.
- [x] Fix A10 division selection to collect the full segment button set; the read-only B6/C2 variants remain inert.
- [x] Label A12's accessible module count as tasks rather than the generic card count.
- [x] Reuse the square icon-button building block for A12's compact-origin check and remove controls.
- [x] Preserve A12 keyboard focus on the same checkbox after toggling, on the next available checkbox after removal, or on the add-item field when the list becomes empty.
- [x] Make module header and body spacing follow the selected Studio tier instead of fixed pixel padding.
- [ ] Review and correct standalone visual/tier behavior at all eight sizes.
- [ ] Begin production integration only after specimen approval.


## CI results for draft PR #424

Latest tested code head: `dae1f200659f260adaac1a181b31f09a897cf08e`.

- Primitive Contract Tests: 794 tests, **749 passed, 45 failed**.
- Visual Parity Regression: 794 tests, **749 passed, 45 failed**.
- All six A9-specific tests passed, including library registration, shared StudioDropdown trigger reuse, global menu/row defaults, Spectrum Checklist X-square reuse, seven stage options, shared interaction contract and JavaScript syntax.
- All twelve earlier Kanban reconstruction tests also pass.
- The 45 failing tests are the repository's existing baseline failures; the same 45 were present in the previously recorded main baseline (commit `af33bce55b570c07530d8f8cf4b94adad2434b68`, 760 tests / 715 passed / 45 failed). No new failure was introduced by A9.
- Both workflows therefore remain marked failed overall because of those existing 45 failures; they are not reported as green.

Browser-based visual/runtime review of A9 across all eight tiers remains outstanding. In particular, review the trigger, native menu top-layer placement, row perimeter, spectrum squares, pair colors, keyboard navigation and focus restoration.

A9 is now integrated into the library inventory. The other selected Kanban designs remain gated on their own source/visual review and subsequent integration. The PR remains draft and unmerged. No global token definitions were changed.