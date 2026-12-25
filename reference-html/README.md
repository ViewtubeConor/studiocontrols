# Studio Controls — Reference HTML Library

This directory preserves standalone HTML design artifacts produced during Studio Controls and ViewTube UI redesign work. These files are design evidence and runnable prototypes; they are not production components and do not replace source-led implementation or tests.

## Contribution rule

Every agent that creates or materially redesigns a page/specimen in the Studio Controls style must commit the standalone HTML under `reference-html/<domain>/`, update this index, and include the path in its handoff. See the repository-root `AGENTS.md`.

## Folder map

- `vault/` — Vault grid/list, asset cards/modules, media variants, tags, notes, scrollbars, toolboxes and dashboards.
- Add a domain folder when another product area accumulates reference HTML.

## Preservation rules

1. Keep distinct design iterations when they document meaningful geometry, responsive behavior, interaction, or feature evolution.
2. Do not overwrite or delete a donor artifact merely because a newer prototype exists.
3. Use stable lowercase kebab-case names for newly authored files. Preserve original filenames when importing historical artifacts.
4. Keep prototypes self-contained and browser-openable.
5. Record provenance and status in an HTML comment and in the domain index.
6. Do not describe a reference as production-ready unless the production code and tests independently establish parity.

## Vault source inventory

The following historical Vault HTML filenames were identified in the user's existing standalone-prototype inventory and Library. They are recorded here so agents can reconcile/import the original bytes rather than recreate them from memory. **An inventory entry is not evidence that the HTML source has already been committed to this repository.** The first import pass must preserve exact originals and verify each source before marking it present.

### Core asset-module/layout evolution (10)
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

### Tags, notes, media rows and scrollbar iterations (10)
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

### Vault toolboxes and dashboards (5)
- `viewtube_vault_toolbox.html`
- `viewtube_vault_toolbox_functional.html`
- `viewtube_vault_toolbox_WORKING.html`
- `viewtube_vault_mega_dashboard (1).html`
- `viewtube_studio_vault_FIXED_with_designs.html`

### Additional known standalone Vault references
- `ViewTube_VaultAssetModule_Production_Parity_Standalone_2026-09-25.html`
- `ViewTube_Vault_10_Compact_Grid_Asset_Module_Concepts_2026-09-25.html`
- `ViewTube_Vault_10_New_Image_Video_Asset_Module_Concepts_2026-09-25.html`
- `ViewTube_Vault_Asset_Module_Size_System_S1_S2_S3_2026-09-26.html`
- `ViewTube_Vault_Asset_Module_Size_System_S1_S2_S3_MATCHED_HEADERS_2026-09-26.html`
- `viewtube_vault_asset_module_10_design_study.html`
- `viewtube_vault_10_new_asset_modules_main_audit.html`
- `viewtube_vault_compact_modules_adjusted(1).html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus(1).html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus(2).html`
- `viewtube_vault_fixed_notes_scrollbars_inline_tag_plus(3).html`
- `viewtube_vault_toolbox_functional(1).html`
- `viewtube_vault_mega_dashboard 1 3.html`

### Vault Grid / Vault List coverage

The existing inventory explicitly identifies compact grid asset-module concepts and numerous asset-module variants. A separately named Vault List HTML source was not identified in the retrieved inventory. Agents must search the available original project/library artifacts for the actual Vault Grid and Vault List prototypes, preserve their original filenames, and add them here; do not infer or invent filenames or create empty placeholder HTML files.

## Import status

- Historical filenames above: **identified; original-byte import into this repository remains to be verified**.
- New agent-authored HTML: required to be committed here at the time it is created.
- Domain-specific status and source links: maintain in `vault/README.md`.
