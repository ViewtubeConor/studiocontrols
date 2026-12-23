# CSS and JavaScript ownership map

This map records observed ownership boundaries. Current source and browser load order win; inspect before editing.

## CSS ownership

| File | Expected owner | Do not use it for |
|---|---|---|
| tokens.css | Shared local tokens, tier values/mappings, pair fallbacks, shared geometry variables | Family-only selectors or copied component defaults |
| studio-controls.css | Shared control foundation, common geometry, state rules, responsive and motion layers | Unrelated family implementation when a family stylesheet owns it |
| text-box-controls.css | Text-box family styling | Redefining shared field tokens |
| module-controls.css | Module family styling | Replacing shared split-shell geometry |
| module-body-typography.css | Module body text roles and typography | Global control typography authority |
| spectrum-tags.css | StudioSpectrumTag geometry and presentation | Changing global tier or pair defaults |
| spectrum-tag-dropdowns.css | Spectrum-tag dropdown family | Reimplementing general dropdown behavior without need |
| closeable-badges.css | Closeable badge family | Duplicating SpectrumTag semantics |
| tag-editor.css | Tag editor composition/behavior styles | Becoming a second tag or badge source |
| field-labels.css | Shared field-label presentation | Redefining field control geometry |
| upload-frame.css | Upload-frame family | Global shell geometry |
| video-catalog-dropdown.css | Video catalog dropdown family | Global dropdown token ownership |
| studio-component-grid.css | Component-grid composition | Redefining primitive anatomy |
| module-header-geometry.css | Module header geometry refinement | Competing global module defaults |

Stylesheet order in index.html is significant. The current cascade may intentionally contain later refinements. Repetition alone is not proof of duplication.

## JavaScript ownership

- app.js: direct primitive rendering and core direct interactions, including global palette/tier controls.
- binary-controls.js: binary control specimens, state handling and radio animation behavior.
- word-toggles.js: word/bar toggle family.
- segmented-controls.js: segmented selection, measured packing and keyboard behavior.
- spectrum-tags.js: spectrum color resolver and tag render/toggle behavior.
- Other family scripts are listed in the active index.html; inspect each before assuming responsibility.

## Change placement rule

- Global shared values -> tokens.css.
- Shared geometry/state behavior -> canonical shared CSS/JS owner.
- Family-specific structure or behavior -> family module.
- Page/specimen placement and ordering -> index.html or composition-only code.
- Tests -> tests/, preserving independent contract coverage.
- Research/decisions/audit evidence -> docs/.
- Experimental concepts -> isolated standalone HTML; never production CSS ownership.

## Before changing CSS

1. Read the complete relevant selector block and nearby cascade layers.
2. Search every selector/class/variable consumer.
3. Trace index.html import order and media-query scope.
4. Identify base, state, responsive, reduced-motion and family exception rules.
5. Determine final computed behavior before consolidation.
6. Make the smallest change at the narrowest correct owner.
7. Compare affected consumers and run relevant tests.

## Simplification rule

Prefer removing genuine duplication and reducing unnecessary specificity over adding overrides. Do not delete repeated selectors, keyframes, !important, media queries or event handlers until ownership, consumers and final behavior are proven. Preserve intentional specialization.
