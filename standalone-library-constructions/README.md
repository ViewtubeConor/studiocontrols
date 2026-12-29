# Standalone library constructions

Dated, self-contained HTML builds of the Confirmed Primitive Library.

## Naming

`YYYY-MM-DD-HHMM-…` — sorted by name is chronological; time suffix avoids same-day collisions.

## 2026-12-29-1630 — Confirmed Primitive Library (main)

Full standalone document (all CSS/JS inlined from main at build time).

Because of GitHub file-size practicality for API commits, this build is stored as:

1. **Loader:** `2026-12-29-1630-Confirmed-Primitive-Library-standalone.html`  
   Opens in a browser, fetches the part files below, gunzips, and replaces the document with the full library.
2. **Parts:** `parts/2026-12-29-1630/part-00.b64` … `part-04.b64`  
   Gzip + base64 of the complete standalone HTML.

Serve this folder (or open the loader after cloning) so relative `fetch` of the parts succeeds. Opening the loader via `file://` will fail CORS/fetch; use any static server from the repo root, e.g. `npx serve .` then visit `/standalone-library-constructions/2026-12-29-1630-Confirmed-Primitive-Library-standalone.html`.

Source: `ViewtubeConor/studiocontrols` **main** — 32 stylesheets + 37 scripts inlined.

| Artifact | Role |
|----------|------|
| `2026-12-29-1630-Confirmed-Primitive-Library-standalone.html` | Browser loader → full library |
| `parts/2026-12-29-1630/part-*.b64` | Compressed payload chunks |
