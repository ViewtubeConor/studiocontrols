# StudioButton

Status: **shared Studio Controls button primitive**  
Module: `studio-button.js` (`StudioButton.create`, `StudioButton.markup`)  
Foundation: the shared split-shell anatomy in `studio-controls.css`.

## Purpose

One labeled action button for the Studio Controls library. It is the button every action row needs, without a per-feature copy of perimeter, face, type scale and focus styling.

`StudioButton` is not a new split-button family. It is the split shell used in `none` mode with a fixed face label, which is why a plain button and a split button cannot drift apart:

- one native `<button>` owns the single outer perimeter,
- no rails: the shell keeps one flexible column,
- the face is the shared primary split face (`.sc-split-label .sc-face`) with `data-vt-studio-button-face`,
- type scale, uppercase treatment, tracking, border, radius, background and focus outline all come from the Studio Controls tokens.

## Markup contract

```html
<button
  class="sc-control sc-split-shell sc-split-control sc-button sc-studio-button"
  type="button"
  data-geometry="shared-split"
  data-vt-studio-control="true"
  data-vt-studio-button="true"
  data-vt-studio-split="none"
  data-split="none"
  data-size="standard"
  aria-label="CREATE">
  <span class="sc-split-label sc-face" data-vt-studio-button-face>
    <span data-studio-button-label>CREATE</span>
  </span>
</button>
```

- `data-studio-button-label` is the stable label hook. Consumers swap its text for pending states instead of replacing the button contents.
- Passing a `subtitle` renders the shared two-line button face (`data-text-format="two-line"`, `.sc-text-title` / `.sc-text-subtitle`) instead of the single-line label.
- The accessible name defaults to the label, or `label subtitle` when a subtitle is present. Pass `ariaLabel` to override it.

## API

```js
// Element form, for building menus in script.
const button = StudioButton.create({
  label: "CREATE",
  type: "submit",
  attributes: { "data-playlist-create": "" },
});
host.append(button);

// Markup form, for template strings.
const html = StudioButton.markup({ label: "CREATE", type: "submit" });
```

| Option | Type | Default | Purpose |
|---|---|---|---|
| `label` | string | `""` | Face label, escaped before rendering. |
| `subtitle` | string | `""` | When set, uses the shared two-line button face. |
| `type` | string | `"button"` | Native button type. |
| `size` | string | `"standard"` | Studio Controls tier written to `data-size`. |
| `disabled` | boolean | `false` | Native disabled state. |
| `className` | string | `""` | Extra classes appended after `sc-studio-button`. |
| `ariaLabel` | string | derived | Accessible name override. |
| `attributes` | object | `{}` | Extra attributes; `false`/`null`/`undefined` are skipped, `true` and `""` render bare. |

## Consumers

`playlist-dropdown.js` renders its CREATE action with `StudioButton.markup` and swaps `[data-studio-button-label]` to `ADDING…` while creation is in flight, so pending state never rebuilds the primitive.

## Constraints

- Never add rails to `StudioButton`; a rail means the control is a split button or a field, not this primitive.
- Never restyle the face per consumer: label size, weight, stroke, case and tracking are global.
- Disabled treatment is the consumer's state styling. The primitive only forwards `disabled`.
- The button is full-row width, like every Studio control.
