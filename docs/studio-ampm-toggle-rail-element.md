# AM/PM Toggle Rail Element

**Inventory:** Elements → Rail Elements  
**Canonical implementation:** `studio-rail-elements.js` and `studio-rail-elements.css`  
**Consumer:** Publisher Bar (`publish-bar.js` / `publish-bar.css`)

## Purpose

The AM/PM Toggle Rail is a reusable two-section split-rail element for choosing one of two mutually exclusive period values. It uses the same vertical split-rail anatomy as the existing AM/PM section in the Publisher Bar.

## Anatomy and ownership

- One continuous vertical rail containing two equal action cells.
- AM is the first/top cell; PM is the second/bottom cell.
- The horizontal divider belongs to the canonical element and uses `var(--sc-stroke)`.
- The outer perimeter, track width, height, radius and placement belong to the parent split-rail composition.
- The active option uses the same black/white selected treatment as the existing Publisher Bar control.
- Typography, stroke, focus and disabled foreground inherit shared Studio tokens.

The element does not define a size tier or local tier metrics. It inherits the active global tier through the surrounding Studio scope. Its default class is only `.sc-ampm-toggle-rail`; child options do not use `.sc-side-action`. The owning square shell supplies the only outside perimeter. The rail and options suppress inline borders (including compatibility overrides for legacy `.sc-word-rail` / `.sc-split-rail` class combinations), while the AM/PM divider remains a single horizontal stroke.

## API

```js
const rail = StudioRailElements.createAmPmToggleRail({
  value: "AM",                 // "AM" | "PM"
  disabled: false,             // boolean or (option) => boolean
  onChange: (value, event, button) => {},
  railClass: "sc-ampm-toggle-rail",
  railLabel: "Select AM or PM",
  side: "end",
  size: undefined
});
```

The returned rail exposes:

- `getValue()` — current `"AM"` or `"PM"` value.
- `setValue(value)` — updates the selected option.
- `setDisabled(disabled)` — updates both options' disabled state.
- `ampmchange` — bubbling custom event with `detail.value`.

Both options are native buttons with `aria-pressed`, so pointer, touch and keyboard activation use native button semantics. The control never allows both options to be selected simultaneously.

## Publisher Bar integration

Publisher Bar owns the date/time model and converts the selected period into its minute-of-day value. It mounts the canonical rail factory and keeps its existing public `publishchange` event and `getValue()` shape. It must not maintain a second AM/PM button implementation or duplicate selected-state styling.

## Verification

Run `npm test`. The AM/PM rail contract test covers canonical factory ownership, global token use, Elements inventory placement, Publisher Bar reuse, exclusive selection, change callbacks and disabled behavior.
