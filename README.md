# Studio Controls — Confirmed Primitive Library

A standalone, source-led reconstruction of the ViewTube Studio Controls library. The upstream application is inspected for exact token, primitive and stylesheet contracts; this project does not import ViewTube runtime code.

## Library sections

- **Direct Primitives** — the five source-led direct primitive designs.
- **Word and Value Toggles** — shared word and bar toggle specimens.
- **Binary Controls** — 20 Standard 44px specimens: round and rectangular switches, radio, check checkbox and X checkbox, each in Solid, Color Swap, Black and White skins. All controls include their source-aligned state animations and reduced-motion behavior.

## Phase 1: Direct Primitives

- `StudioSplitButton` — native button perimeter with shared face-only split geometry.
- `StudioTextInput` — native simple, floating-label and fixed-label input variants.
- `StudioDropdown` — single-select listbox and split-rail arrangements.
- `StudioTopSplitModule` — four header layouts, default/accent tone and separate white body.
- `StudioCollapsingTopSplitModule` — native `details/summary` disclosure module.

The five global tiers are Supreme, Standard, Compact, Mini and Micro. Each family exposes only its source-supported variants; the project does not force every primitive into a generic split enum.

## Run

Open `index.html` in a browser or serve the repository root with a static file server. No build step or runtime dependency is required.

## Test

Requires Node.js 18 or newer:

```sh
npm test
```

## Architecture

- `tokens.css` — one local global token authority, pair variables and five tiers
- `studio-controls.css` — consolidated standalone geometry and states
- `app.js` — five primitive specimens and interactions
- `index.html` — Direct Primitives library
- `docs/source-research-and-implementation-blueprint.md` — source audit and implementation blueprint
- `docs/confirmed-primitive-library-rebuild.md` — project plan and acceptance criteria
- `tests/` — dependency-free source-contract tests

The Direct Primitives phase remains scoped to its five source-led designs. Binary Controls and Word/Value Toggles are separate catalog sections, not added to the Direct Primitive export family.
