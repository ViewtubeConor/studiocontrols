# Vault HTML references — import and provenance ledger

This folder is the canonical repository location for standalone Vault HTML prototypes, including Vault Grid/compact-grid concepts, Vault List, Vault Asset modules, media variants, tags/notes, scrollbars, toolboxes and dashboards.

## Agent requirement

When an agent redesigns any Vault surface in the Studio Controls style, it must:
1. Commit the complete standalone HTML to this folder.
2. Preserve earlier iterations instead of overwriting them.
3. Add the file to this ledger and `../README.md`.
4. Include the committed path in its task/PR handoff.
5. State whether the HTML is exploratory, approved, superseded, or a source donor; do not imply production parity from a prototype alone.

## Canonical approved reference

- `vault-asset-grid-standard.html` — approved standalone Standard composition reference for the replacement Vault Asset Grid, based on the user-provided design dated 2026-12-29. This is the active composition reference; the previously imported donor files below remain historical and are preserved byte-for-byte.

## Superseded runtime

The former List + Filmstrip runtime has been superseded by the canonical Vault Asset Grid. Its active JS/CSS imports, library selector and runtime test are removed. Historical donor HTML is not deleted or overwritten.

## Imported originals

Thirteen original HTML files are committed in this directory:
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

These files were imported from original Library artifacts. Preserve their bytes and original names; treat them as historical donor/reference material until separately audited.

## Remaining recovery targets

The broader inventory in `../README.md` lists additional historical filenames for core modules, tags/notes/scrollbars, and dashboards. Those original bytes were not available in the retrieved source set during this pass. Do not recreate or mark them imported without locating the actual originals.

A separately named Vault List HTML prototype was not located in this pass. Continue searching the original project/library artifact set; once found, import the original file and update both indexes.

## Required metadata in newly authored HTML

Add an HTML comment near the document start with:
- purpose and component family;
- original source filename, if imported;
- source conversation/PR/issue/commit, if known;
- created/revised date;
- status: exploratory, approved, superseded, or donor-reference.

Keep the document independently openable, with responsive viewport metadata and self-contained CSS/JS where practical.


## Vault Studio Components reconstruction

- `vault-studio-components-reconstruction.html` — standalone exploratory reconstruction of the requested Vault Studio source designs from `vault-studio-components.html`, sections 3, 6, 13, 17, 18 and 24. Includes all four Progress Bar variants, standalone Drop Zone, Import composition, Workbench Slider Bars, rounded aspect-ratio segmented group, individual Storyboard Thumbnail and reel, Color Picker Row, and Spectrum Strip. Production implementation: `vault-studio-components.js` / `vault-studio-components.css`; contract: `docs/vault-studio-components.md`; tests: `tests/vault-studio-components.test.mjs`.

## Vault Split Rail Grid v4 — Split Rail Icon Grid

- `vault-asset-grid-split-rail-v4.html` — user-provided, self-contained exploratory HTML reference, dated 2026-12-30. It establishes the six-column split-rail layout, mixed Standard/Supreme geometry, thumbnail ratio control, fitted two-line title column, metadata badges, spectrum tags, pin-to-top FLIP behavior and shift-range selection.
- Status: exploratory reference only; it is not production parity evidence. Production implementation is the separate `vault-split-grid.js` / `vault-split-grid.css` composition. Requires CSS subgrid.


## Vault Card Fields & Toolbox Switches

- `vault-card-field-toolbox-switches.html` — source-backed reference for the boxed Card Fields and Toolboxes settings from `viewtube_vault_libraryx 3.html`. Each box keeps the rounded Studio switch inside the perimeter, with the label beside it. Production implementation: `vault-card-field-toolbox-switches.js` / `vault-card-field-toolbox-switches.css`; contract: `docs/vault-card-field-toolbox-switches.md`; tests: `tests/vault-card-field-toolbox-switches.test.mjs`.
