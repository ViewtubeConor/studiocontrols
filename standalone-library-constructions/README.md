# Standalone library constructions

Dated, self-contained HTML builds of the Confirmed Primitive Library.

Each construction is a **single HTML file** with every root CSS and JS module inlined (`data-source` attributes preserve provenance), matching the structure of historical standalone specimens.

## Naming (no overlap)

```
YYYY-MM-DD-HHMM-Confirmed-Primitive-Library-standalone.html
```

- Lexicographic sort = chronological order
- Date **and** time in the filename prevent same-day collisions

## How to build a new construction

From the repository root (requires Node.js):

```sh
node scripts/build-standalone-library.mjs
```

Writes a new dated file under this folder. Optional explicit path:

```sh
node scripts/build-standalone-library.mjs --out standalone-library-constructions/2026-12-29-1630-Confirmed-Primitive-Library-standalone.html
```

The script inlines `tokens.css` (if present) plus every stylesheet and deferred script linked from `index.html`, in order.

## 2026-12-29-1630

| Item | Detail |
|------|--------|
| Source | `main` at construction time |
| Inlined | 32 CSS modules, 37 JS modules |
| Build tool | `scripts/build-standalone-library.mjs` |
| Note | Full ~825KB standalone was produced locally; commit the generated HTML into this folder after running the script (API size limits may block very large single-file pushes—prefer local commit or Git LFS if needed). |

Open any `*-standalone.html` file directly in a browser (no server required).
