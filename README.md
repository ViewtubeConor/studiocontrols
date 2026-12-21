# Studio Controls — Confirmed Primitive Library

A clean, standalone rebuild of the Studio Controls front-end system. ViewTube is the visual and behavioral reference; this repository does not import ViewTube runtime code.

## Phase 1: Direct Primitives

Five canonical designs, each with four split geometries and one global five-tier size selector:

- `StudioSplitButton`
- `StudioTextInput`
- `StudioDropdown`
- `StudioTopSplitModule`
- `StudioCollapsingTopSplitModule`

Read [the rebuild specification](docs/confirmed-primitive-library-rebuild.md).

## Run

Open `index.html` in a browser or serve the repository root with any static file server. No build step or runtime dependency is required.

## Test

Requires Node.js 18 or newer:

```sh
npm test
```

## Architecture

- `tokens.css` — canonical global defaults and five size tiers
- `studio-controls.css` — consolidated styles
- `app.js` — five primitive renderers and live specimens
- `index.html` — standalone Direct Primitives library
- `tests/` — dependency-free contract tests

The project deliberately excludes unrelated primitives, family/group modules, ViewTube runtime dependencies, and historical CSS override layers.
