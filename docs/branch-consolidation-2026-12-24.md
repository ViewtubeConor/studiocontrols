# Studio Controls — Complete Branch Consolidation

**Integration branch:** `integration/studio-controls-complete-consolidation-2026-12-24`  
**Target:** `main`  
**Main baseline SHA:** `d187c5014f2b557c3ecda1304fa395c52de9f352`  
**Inventory date:** 2026-12-24

## Objective

Preserve every unique, intended design and behavior from the repository's active and historical branches while integrating them into one coherent library on `main`. Do not merge stale branches wholesale. Reconcile against the main baseline, preserve current canonical imports and global defaults, and retire duplicates only after their unique changes are accounted for.

## Safety rules

1. Work only on this integration branch until a single final PR is ready.
2. Never force-push, reset, or rewrite `main`.
3. Never delete a branch as part of this audit.
4. For each source branch, compare its diff against the integration baseline and current main; classify it as already present, unique work to port, superseded, or unresolved.
5. Port only reviewed changes. Keep source appearance while reusing canonical primitives, tokens, and shared imports.
6. Add or update tests for behavioral changes. Run focused tests and then `npm test` (Node test runner, `node --test tests/*.test.mjs`) before promotion.
7. Keep the final promotion in one reviewed PR to `main`; do not merge it automatically.

## Current repository test contract

`package.json` defines `npm test` as `node --test tests/*.test.mjs`. The repository README specifies Node.js 18+ and dependency-free source-contract tests.

## Integration batches

### 1. Library organization and architecture
- Organized library baseline / PR #216 work already present on main: verify exact mainline content.
- PR #232 reconciliation of the original PR #199 intermodule design.
- PR #233 Elements family and supporting-element taxonomy.
- PR #234 full-width intermodules, shared borders, and dropdown top-layer behavior.
- PR #203/#204 preview work: retain useful standalone review assets and tests, not stale app rewrites.
- Preserve expandable taxonomy; do not freeze the library at seven or eight groups.

### 2. Canonical primitives and global defaults
- Buttons, split buttons, square icon buttons.
- Text input, textarea, text box, field labels, focus modes.
- Global tiers, typography, palette pairs, shared split geometry, icon/rail defaults.

### 3. Interactive control families
- Sliders and reset variants.
- Binary, radio, checkbox, switch and rect-switch families.
- Segmented controls and word toggles.
- Dropdowns, multi-select, spectrum/tag dropdowns and legend dropdowns.

### 4. Modules and compositions
- Containers, panels, multi-section and collapsing modules.
- Top-split input and textarea headers.
- Thumbnail modules, upload frame, video catalog, component grid, publish bar.

### 5. Supporting elements and polish
- Tags, badges, labels, tooltip/helper/indicator details.
- Animation, spacing, alignment, responsive and accessibility fixes.

### 6. Final reconciliation and verification
- Re-audit every branch against the final integration tree.
- Verify canonical imports and no duplicate aliases/competing implementations.
- Run focused and full tests.
- Deploy a standalone preview and visually verify mobile and desktop.
- Open one final PR to main with a branch-by-branch disposition report.

## Open pull-request triage (snapshot)

- #235 and #238: overlapping integration PRs targeting the old seven-group branch. Reconcile their content into this branch; close only after verification.
- #199: stale seven-group source branch. Use as design reference; do not merge wholesale.
- #203 and #204: preserve useful standalone preview assets/tests after review.
- #144, #142, #129: slider family/reset/typography work; compare against canonical slider implementation and port only missing behavior.
- #71: binary-control parity; compare against current binary family and port missing behavior.
- #42: split-rail contract tests; preserve any coverage not already on main.

## Branch inventory

- [ ] `add-studio-container-module-primitive` — audit against main and classify
- [ ] `build/standalone-studio-controls-library` — audit against main and classify
- [ ] `feat/binary-controls-current-main` — audit against main and classify
- [ ] `feat/binary-controls-library-variants` — audit against main and classify
- [ ] `feat/collapsing-module-open-close-animation-2026-12-21` — audit against main and classify
- [ ] `feat/dropdown-family-spectrum-closeable-single-2026-12-22` — audit against main and classify
- [ ] `feat/focus-modes-interaction-polish` — audit against main and classify
- [ ] `feat/legend-multi-shared-dropdown-current-main` — audit against main and classify
- [ ] `feat/library-elements-family-2026-12-23` — audit against main and classify
- [ ] `feat/multi-section-panel-modules-viewtube-library` — audit against main and classify
- [ ] `feat/playlist-multi-dropdown` — audit against main and classify
- [ ] `feat/pr-reconciliation-intelligence-2026-12-22` — audit against main and classify
- [ ] `feat/randomize-library-color-pair-on-load-2026-12-21` — audit against main and classify
- [ ] `feat/rect-switch-five-layouts-reverse-notes` — audit against main and classify
- [ ] `feat/rect-switch-model-selector-upload-frame` — audit against main and classify
- [ ] `feat/seven-group-library-display-organization` — audit against main and classify
- [ ] `feat/seven-group-library-display-with-preview` — audit against main and classify
- [ ] `feat/slider-track-geometry-double-reset-variant-2026-12-21` — audit against main and classify
- [ ] `feat/spectrum-tag-dropdowns-1-3-4` — audit against main and classify
- [ ] `feat/split-button-play-pause-color-swap` — audit against main and classify
- [ ] `feat/square-icon-button-effects` — audit against main and classify
- [ ] `feat/square-icon-buttons` — audit against main and classify
- [ ] `feat/square-icon-buttons-main` — audit against main and classify
- [ ] `feat/studio-button-selected-color-swap` — audit against main and classify
- [ ] `feat/studio-controls-intelligence-skill-2026-12-22` — audit against main and classify
- [ ] `feat/studio-slider-family-2026-12-21` — audit against main and classify
- [ ] `feat/studio-slider-input` — audit against main and classify
- [ ] `feat/studio-spectrum-tags-50-selectable` — audit against main and classify
- [ ] `feat/studio-spectrum-tags-alphabetical-color` — audit against main and classify
- [ ] `feat/studio-text-area-libraryx2-viewtube-parity` — audit against main and classify
- [ ] `feat/studio-text-box-viewtube-libraryx2-current-main` — audit against main and classify
- [ ] `feat/studio-text-box-viewtube-libraryx2-parity` — audit against main and classify
- [ ] `feat/tag-editor` — audit against main and classify
- [ ] `feat/top-split-module-text-input-header` — audit against main and classify
- [ ] `feat/top-split-module-textarea-body-2026-12-22` — audit against main and classify
- [ ] `feat/unify-legend-multi-dropdown` — audit against main and classify
- [ ] `feat/upload-frame-video-catalog-library-2026-12-22` — audit against main and classify
- [ ] `feature/labeled-word-toggle-legend-multi-2026-12-21` — audit against main and classify
- [ ] `feature/labeled-word-toggle-legend-multi-main` — audit against main and classify
- [ ] `feature/labeled-word-toggle-legend-multi-reconciled` — audit against main and classify
- [ ] `feature/main-current-labeled-word-toggle-legend-multi-2026-12-21-v2` — audit against main and classify
- [ ] `feature/size-tiers-medium-macro-titanic` — audit against main and classify
- [ ] `feature/studio-component-grid-2x2` — audit against main and classify
- [ ] `feature/studio-publish-bar` — audit against main and classify
- [ ] `feature/thumbnail-info-tags-notes-input-header` — audit against main and classify
- [ ] `feature/thumbnail-segmented-module` — audit against main and classify
- [ ] `feature/video-catalog-viewtube-parity` — audit against main and classify
- [ ] `feature/word-toggle-family-port` — audit against main and classify
- [ ] `field-label-style-toggle` — audit against main and classify
- [ ] `fix/binary-choice-marks-radio-motion-tooltip-side-spacing-2026-12-21` — audit against main and classify
- [ ] `fix/collapsing-module-column-width` — audit against main and classify
- [ ] `fix/control-heights-and-split-ratios` — audit against main and classify
- [ ] `fix/field-labels-restore-pr186` — audit against main and classify
- [ ] `fix/input-labels-above-split-rails` — audit against main and classify
- [ ] `fix/intermodule-fullwidth-shared-dividers-dropdown-top-layer-2026-12-24` — audit against main and classify
- [ ] `fix/legend-dropdown-global-chevron-label-badge-2026-12-21` — audit against main and classify
- [ ] `fix/legend-dropdown-single-standard-family-member-2026-12-21` — audit against main and classify
- [ ] `fix/legend-multiselect-dropdown-family-global-styles-2026-12-21` — audit against main and classify
- [ ] `fix/library-x2-studio-control-parity-2026-12-21` — audit against main and classify
- [ ] `fix/library-x2-visual-parity-2026-12-21` — audit against main and classify
- [ ] `fix/libraryx2-slider-geometry-2026-12-22` — audit against main and classify
- [ ] `fix/module-global-icons-rails-typography` — audit against main and classify
- [ ] `fix/module-header-height-divider` — audit against main and classify
- [ ] `fix/reconcile-stale-prs-10-15` — audit against main and classify
- [ ] `fix/rect-switch-center-field-labels` — audit against main and classify
- [ ] `fix/remediation-2f94b9d5-afd8c1` — audit against main and classify
- [ ] `fix/remediation-47a0345e-f1540d` — audit against main and classify
- [ ] `fix/segmented-alignment-square-icon-rails-2026-12-21` — audit against main and classify
- [ ] `fix/shared-chevron-black-default-2026-12-22` — audit against main and classify
- [ ] `fix/shared-disclosure-motion` — audit against main and classify
- [ ] `fix/shared-split-geometry-current-main` — audit against main and classify
- [ ] `fix/shared-split-geometry-library-icons` — audit against main and classify
- [ ] `fix/slider-family-split-layout-color-reset-2026-12-22` — audit against main and classify
- [ ] `fix/slider-global-handle-value-styling-2026-12-21` — audit against main and classify
- [ ] `fix/slider-handle-fill-values-and-legend-badge-2026-12-21` — audit against main and classify
- [ ] `fix/slider-rebuild-libraryx2-2026-12-21` — audit against main and classify
- [ ] `fix/slider-rectangle-global-number-states-2026-12-21` — audit against main and classify
- [ ] `fix/slider-rectangle-global-number-states-v2-2026-12-21` — audit against main and classify
- [ ] `fix/slider-regression-test-followup-2026-12-21` — audit against main and classify
- [ ] `fix/slider-source-fidelity-chevron-rails-2026-12-21` — audit against main and classify
- [ ] `fix/slider-track-95-percent-width` — audit against main and classify
- [ ] `fix/split-rail-single-grid-geometry` — audit against main and classify
- [ ] `fix/square-counter-badge-animation-anchor` — audit against main and classify
- [ ] `fix/square-inner-split-rails-geometry` — audit against main and classify
- [ ] `fix/text-input-focus-mode-typography` — audit against main and classify
- [ ] `fix/text-input-focus-outer-perimeter` — audit against main and classify
- [ ] `fix/text-input-focus-ring-outside-border` — audit against main and classify
- [ ] `fix/text-input-inset-stroke-corner-geometry` — audit against main and classify
- [ ] `fix/text-input-inset-stroke-radius` — audit against main and classify
- [ ] `fix/text-input-split-rails-visible` — audit against main and classify
- [ ] `fix/textarea-focus-mode-and-size` — audit against main and classify
- [ ] `fix/textarea-focus-mode-outline` — audit against main and classify
- [ ] `fix/thumbnail-info-badges-natural-tags-2026-12-22` — audit against main and classify
- [ ] `fix/thumbnail-module-full-width-info-tags-notes` — audit against main and classify
- [ ] `fix/thumbnail-module-notes-row-xcheck` — audit against main and classify
- [ ] `fix/thumbnail-module-notes-row-xcheck-followup` — audit against main and classify
- [ ] `fix/thumbnail-notes-and-spectrum-tag-states` — audit against main and classify
- [ ] `fix/thumbnail-notes-spectrum-tag-states-current` — audit against main and classify
- [ ] `fix/thumbnail-segment-divider-alignment` — audit against main and classify
- [ ] `fix/thumbnail-spectrum-tag-grid-parity` — audit against main and classify
- [ ] `fix/thumbnail-tags-actions-row-spacing-2026-12-22` — audit against main and classify
- [ ] `fix/thumbnail-tags-menu-info-notes-2026-12-22` — audit against main and classify
- [ ] `fix/thumbnail-two-line-actions-right-inset-2026-12-22` — audit against main and classify
- [ ] `fix/two-line-text-balance` — audit against main and classify
- [ ] `fix/up-down-word-rail-reverse-geometry-chevron-50-2026-12-21` — audit against main and classify
- [ ] `fix/word-toggle-shared-split-rail-geometry-2026-12-21` — audit against main and classify
- [ ] `fix/word-toggle-source-faithful-layout` — audit against main and classify
- [ ] `fix/word-toggle-source-fidelity` — audit against main and classify
- [ ] `fix/word-toggle-source-fidelity-mainline` — audit against main and classify
- [ ] `fix-textarea-default-focus-outline` — audit against main and classify
- [ ] `fix-thumbnail-module-right-rail-defaults` — audit against main and classify
- [ ] `integrate/pr199-seven-group-design-into-organized-mainline` — audit against main and classify
- [ ] `integration/studio-controls-complete-consolidation-2026-12-24` — audit against main and classify
- [ ] `prototype/seven-group-full-width-library-review` — audit against main and classify
- [ ] `rebuild-thumbnail-header-from-top-split-input` — audit against main and classify
- [ ] `reconcile/pr-3-palette-controls-on-current-main` — audit against main and classify
- [ ] `reconcile/seven-group-library-mainline-2026-12-23` — audit against main and classify
- [ ] `reconcile/studio-text-area-current-main` — audit against main and classify
- [ ] `refactor/studio-controls-stability-phase-1-2026-12-21` — audit against main and classify
- [ ] `remove-retired-closable-badges-family` — audit against main and classify
- [ ] `revert/pr-195-play-pause-split-button` — audit against main and classify
- [ ] `revert/pr-226-studio-controls-changes` — audit against main and classify

## Audit update — 2026-12-24, second pass

### Current-main reconciliation required

The integration branch was created from `d187c5014f2b557c3ecda1304fa395c52de9f352`. Current `main` has since advanced: PR #244 (browser width) and PR #245 (upload-frame/video-catalog dividers) are merged. A compare against current `main` reports this integration branch as 18 commits ahead and 10 behind. Do not promote the branch until it is reconciled with those ten mainline commits and the resulting diff is reviewed.

### Branch ancestry and family checks

A source branch with zero commits ahead of this integration branch is already an ancestor of the integration history; it is not a candidate for wholesale re-merge. This was confirmed for:
- `feat/dropdown-family-spectrum-closeable-single-2026-12-22`
- `feat/multi-section-panel-modules-viewtube-library`
- `feat/rect-switch-model-selector-upload-frame`
- `feat/spectrum-tag-dropdowns-1-3-4`
- `feat/split-button-play-pause-color-swap`
- `feat/square-icon-button-effects`
- `feat/studio-button-selected-color-swap`
- `feat/studio-slider-input`
- `feat/studio-spectrum-tags-50-selectable`
- `feat/studio-text-box-viewtube-libraryx2-current-main`
- `feat/tag-editor`
- `feat/top-split-module-textarea-body-2026-12-22`
- `feature/studio-component-grid-2x2`
- `feature/studio-publish-bar`
- `feature/thumbnail-info-tags-notes-input-header`
- `feature/video-catalog-viewtube-parity`
- `field-label-style-toggle`
- `fix/collapsing-module-column-width`
- `fix/field-labels-restore-pr186`
- `fix/libraryx2-slider-geometry-2026-12-22`
- `fix/module-global-icons-rails-typography`
- `fix/rect-switch-center-field-labels`
- `fix/shared-chevron-black-default-2026-12-22`
- `fix/shared-disclosure-motion`
- `fix/slider-family-split-layout-color-reset-2026-12-22`

This is an ancestry result, not a visual sign-off; retain the family-level tests and inspect the final rendered specimens.

### Distinct commits requiring selective reconciliation

The following branches have commits not reachable from the integration branch. Do not merge them wholesale; compare their unique changes with the current implementation and port only missing behavior:
- Binary controls: `feat/binary-controls-current-main`, `feat/binary-controls-library-variants`, `fix/binary-choice-marks-radio-motion-tooltip-side-spacing-2026-12-21`.
- Modules and disclosure: `feat/collapsing-module-open-close-animation-2026-12-21`, `feature/thumbnail-segmented-module`, `fix/module-header-height-divider`.
- Dropdown and legend: `feat/legend-multi-shared-dropdown-current-main`, `feat/unify-legend-multi-dropdown`, `fix/legend-dropdown-global-chevron-label-badge-2026-12-21`, `fix/legend-dropdown-single-standard-family-member-2026-12-21`, `fix/legend-multiselect-dropdown-family-global-styles-2026-12-21`.
- Slider: `feat/slider-track-geometry-double-reset-variant-2026-12-21`, `feat/studio-slider-family-2026-12-21`.
- Split geometry and icon buttons: `feat/square-icon-buttons`, `fix/shared-split-geometry-current-main`, `fix/shared-split-geometry-library-icons`, `fix/input-labels-above-split-rails`, `fix/control-heights-and-split-ratios`.
- Text fields and modules: `feat/studio-text-area-libraryx2-viewtube-parity`, `feat/top-split-module-text-input-header`, `fix/module-header-height-divider`.
- Word toggles: `feature/word-toggle-family-port`.
- Rect switch: `feat/rect-switch-five-layouts-reverse-notes`.
- Palette, upload and thumbnail details: `feat/randomize-library-color-pair-on-load-2026-12-21`, `feat/upload-frame-video-catalog-library-2026-12-22`, `fix/remediation-2f94b9d5-afd8c1`, `fix/remediation-47a0345e-f1540d`.

### Family-level findings already visible in the integration tree

- Word Toggle: the integration implementation is a later evolution of `feature/word-toggle-family-port`. It adds a bubbling change event and `onValueChange` callback, corrects fallback state/ARIA handling, uses the selected current size for measurement, and aligns CSS with global line-height, case, focus-offset and text-stroke tokens. Preserve the integration version rather than replacing it with the older source branch.
- Slider: the integration implementation is a later evolution of `feat/studio-slider-family-2026-12-21`. It adds the reset-to-original-value rail and animated reset, supports the current left/right/reset layouts, and uses the current 0–99 specimen values. Preserve this evolved implementation; inspect its remaining CSS and test differences before closing the slider audit.
- Upload frame: PR #245 is merged to `main`; the integration branch predates it. Reconcile the merged full-weight horizontal and thumbnail dividers from current `main` rather than reapplying its feature branch.

### PR and branch state corrections

- PR #244 and PR #245 are now merged into `main`; the initial integration snapshot predates both.
- PR #242's Vault List + Filmstrip composition was merged into its feature branch; PR #243 is a separate open merge PR and must be inspected before any promotion decision.
- Do not mark the whole branch inventory complete until each remaining unique-commit branch has a recorded disposition and tests.

## Status

- [x] Main baseline identified and integration branch created.
- [x] Branch inventory captured (122 non-main branches).
- [x] Test command and runtime identified from repository package metadata and README.
- [ ] Complete the branch-by-branch comparison and record a disposition for every source branch.
- [x] Port batch 1: organized library groups, Elements family, intermodule full-width/shared-divider rules, and dropdown top-layer controller.
- [x] Preserve the standalone seven-group layout review prototype and its regression test.
- [x] Port the unique Upload Frame video-preview behavior: local video selection, muted inline preview, playback cleanup, object-URL revocation, and video-specific display styles; add regression coverage.
- [ ] Port or explicitly mark superseded the unique work from remaining component-family branches.
- [ ] Obtain a successful CI run for the full test suite. The workflow is committed, but GitHub has not reported a run yet; local clone/test execution is unavailable in this environment.
- [ ] Deploy and visually inspect preview.
- [ ] Final PR to main and reviewed merge.

## Work performed on the integration branch

- Initial branch created from `main` SHA `d187c5014f2b557c3ecda1304fa395c52de9f352`.
- Added Elements as a first-class library family and moved `StudioFieldLabel` out of Text fields.
- Added full-width page/intermodule rules, nested subgroup edge-to-edge geometry, and shared adjacent divider behavior.
- Added a native Popover API controller and styles for supported dropdown families; wired it into `index.html`.
- Added regression tests for the new library/layout/overlay contracts.
- Added a GitHub Actions workflow to run the repository's `npm test` suite on integration-branch pushes and PRs to `main`.
- Reconciled the full 36-item specimen inventory: StudioButton, word-toggle-controls, publish-bar, slider-input, legend-multi-dropdown and playlist-multi-dropdown are now assigned to their appropriate families; every expected selector appears exactly once inside the GROUPS registry.
- Added the standalone layout preview HTML and its test.
- Added local video preview support to StudioUploadFrame while retaining the existing image preview and rotating multi-file behavior.
- Closed overlapping PRs #235, #238 and temporary integration PR #240 after porting their intended changes into this branch. Also closed historical PRs #199, #203 and #204 after preserving their relevant organization and preview work. None were merged to `main`.
- Still-open component PRs #142, #144, #129, #71 and #42 remain under slider/binary/split-rail reconciliation; do not merge their stale branches wholesale.
- Source-level checks on the integration branch passed. This is not a substitute for running `npm test` or browser verification.

A branch is not considered integrated merely because a related PR was merged into another feature branch. Confirm its actual content exists in this integration branch before marking it complete.
