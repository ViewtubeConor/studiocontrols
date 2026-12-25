# Vault HTML references — import and provenance ledger

This folder is the canonical repository location for standalone Vault HTML prototypes, including Vault Grid, Vault List, Vault Asset modules, compact module concepts, tags/notes, media rows, scrollbars, toolboxes and dashboards.

## Agent requirement

When an agent redesigns any Vault surface in the Studio Controls style, it must:
1. Commit the complete standalone HTML to this folder.
2. Preserve earlier iterations instead of overwriting them.
3. Add the file to this ledger and `../README.md`.
4. Include the committed path in its task/PR handoff.
5. State whether the HTML is exploratory, approved, superseded, or a source donor; do not imply production parity from a prototype alone.

## Historical source recovery

See `../README.md` for the exact historical filename inventory. The retrieved Library includes a production-parity Vault asset-module prototype, compact-grid concept studies, size-system variants, tag/note/scrollbar iterations and dashboard/toolbox prototypes. Their originals must be copied byte-for-byte where possible and retain their original filenames.

**Current repository import status:** this folder is being established as the destination and preservation contract. Do not mark any historical prototype as imported until its actual HTML bytes are committed and checked. The inventory includes references to Vault Grid concepts; a distinct Vault List filename/source remains to be located in the original artifact set.

## Required metadata in each HTML artifact

Add an HTML comment near the document start with:
- purpose and component family;
- original source filename, if imported;
- source conversation/PR/issue/commit, if known;
- created/revised date;
- status: exploratory, approved, superseded, or donor-reference.

Keep the document independently openable, with responsive viewport metadata and self-contained CSS/JS where practical.
