# Global Defaults — Intelligence Router

**Normative system documents:**
- [Studio Controls Design System Foundation](../../../studio-controls-design-system-foundation.md)
- [Global Defaults & Exception Index](../../../studio-controls-global-defaults-and-exception-index.md)
- [Studio Controls Authoring Guide](../../../studio-controls-authoring-guide.md)

**Executable authority:** `tokens.css` for shared tokens and the eight global tiers; current family JavaScript/CSS and tests for actual supported behavior. This file is a concise skill router, not a second token registry.

## Current shared identity

- Standalone HTML/CSS/JavaScript library; no ViewTube runtime dependency.
- Inter, weight 1000, uppercase control labels, zero tracking and single-line line-height 1.
- Pair A / primary and Pair B / secondary are supplied by the global pair controls.
- Black is an intentional Studio Controls perimeter, divider, text/glyph and named family treatment. Do not apply a blanket no-black rule.
- White page/module-body surfaces; primary control faces; secondary split rails; named yellow module accent.
- Full-row width is the default where family anatomy permits it; editable values and writing content are left-aligned.
- Split shells use flush shared geometry; internal gap is zero and external spacing uses the 4px unit.
- Focus outline uses the secondary pair, tier focus width and zero offset in the base token contract.
- Field rest/focus fills are 50% white / 50% primary and 70% white / 30% primary respectively.

## Eight canonical global tiers

Smallest to largest: Micro (12px), Mini (20px), Compact (28px), Medium (36px), Standard (44px), Supreme (60px), Macro (76px), Titanic (92px).

The full height, stroke, radius, type, text-stroke, icon-stroke and focus dimensions are in the Global Defaults & Exception Index and `tokens.css`. Standard is the reference ratio (1.0). Do not duplicate those metrics or infer that every family supports every tier.

## Source and exception rules

- `tokens.css` owns shared values and global tier mappings.
- `studio-controls.css` and the owning family stylesheets define the cascade and family visual behavior.
- JavaScript factories own markup/state/interaction; `index.html` owns asset inclusion and load order.
- Family-specific exceptions must be explicit, narrow and source-backed.
- Spectrum tags, close controls, word toggles, switches, text areas and overlays retain distinct anatomy where documented.
- Composition sizing is opt-in. Use the specialist composition reference set; never infer reference tier from children, overwrite immutable origin tiers, or resolve from prior resolved values.

## Palette

The 12-stop local palette observed in `app.js` and `index.html` is Rose #FA618A, Coral #FF7F6B, Orange #FFA85C, Yellow #FFDA47, Lime #C0F240, Green #3FEE56, Teal #4EE4BE, Cyan #36E0F6, Royal #528FFA, Purple #A467F4, Magenta #F55EFC and Pink #FF7AC8. Confirm current source before changing it.

## Update procedure

1. Inspect current `tokens.css`, `index.html`, family sources and tests.
2. Change the canonical owner, not this reference, when production behavior changes.
3. Update consumers through existing inheritance/import paths.
4. Update the Defaults & Exception Index and Foundation only when their documented contracts change.
5. Update this router, README and affected specialist references so links and authority remain coherent.
6. Run relevant tests and report source, behavior, visual, responsive and accessibility evidence separately.

Do not treat README's historical five-tier prose or legacy upstream documentation as current authority.