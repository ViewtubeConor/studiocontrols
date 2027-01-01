# Studio Controls — Reference HTML Library

This directory preserves standalone HTML design artifacts produced during Studio Controls and ViewTube UI redesign work. These files are design evidence and runnable prototypes; they are not production components and do not replace source-led implementation or tests.

## Contribution rule

Every agent that creates or materially redesigns a page/specimen in the Studio Controls style must commit the standalone HTML under `reference-html/<domain>/`, update this index, and include the path in its handoff. See the repository-root `AGENTS.md`.

## Folder map

- `vault/` — Vault grid/compact-grid concepts, asset cards/modules, media variants, tags, notes, scrollbars, toolboxes and dashboards.
- `overlays-feedback/` — tooltip, popover, modal, drawer, alert and toast stack reference.
- `buttons/` — segmented button and navigation-control reference specimens, including `studio-pagination-control-v2.html` for the interactive Pagination composition.
- `compositions/` — interactive checklist and searchable Location Input composition references.
- `binary-controls/` — five binary control designs, four skin treatments, and the eight-tier global sizing reference.
- `number-controls/` — reset-capable number counter layouts and their six canonical section arrangements.
- `project-builder/` — three-direction Project Builder component design exploration (exploratory; no production components).\n- `elements/` — reusable Element specimens, including `studio-thumbnail-strip-scrollbar-2026-12-30.html` for the shared thumbnail strip and scrollbar.
- `unique-designs/` — one-off Unique Designs references, starting with the V4 Marquis marquee.
- Add a domain folder when another product area accumulates reference HTML.

## Preservation rules

1. Keep distinct design iterations when they document meaningful geometry, responsive behavior, interaction, or feature evolution.
2. Do not overwrite or delete a donor artifact merely because a newer prototype exists.
3. Use stable lowercase kebab-case names for newly authored files. Preserve original filenames when importing historical artifacts.
4. Keep prototypes self-contained and browser-openable.
5. Record provenance and status in an HTML comment and in the domain index.
6. Do not describe a reference as production-ready unless the production code and tests independently establish parity.

## Vault source inventory

### Imported original HTML files

The following 13 original HTML files have been copied into `reference-html/vault/` and committed on the current PR branch:

- `ViewTube_VaultAssetModule_Production_Parity_Standalone_2026-09-25.html`
- `ViewTube_Vault_10_Compact_Grid_Asset_Module_Concepts_2026-09-25.html`
- `ViewTube_Vault_10_New_Image_Video_Asset_Module_Concepts_2026-09-25.html`
- `ViewTube_Vault_Asset_Module_Size_System_S1_S2_S3_MATCHED_HEADERS_2026-09-26.html`
- `ViewTube_Vault_Asset_Module_Size_System_S1_S2_S3_2026-09-26.html`
- `viewtube_vault_asset_module_10_design_study.html`
- `viewtube_vault_10_new_asset_modules_main_audit.html`
- `viewtube_vault_compact_modules_adjusted(1).html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus(1).html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus(2).html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus(3).html`
- `viewtube_vault_toolbox_functional(1).html`
- `viewtube_vault_mega_dashboard 1 3.html`

These are source-preserved historical prototypes. Their inclusion does not imply that every design is current or approved.

### Additional historical filenames identified but not yet imported

The following names came from the historical standalone-prototype inventory. Their original HTML bytes were not present in the retrieved source set during this pass; keep them as recovery targets and do not recreate them from filenames alone.

**Core asset-module/layout evolution**
- `viewtube-vault-modules.html`
- `viewtube-vault-modules-updated.html`
- `viewtube-vault-modules-mobile-fixed.html`
- `viewtube_vault_paired_asset_modules.html`
- `viewtube_vault_compact_modules_adjusted.html`
- `viewtube_compact_modules_exact_ratios.html`
- `viewtube_matching_landscape_portrait_modules.html`
- `viewtube_matching_modules_refined.html`
- `viewtube_exact_media_adaptive_portrait_header.html`
- `viewtube_vault_30_color_module_variations.html`

**Tags, notes, media rows and scrollbar iterations**
- `viewtube_vault_refined_tag_controls.html`
- `viewtube_vault_shared_alphabetical_tags.html`
- `viewtube_vault_tag_controls_corrected.html`
- `viewtube_vault_audio_docs_rows_spectrum_fixed.html`
- `viewtube_vault_ranked_spectrum_swapped_landscape.html`
- `viewtube_vault_landscape_notes_side_tags_bottom_editable_titles.html`
- `viewtube_vault_scrollbar_exact_palette_tags.html`
- `viewtube_vault_flush_scrollbars_editable_titles_tag_header.html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus.html`
- `viewtube_vault_with_audio_document_modules.html`

**Vault toolboxes and dashboards**
- `viewtube_vault_toolbox.html`
- `viewtube_vault_toolbox_functional.html`
- `viewtube_vault_toolbox_WORKING.html`
- `viewtube_vault_mega_dashboard (1).html`
- `viewtube_studio_vault_FIXED_with_designs.html`

## Vault Grid / Vault List coverage

The compact-grid concept studies are now imported above. A separately named Vault List HTML source was not located in the retrieved Library files during this pass. Agents must search the original project/library artifacts for the actual Vault List prototype and any additional Vault Grid pages, preserve their original filenames, and add them here. Do not invent filenames or create empty placeholder HTML files.


## Studio Overlays & Feedback

- `overlays-feedback/studio-overlays-feedback.html` — self-contained interactive reference specimen for tooltip, popover, warning/danger/info alerts, destructive modal, right-edge drawer, and toast stack.
- Source: `ViewtubeConor/Viewtube/src/studio-ui/primitives/StudioOverlays.tsx` and `src/styles/studio-extended-primitives.css`.
- Status: reference reconstruction; see `reference-html/overlays-feedback/README.md` and `tasks/plan.md`.


## Compositions

- `compositions/interactive-checklist-priority.html` — standalone checklist reference with Standard checkboxes, single-line subtitle input, per-task priority badges, and live completion.
- Status: reference reconstruction; production implementation and automated tests are maintained separately. See `compositions/README.md`.

## Buttons

- `buttons/studio-split-glass-variants.html` — ten StudioSplitButton glossy face treatments with a 40% translucent white upper highlight, hard horizontal divide, split action rail and eight-tier visual selector; production source: `app.js` / `studio-controls.css`; see `buttons/README.md`.
- `buttons/studio-pagination-button-group.html` — self-contained interactive pagination reference, including beginning, middle, end and compact-range examples.
- `buttons/rounded-section-segmented-button-group.html` — standalone eight-tier specimen for individually rounded button sections with shared, radius-inset vertical seams; exploratory reference created 2026-12-30.
- `buttons/split-left-pressed-in-icon-button-group.html` — standalone interactive specimen combining the canonical pressed-in row treatment with the shared split-left icon rail.
- Status: reference reconstruction for the Pagination Button Group feature; production integration and automated tests are maintained separately.


## Number Controls

- `number-controls/reset-counter-layouts.html` — standalone interactive reference for the six reset-capable number counter compositions: `X L T R`, `L T R X`, `X U T`, `X T U`, `U T X`, and `T U X`.
- Production implementation: `number-controls.js` and the shared geometry additions in `studio-controls.css`.
- Canonical reset action: `StudioRailElements.createResetButton()`. Horizontal and vertical chevrons remain sourced from `StudioChevronButtons.createRail()`; numeric text remains the `.sc-number-face` value element.
- Status: standalone reference and production specimens added on the reset-variants feature branch; automated regression coverage is in `tests/number-control-reset-variants.test.mjs`.


## Binary Controls reference

- [Eight-tier Binary Controls](./binary-controls/eight-tier-binary-controls.html) — interactive standalone comparison of round/rectangular switches, radio, checkbox and X checkbox across Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. The specimen keeps all 20 controls while changing density from four to two to one skin variants per row. Reference-only tier selector; production remains governed by GLOBAL SIZE and `tokens.css`.


## Vault Studio Components

- `vault/vault-studio-components-reconstruction.html` — self-contained exploratory reconstruction of donor sections 3, 6, 13, 17, 18 and 24: Progress Bar variants, Import Drop Zone, Workbench Slider Bars, rounded aspect-ratio segmented buttons, Storyboard thumbnails/reel, Color Picker Row and Spectrum Strip. Production renderers and source-contract tests are maintained separately.

## Vault Split Rail Grid

- [Vault Asset Grid v4 — Split Rail Icon Grid](./vault/vault-asset-grid-split-rail-v4.html) — user-provided standalone exploratory prototype; created 2026-12-30. CSS subgrid layout, mixed-tier type badge/checkbox columns, thumbnail ratio control, fitted two-line titles, pin ordering and shift-range selection. The standalone prototype retains its toolbar; the library composition removes the toolbar and ratio toggle and uses a fixed 16:9 thumbnail ratio. Production composition: `vault-split-grid.js` / `vault-split-grid.css`; contract: `docs/vault-split-grid.md`.


## Location Input

- `compositions/location-input-demo-2026-12-30.html` — self-contained searchable Location Input reference with local mock data, keyboard selection, ranked results and injectable provider example. Status: exploratory library specimen; no production integration.


## Vault Card Fields & Toolbox Switches

- `vault/vault-card-field-toolbox-switches.html` — source-backed reconstruction of the `Sw()` setting box, the four Card Fields toggles and the twelve Toolbox toggles from `viewtube_vault_libraryx 3.html`. The switch reuses the canonical round Studio Binary Controls family. Status: composition reference; production implementation and tests are maintained separately.


## Unique Designs

- `unique-designs/viewtube-v4-marquis-source-2026-12-30.html` — standalone V4 marquee extracted from the "V4 marquee" section of `viewtube-studio-redesigns 2.html`; exploratory reference created 2026-12-30. Production component: `studio-marquee.js` / `studio-marquee.css` (Marquee subgroup of Unique Designs); contract: `tests/studio-marquee.test.mjs`. See `unique-designs/README.md`.
- `unique-designs/marquee-style-sections-stacked-mini-2026-12-30.html` — standalone exploratory reference for five snap-accordion-inspired scene treatments and the Standard-over-Mini stacked marquee with faster Mini text. Production implementation: `studio-marquee.js` / `studio-marquee.css`; tests: `tests/studio-marquee.test.mjs`. See `unique-designs/README.md`.


## Badges

- [Segmented Spectrum Stat Badges](./badges/segmented-spectrum-stat-badges.html) — twelve ViewTube metrics in canonical spectrum order, with three split treatments, full-width horizontal overflow and eight-tier label adaptation. Production implementation: `segmented-spectrum-stat-badges.js` / `segmented-spectrum-stat-badges.css`; contract: `docs/segmented-spectrum-stat-badges.md`; tests: `tests/segmented-spectrum-stat-badges.test.mjs`.


## Project Builder
- `project-builder/project-builder-component-design-exploration.html` — self-contained interactive comparison gallery for Project Builder-specific gaps; three design directions per component, global size/Pair A/Pair B/text-format/focus/stroke controls, state demonstrations and per-component preference recording.
- Status: exploratory design review only. The original `project-builder-workspace.html` functional prototype was not available in the execution environment; direct parity review remains open. No production components or backend integrations are included.
