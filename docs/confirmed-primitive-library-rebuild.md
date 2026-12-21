# Studio Controls — Confirmed Primitive Library Rebuild

**Repository:** ViewtubeConor/studiocontrols  
**Phase:** 1 — Direct Primitives only  
**Status:** Implementation in progress  
**Reference:** ViewTube Studio Controls; the source is a visual/behavioral reference, not a runtime dependency.

## Objective

Rebuild the Studio Controls front-end system from scratch with the same intended visual language and behavior, but without historical CSS overrides, duplicate implementations, one-off exceptions, unnecessary wrappers, or unrelated files. Keep tokens, CSS, component APIs, and exports short and authoritative.

The first release is only the Confirmed Primitive Library's **Direct Primitives** section.

## Canonical primitives

1. `StudioSplitButton`
2. `StudioTextInput`
3. `StudioDropdown`
4. `StudioTopSplitModule`
5. `StudioCollapsingTopSplitModule`

Each design supports the same four geometries:

| Split | Geometry |
|---|---|
| `none` | Main face only |
| `left` | Leading square rail + main face |
| `right` | Main face + trailing square rail |
| `double` | Leading rail + main face + trailing rail |

**D1:** `StudioSplitButton` absorbs `StudioButton`. Do not recreate `StudioButton`, `StudioSplitLeftButton`, or `StudioDoubleSplitButton` as separate components.

For dropdowns and collapsing modules, the chevron mapping is:
- `none`: inline chevron in the main face.
- `left`: leading rail; chevron remains inline.
- `right`: trailing rail is the chevron.
- `double`: leading rail plus trailing chevron rail.

## Global size contract

One global selector controls all five primitives. Source values are from ViewTube's `STUDIO_CONTROL_SIZE_BASE`.

| Tier | Height | Stroke | Radius | Font/icon | Focus outline |
|---|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 0.65px |

Global defaults: Inter/system font stack, weight 1000, uppercase, zero letter spacing, line-height 1, full-row width, zero internal gap, 4px external spacing unit, black borders, flat interaction, no shell movement, and clipped single-line overflow.

Color roles use `--pair-a` (primary) and `--pair-b` (secondary), with black perimeter/dividers. The standalone preview uses neutral fallbacks only when those host palette variables are absent; the fallbacks are not intended to replace the ViewTube theme palette. Inputs use primary at 50% fill when resting and 15% when focused; focused text/glyphs become black, caret remains primary, and secondary focus outline is 65% of the tier stroke.

## Shared geometry

A single internal split-frame helper supplies outer perimeter, flexible main face, optional square rails, tier-sized rail width, zero gap, and single-width dividers. It is private implementation—not a sixth public primitive. The five public designs retain distinct semantics and behavior.

## Simplified project architecture

- `tokens.css`: only canonical global visual tokens and five tiers.
- `studio-controls.css`: one consolidated stylesheet; no late override cascade.
- `app.js`: five canonical primitive renderers, shared geometry and specimen interactions.
- `index.html`: standalone library shell.
- `tests/primitive-contract.test.mjs`: dependency-free contract tests.
- `docs/confirmed-primitive-library-rebuild.md`: this specification.

No ViewTube runtime imports, service calls, database, or product-specific dependencies.

## Library scope

The Direct Primitives page contains five design rows and four specimens per row (20 specimens at the currently selected tier). The global size selector exposes all five tiers, giving 100 design/geometry/size combinations.

Functional expectations:
- Button: native button semantics and disabled support.
- Text input: editable, tiered, correct resting/focus styling.
- Dropdown: listbox trigger, selection, open/close, Escape dismissal.
- Top split module: persistent header and visible body.
- Collapsing top split module: disclosure state, body visibility and accessible expanded state.

## Explicit exclusions

No family/group modules, additional primitive families, unrelated switches/sliders/checkboxes, multi-select/video catalog compositions, or old application-specific integrations. No historical override/recovery CSS layers, duplicate aliases, or repeated token sources.

## Verification and acceptance

- All five canonical primitive names are present.
- All four split geometries are represented for every primitive.
- One global size selection updates all specimens.
- The five tier values match the ViewTube source contract.
- Dropdown and disclosure controls expose accessible state.
- The stylesheet has one canonical rule set.
- Tests cover tier values, primitive inventory, split coverage and disclosure semantics.
- Compare final rendered specimens against the ViewTube Confirmed Primitive Library before claiming visual parity.

## Reference source

- `src/studio-ui/tokens.ts` — `STUDIO_GLOBAL_DEFAULTS`, `STUDIO_COLOR_ROLES`, `STUDIO_CONTROL_SIZE_BASE`, dropdown/focus tokens.
- `src/studio-ui/primitives/StudioControls.tsx` — existing primitive behavior.
- `src/studio-ui/primitives/StudioTextInput.tsx` — text input behavior.
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx` — existing catalog reference.
- `src/styles/studio-control-system.css` and split foundation styles — geometry and visual reference.

The standalone implementation intentionally does not import these source files.