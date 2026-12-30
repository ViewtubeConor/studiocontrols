# Kanban Building-Block Reconstruction

**Status:** Phase 1 source audit and standalone specimen started  
**Working branch:** `feature/kanban-building-block-reconstruction`  
**Reference donor:** `reference-html/studio-controls-kanban.html`  
**Standalone specimen:** `reference-html/studio-controls-kanban-reconstruction.html`  
**Scope:** A4, A5, A8, A9, A10, A12, B6, C1, C2, C3, C4, C5 and C7

## Objective

Reconstruct the selected Kanban designs as native Studio Controls building blocks. The original Kanban HTML is a donor/reference inventory, not a new design-system authority. Reuse verified canonical elements and primitives, extend existing components only where necessary, and build new compositions from those shared sources.

The standalone reconstruction is the first design and interaction laboratory. Production component files, library registrations and global design tokens are not changed in this phase.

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
| A5 Column Module | `app.js` — `StudioTopSplitModule`; `studio-controls.css`; module header geometry styles | Reuse the existing Top Split Module. The Kanban column is a composition around it, not a new module primitive. |
| A8 Tag Editor | `tag-editor.js`, `tag-editor.css`, `spectrum-tags.js`, `closeable-badges.js` | Reuse the tag editor, spectrum tag and canonical closeable badge. Verify add/remove behavior and the supported tier contract. |
| A9 Dropdown | `app.js` — `StudioDropdown`; `dropdown-layer.js`; `legend-multi.js`; `spectrum-tag-dropdowns.js` | Use the Spectrum Rail / Spectrum Checklist as visual and interaction donors where appropriate. Keep single-select and multi-select semantics distinct. |
| A10 Editable Priority Bars | `word-toggles.js` — `barToggle`; `component-grid.js`; `studio-reusable-elements.js` | Reuse the canonical bar-toggle renderer and its eight-tier metrics. Verify how the editable 3-state variant maps to the existing percentage-based bar API. |
| A12 Interactive Checklist | `interactive-checklist.js`, `interactive-checklist.css`, `interactive-checklist-sizing.js`, `tests/interactive-checklist.test.mjs`, `library-groups.js` | Already exists and is registered. Audit and reconcile; do not create a competing checklist. |
| B6 Read-only Bar Display | `word-toggles.js` — `barToggle`; existing readout/element factories in `studio-reusable-elements.js` | Extend or compose a non-interactive read-only variant. Do not ship an interactive button group with pointer events merely disabled by styling. |
| C1 Kanban Card | Existing split button, text input, tags, badge, module, checklist and meter sources | New composition. Declare a Standard reference tier and explicit child-origin/scaling policy before integration. |
| C2 Priority Rail | A10 / B6 bar-toggle language; canonical rail geometry | New vertical read-only element derived from the horizontal segment language. No third accent color. |
| C3 Segment Meter | A10 segment language; `interactive-checklist.js` progress-bar element | New segmented meter. Keep it distinct from the existing continuous checklist completion bar. |
| C4 Initials Rail | `studio-rail-elements.js`; global typography and pair tokens | New square rail element. No circular avatar geometry or per-person hue system. |
| C5 Stat Grid | `component-grid.js`, `studio-component-grid.css`, `toolbox-modules.js` | New composition only if an existing KPI/sub-toolbox card is not suitable. No `SubToolboxKpiCard` implementation was confirmed in the inspected toolbox module; search the full repository before creating one. |
| C7 Drag State Language | Kanban donor card and board drag/drop behavior | Interaction contract for C1 and the board system, not a freestanding visual primitive. Preserve the shell; no lift or layout shift. |

### Important existing checklist contract

The current A12 implementation already declares:

- Standard composition reference tier.
- `preserve-ratios` composition scaling policy.
- Standard-origin X-checkboxes that follow the selected composition tier.
- Medium-origin single-line subtitle Text Input that preserves its original ratio.
- Canonical module and shared split-rail structure.
- A separate completion-bar element registered in Elements and reused by the composition.

The current test suite explicitly guards the canonical X-checkbox and Text Input imports, tier origins, dynamic task behavior and progress accessibility. Preserve these contracts. The user's requested square-corner add-task field is an explicit comparison item for the audit; do not silently change the global text-input radius.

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
- A12 is labeled as an audit/reuse target pointing to the existing canonical implementation.
- Any design that does not yet scale correctly must be explicitly recorded as a fixed/reference-tier exception; do not imply that the tier selector proves child-level scaling by itself.

## Implementation sequence after specimen review

1. **Audit exact imports and source ownership.** Confirm every donor path, exported factory, CSS owner, library registration and supported tier.
2. **Normalize primitives.** A4 split buttons, A5 module, A9 dropdown, A10 editable bar and B6 read-only bar.
3. **Normalize elements.** C2 vertical priority rail, C3 segment meter and C4 initials rail.
4. **Reconcile A8 and A12.** Preserve existing canonical tag/checklist implementations; change only when a test proves a missing requirement.
5. **Build compositions.** C5 stat grid after duplicate audit; C1 Kanban card after all child sources are stable.
6. **Implement interaction system.** C7 pointer drag, insertion slot, target highlight and keyboard movement, without card-shell movement.
7. **Register inventory.** One primary library placement per specimen, with secondary composition classification only when useful. Reuse the same specimen rather than mounting duplicates.
8. **Document and test.** Update source maps, family contracts, composition tier manifests and source-contract tests.
9. **Submit a reviewable PR.** Keep the feature branch separate; do not write directly to `main`.

## Acceptance gates

- All 13 selected IDs appear exactly once in the standalone selected inventory.
- All eight canonical tiers are available in the standalone selector.
- Primitive geometry and typography change with the tier; outer-container-only scaling is insufficient.
- Pair A/B, strokes, alignment, focus, hover, selected and disabled states follow the global source of truth.
- All shared rails, chevrons, X/check marks, inputs and button faces come from canonical imports.
- A10 and B6 share one visual segment source while keeping editable and read-only semantics separate.
- A12 remains the existing canonical composition and passes its existing tests.
- C1/C5 composition-owned layout is separated from child-owned geometry and typography.
- Every composition declares an immutable reference tier and explicit scaling policy.
- No duplicate primitives, per-component hardcoded global defaults or broad `!important` overrides.
- Keyboard interaction, accessible names and reduced-motion behavior are verified.
- Existing library tests and full `npm test` pass before PR completion.

## Phase 1 status

- [x] Inspect reference HTML registry and original donor contracts.
- [x] Inspect README and global source-of-truth document.
- [x] Verify current eight-tier token metrics.
- [x] Identify existing A12 implementation and tests.
- [x] Create feature branch.
- [x] Add initial standalone reconstruction specimen.
- [x] Add source-contract test for selected inventory and tier contract.
- [x] Run repository tests through GitHub Actions on the draft PR.
- [ ] Complete exact source/import audit for every selected design.
- [ ] Review and correct standalone visual/tier behavior at all eight sizes.
- [ ] Begin production integration only after specimen approval.


## CI result for draft PR #424

The repository's `npm test` command ran in the Primitive Contract Tests workflow.

- Main baseline commit `af33bce55b570c07530d8f8cf4b94adad2434b68`: 760 tests, 715 passed, 45 failed.
- Reconstruction PR head `c92afded19fe6349ff3d135d70070ab3579a67eb`: 766 tests, 721 passed, 45 failed.
- The 45 failing test names are identical between the baseline and PR run; no new failure was introduced by this PR.
- All six newly added Kanban reconstruction tests passed.
- The Visual Parity Regression workflow also ran 766 tests: 721 passed and 45 failed. Its failure set matches the same observed repository baseline list.
- These baseline failures remain open repository issues and are not fixed or hidden by this reconstruction work.

Browser-based visual review of the standalone specimen is still outstanding. The draft PR remains unmerged.
