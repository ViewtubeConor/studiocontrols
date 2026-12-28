# StudioLegendMulti

Status: **shared runtime module** (`legend-multi.js`)  \
Foundation for the Legend multi-select dropdown and every dataset dropdown built on it, including `StudioPlaylistDropdown`.

## Purpose

One implementation of the Legend multi-select dropdown owns the trigger, the menu, the selection state, the count badge, the keyboard model and the ARIA contract. Consumers supply data and, when they need extra rows, extend the menu through the `menuTop` and `menuBottom` slots instead of rebuilding the dropdown.

The standalone library shows a single standard-sized Legend specimen as the Legend multi subgroup in Dropdowns, mounted from this module with no visual change.

## JavaScript API

```js
const dropdown = StudioLegendMulti.create({
  id: "legend-standard",
  label: "LEGEND",
  items: [
    { value: "a", label: "SERIES A" },
    { value: "b", label: "SERIES B" }
  ],
  selectedValues: ["a"],
  placeholder: "ANY",
  mark: "cross",              // "cross" (Legend) or "check" (data consumers)
  allowClear: true,
  menuTop: null,              // Node or HTML string, rendered above the options
  menuBottom: null,           // Node or HTML string, rendered below the options
  formatSummary: null,        // (selectedItems) => { text, title, badge, badgeAria }
  emptyLabel: null,           // string or ({ total, visible }) => string
  onSelectionChange(selectedValues, { items }) {}
});

dropdown.setSelected(["a", "b"]);
dropdown.getSelected();
dropdown.getItems();
dropdown.setItems([{ value: "a", label: "SERIES A" }]);
dropdown.addItem({ value: "c", label: "SERIES C" }, { select: true });
dropdown.setFilter((item) => item.label.includes("SERIES"));
dropdown.getVisibleValues();
dropdown.open();
dropdown.close(true);
dropdown.destroy();
```

## What the module owns

- The `.sc-dropdown.sc-legend-multi` shell, the floating `.sc-legend-label`, the trigger with the shared chevron rail, the count badge and the menu.
- Selection state: toggling an option, `setSelected`, `clear`, and the `data-selected-values` mirror on the root.
- Summary text and badge formatting through `formatSummary`; the Legend default shows the first selected label and a `+N` badge.
- Keyboard: Arrow Up/Down, Home, End, Enter/Space, Escape; outside-pointer dismissal; focus return to the trigger.
- ARIA: `aria-haspopup`, `aria-expanded`, `aria-controls`, `role=listbox`, `aria-multiselectable`, `role=option`, `aria-selected`, `aria-hidden` on the closed menu.
- Rebuilding option nodes only when data or filtering changes, so selection never drops keyboard focus.

## What consumers own

- Data shape and stable values. Use IDs, not display names, as `value`.
- Any extension UI, passed as `menuTop` or `menuBottom` nodes; the module places them around the options and does not restyle them.
- Their own state persistence through `onSelectionChange`.

## Styling

`studio-controls.css` carries the shared Legend rules. Consumers add only their own rows and should not redefine the trigger, menu, options, checkbox, badge or chevron. Sizing always derives from the active global tier.

## Verification

- `tests/legend-multi.test.mjs` covers loading order, the public API, the owned contract, slot placement and that the Legend specimen and Playlist dropdown share one implementation with no duplicated Legend CSS.
- Browser check: the Legend specimen's computed styles and geometry are identical to the previous `app.js` template across trigger, label, badge, chevron, menu, options, checkbox and clear button, open and closed.
