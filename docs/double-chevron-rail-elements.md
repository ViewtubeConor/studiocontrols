# Double-Chevron Rail Elements

**Inventory:** Elements → Rail Elements  
**Canonical source:** `studio-rail-elements.js` and `studio-rail-elements.css`  
**Consumers:** Pagination First/Last actions and any reusable beginning/end navigation rail.

## Variants

- **Double Chevron Left** — two left-facing chevrons in one centered SVG; default accessible name is “First page”.
- **Double Chevron Right** — two right-facing chevrons in one centered SVG; default accessible name is “Last page”.

Both are native buttons. The caller may override the accessible label, disabled state, class name and activation callback. The glyphs are vector paths, not text characters, so their shape and stroke remain consistent at every global tier.

## Geometry and visual contract

- The default footprint is a square rail face: minimum width equals the rail height (1:1).
- The face inherits `--sc-rail-size`, `--sc-rail-glyph-size`, `--sc-rail-chevron-stroke`, `--sc-rail-bg`, `--sc-rail-icon-color`, `--sc-rail-disabled-foreground`, `--sc-focus`, `--sc-secondary`, `--sc-stroke` and `--sc-border`.
- The element owns its glyph and button semantics; the parent composition owns the shared outer perimeter, divider and placement.
- Resting face uses the canonical rail background. The active/pressed face uses Secondary. Focus and disabled states use the canonical rail-element contract.
- No local tier table, custom font, hardcoded tier dimensions or duplicate icon-stroke values are permitted.

## Expandable rail sections

Pagination page-number and ellipsis sections use the shared `.sc-expandable-rail-cell` contract. Each cell starts at a 1:1 minimum footprint (minimum width equals rail height), but uses its intrinsic content width when a multi-digit number, ellipsis or other label needs more space. The cell stays the same height as its neighboring rail faces; it grows horizontally rather than shrinking text, wrapping, or distorting the square First/Last controls.

The double-chevron buttons themselves remain square by default. A parent may use the same expandable-cell contract when a double-chevron action must carry additional visible content.

## API

```js
const first = StudioRailElements.createDoubleChevronButton({
  direction: "left",          // "left" | "right"
  label: "First page",        // defaults by direction
  disabled: false,
  onActivate: (event, button, direction) => {}
});

const last = StudioRailElements.createDoubleChevronButton({
  direction: "right",
  label: "Last page"
});
```

The standalone SVG renderer is also available as `StudioRailElements.doubleChevronSvg(direction)`. Unsupported directions throw a `TypeError`.

## Catalog

Both variants appear as individual specimens in **Elements → Rail Elements**, using the active global size tier and color pair. They are reusable Elements, not a second Pagination composition. Pagination remains catalogued once under Buttons.

## Verification

Run `npm test`. The dedicated contract test verifies both vector directions, factory semantics, labels, disabled behavior, callback behavior, token inheritance, square minimum geometry and horizontal content expansion.
