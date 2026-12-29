# Studio Pagination — Global Defaults & Tier Integration Plan

**Status:** Planning only — no runtime or specimen changes in this plan PR.
**Date:** 2026-12-29
**Target:** `main`
**Working branch:** `plan/pagination-global-defaults-2026-12-29`
**Related implementation:** Pagination is already present on `main` through merged PR #403. This plan refines its integration with canonical global defaults; it does not recreate or replace the Pagination design.
**Existing design reference:** [Studio Pagination Composition](../docs/studio-pagination.md)
**Existing design plan:** [Pagination redesign plan](./pagination-redesign-plan.md)

## 1. Objective

Bring the existing Pagination composition into full compliance with the Studio Controls global settings and canonical primitive ownership model.

Pagination must respond to the same eight-tier global size system, typography, geometry, stroke, palette, focus, disabled, and interaction defaults as the rest of the library. It must use the canonical Rail Elements for all four navigation actions and use the Segmented Button Group as the composition-level design reference.

This is an integration and correction plan, not a visual redesign. Preserve the current Pagination anatomy, adaptive page window, accessible navigation semantics, and one-row behavior unless a change is necessary to satisfy the contracts below.

## 2. Current implementation baseline

The merged mainline implementation includes:
- `studio-pagination.js` and `studio-pagination.css`.
- A Pagination specimen registered in the Buttons group.
- A standalone HTML reference and `docs/studio-pagination.md`.
- A page-window helper, native button interactions, page-change event, and boundary states.
- Use of the canonical single-chevron rail factory for Previous/Next and the double-chevron rail factory for First/Last where available.

The current stylesheet applies a shared `.sc-pagination__button` rule to both navigation and page-number buttons. That shared rule includes fixed rail width/min-width and height/min-height. This means page-number cells inherit navigation sizing instead of expressing a minimum square footprint with permission to grow. The implementation also needs a focused audit to prove that every visible property is sourced from the active global defaults and canonical element owners rather than duplicated locally.

Do not assume the implementation is compliant merely because it references global CSS variables. Verify actual computed styles and the resolved token chain at every tier.

## 3. Normative design contracts

### 3.1 Global size tiers

Support the complete canonical tier sequence, in this order:

1. Micro
2. Mini
3. Compact
4. Medium
5. Standard
6. Supreme
7. Macro
8. Titanic

Pagination must not define a second tier list, local pixel ladder, independent size selector, or Pagination-specific scaling algorithm.

The active global size setting is the sole source of the selected tier. Changing it must update the entire Pagination composition, including:
- outer shell height and geometry;
- navigation rail dimensions;
- page-cell minimum dimensions and content sizing;
- border/stroke widths and dividers;
- chevron glyph scale and stroke;
- page-number typography;
- focus outline geometry;
- internal spacing and overflow behavior.

The mapping must use the exact canonical tier tokens and existing global selector mechanism. Do not create a parallel `data-size` authority that can drift from the global setting. If a composition-level tier attribute is required by the current architecture, it must be synchronized from the global setting and must not become independently user-editable.

### 3.2 Navigation controls: canonical square Rail Elements

The four navigation actions are First, Previous, Next, and Last.

- First and Last must use the canonical double-chevron rail Elements.
- Previous and Next must use the canonical single-chevron rail Elements.
- Each navigation face remains exactly 1:1 at every tier.
- Its width, min-width, height, min-height, rail inset, stroke, glyph dimensions, divider, radius, focus, pressed, and disabled treatments must come from the canonical rail element contract.
- Pagination may provide composition placement and semantic action wiring; it must not restyle or reconstruct rail geometry.
- Do not duplicate SVG path data, stroke values, square dimensions, focus rules, disabled colors, or held-state behavior in Pagination.
- Verify that all four controls preserve their square geometry at Micro through Titanic, including in narrow containers.

The canonical source of truth is the current Rail Elements implementation and its normative documentation. If a missing behavior is discovered, fix it in the Rail Elements owner first and consume it from Pagination.

### 3.3 Page-number cells: square minimum, flexible width

Page-number faces are not navigation rails and must not inherit a fixed-width rail rule.

- Each page-number cell has a minimum 1:1 footprint based on the active tier's canonical control height.
- The cell may expand horizontally when its content or inherited typography requires more room.
- It must never clip, crop, truncate, wrap, or visually collide with its number.
- Do not force a fixed width or max-width that prevents content fit.
- Keep number labels centered and inherit global typography directly: family, size, weight, line-height, tracking, case, text stroke, and alignment.
- Do not define local per-tier font sizes or typography overrides.
- The selected page retains the existing Secondary fill and `aria-current="page"` semantics.
- Nonselected page faces retain the global Primary fill and canonical foreground treatment.

Separate the role contracts in selectors and implementation. Suggested class ownership (names may adapt to existing conventions):
- `.sc-pagination__nav-button`: canonical Rail Element instance; square geometry is owned by Rail Elements.
- `.sc-pagination__page`: flexible page-number face; min-inline-size and min-block-size establish the square minimum, inline size may grow.
- `.sc-pagination__ellipsis`: noninteractive separator; no button semantics or tab stop.

Avoid applying a generic fixed-size button selector to both navigation and page-number roles.

### 3.4 Segmented composition reference

Use the current Segmented Button Group and Segmented Icon Button Group as the composition reference for:
- one continuous shared outer perimeter;
- canonical segment dividers;
- aligned faces and consistent tier height;
- selected-state treatment;
- global text formatting and palette roles;
- shared border/stroke geometry.

Pagination remains a single horizontal row. Do not copy the segmented control's responsive row-packing algorithm. Narrow containers must preserve the dimensions of all segments and expose horizontal scrolling/overflow without wrapping, shrinking, or distorting the controls.

Pagination is a Buttons composition, not a new primitive family. Its double-chevron controls remain independently catalogued under Elements → Rail Elements.

### 3.5 Global states and appearance

- Primary/Secondary pair colors come from the active global palette pair.
- Current page uses the global Secondary role; resting pages use Primary.
- Navigation pressed/held state uses the canonical Rail Element pressed-state behavior and applies to the complete face, not only the glyph.
- Hover must not become a persistent selected fill.
- Focus uses the canonical global focus treatment and remains visually distinct from selected and pressed states.
- Disabled navigation uses canonical disabled foreground treatment; do not apply blanket opacity to the whole control.
- Typography and text formatting are inherited from the global text settings, not duplicated locally.
- Do not add local shadows, glows, radii, borders, or transitions that conflict with global defaults.

## 4. Ownership boundaries

| Concern | Source of truth | Pagination responsibility |
|---|---|---|
| Eight size tiers and selected global tier | Global settings and `tokens.css` | Consume/synchronize; no independent selector |
| Control height, rail size, stroke, radius, focus and disabled states | Canonical global tokens and Rail Elements | Compose canonical instances |
| Single/double chevron SVG and rail behavior | `StudioRailElements` | Select direction and connect action |
| Shared segmented perimeter and divider pattern | Segmented Button Group styles | Apply composition structure without duplicating token values |
| Page-number text formatting | Global typography settings/tokens | Inherit and center |
| Page-cell minimum square and content growth | Pagination page-face role, constrained by global geometry | Set minimums and flexible sizing only |
| Page-window algorithm and navigation semantics | `StudioPagination` | Own pagination-specific behavior |
| Outer row layout and narrow overflow | Pagination composition | Own one-row layout and horizontal overflow |

Composition-owned layout must remain separate from child-owned control geometry and typography. Never compute a new tier from already-resolved dimensions; all resolution must use canonical tier tokens and immutable base metrics.

## 5. Implementation work packages

### WP1 — Audit global settings and token resolution
- Trace the active global size selector through its state, DOM synchronization, and CSS token resolution.
- Record the exact eight tier values and the canonical variables used for control height, rail size, stroke, typography, focus, and palette.
- Verify whether Pagination receives global size changes automatically or currently relies on a local/static attribute.
- Identify any local Pagination values that duplicate global defaults.

### WP2 — Separate navigation and page-face roles
- Refactor the shared Pagination button styling so navigation controls consume Rail Element geometry and page faces use a flexible square minimum.
- Preserve native button semantics and current-page behavior.
- Ensure number labels remain visible at all tiers and with all supported global text-format settings.

### WP3 — Canonicalize all four navigation controls
- Confirm First/Last instantiate the double-chevron Rail Elements.
- Confirm Previous/Next instantiate the single-chevron Rail Elements.
- Remove any Pagination fallback geometry or duplicated glyph implementation if the canonical API can provide the required behavior.
- Keep the four controls exactly square and preserve canonical pressed, focus, and disabled states.

### WP4 — Match segmented composition conventions
- Verify one shared perimeter and canonical dividers.
- Keep a single row at all widths.
- Preserve segment dimensions and use horizontal overflow rather than wrap or squash.
- Do not import row-packing behavior from Segmented Controls.

### WP5 — Tests, reference, and documentation
- Add contract tests for global selector synchronization and all eight tiers.
- Add computed-style or browser assertions for square navigation faces and flexible page cells.
- Add regression coverage for global typography, palette pair changes, focus, disabled, and held states.
- Update the standalone reference so all eight tiers and representative text-format settings can be inspected.
- Update `docs/studio-pagination.md` with the final ownership and global-default contract.

## 6. Acceptance criteria

### Global settings
- [ ] Pagination follows the active global tier setting across all eight tiers.
- [ ] No Pagination-only size selector or duplicate tier scale exists.
- [ ] Global typography, text formatting, palette pair, stroke, focus, and disabled settings resolve from canonical sources.
- [ ] Changing a global setting updates every Pagination specimen and instance without reload or stale dimensions.

### Navigation rails
- [ ] First, Previous, Next, and Last all use canonical Rail Elements.
- [ ] All four navigation faces remain exactly 1:1 at all eight tiers.
- [ ] No Pagination-owned duplicate rail dimensions, SVG paths, strokes, focus rules, or disabled rules remain.
- [ ] Held/pressed state applies to the whole face and always clears on release, cancellation, lost pointer capture, blur, or touch interruption.

### Page-number faces
- [ ] Every page face has a minimum square footprint derived from the active tier.
- [ ] Page faces can grow horizontally when required by content or typography.
- [ ] No number clips, truncates, wraps, or collides at any tier.
- [ ] Page typography inherits the global text-format settings with no local tier overrides.

### Composition and regression
- [ ] The outer perimeter and dividers match Segmented Button Group conventions.
- [ ] The control remains one row at narrow widths; overflow is horizontal and controls do not shrink.
- [ ] Existing page-window, current-page, disabled-boundary, keyboard, focus, and page-change behavior remains correct.
- [ ] The Pagination specimen appears once under Buttons; double-chevron Elements appear under Elements → Rail Elements.
- [ ] Existing Segmented Controls and other primitive families show no regression.

### Verification
- [ ] Automated tests pass on the implementation branch.
- [ ] Browser visual QA covers Micro, Mini, Compact, Medium, Standard, Supreme, Macro, Titanic.
- [ ] Browser QA covers first/middle/last page, compact totals, narrow overflow, and large page labels.
- [ ] Browser QA covers both palette pairs, text formatting, focus, pressed/held, and disabled states.
- [ ] Screenshots or a concise QA record are committed with the implementation.

## 7. Constraints and non-goals

- This plan does not implement code or alter the existing Pagination reference.
- Do not modify `tasks/plan.md` or `tasks/todo.md`; they remain owned by Studio Overlays & Feedback.
- Do not replace or rewrite `tasks/pagination-redesign-plan.md` or its todo; this plan is a focused follow-on for global-default integration.
- Do not redesign the Pagination page-window algorithm or navigation anatomy.
- Do not modify the global tier system or segmented controls to accommodate Pagination; fix the consumer integration or canonical owner where appropriate.
- Do not add per-component hardcoded geometry, typography, colors, or `!important` overrides.
- Work must be implemented on a feature branch and submitted as a PR. Do not commit directly to `main` or merge without explicit approval.

## 8. Source files to inspect during implementation

- `tokens.css` and the global size/settings control implementation.
- `studio-pagination.js` and `studio-pagination.css`.
- `studio-rail-elements.js` and `studio-rail-elements.css`.
- `segmented-controls.js` and the active Segmented Button Group stylesheet rules.
- `docs/studio-pagination.md`.
- `reference-html/buttons/studio-pagination-control-v2.html`.
- Relevant global-default, rail-element, segmented-control, and pagination tests.
