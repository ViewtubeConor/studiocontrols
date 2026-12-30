# Primitive Library Inventory and Reconciliation Contract

**Status:** Current-main inventory baseline  
**Updated:** 2026-12-29  
**Scope:** The Confirmed Primitive Library in `index.html`, its specimen factories, and `library-groups.js`.

This document describes what the current library registry is responsible for showing. It is not a claim that every internal helper or every exported factory must have its own top-level specimen. A public Element should be individually discoverable when it is independently reusable; a Composition may contain many primitives without duplicating them as separate compositions.

## Primary library groups

The current registry contains twelve primary groups. Their order is intentional and is also the order used by the library navigation.

| # | Group | Current registry scope |
|---:|---|---|
| 01 | Buttons | Split buttons, square icon buttons/effects, single-face Studio Button, segmented controls |
| 02 | Text Fields | Text input, text area, text box |
| 03 | Elements | Field-label configuration, reusable Elements gallery, rail Elements gallery, tooltips, checklist progress bar |
| 04 | Overlays & Feedback | Overlay specimen family |
| 05 | Modules | Containers, thumbnail containers, toolbox/sub-toolbox, multi-section, segmented-thumbnail, header/input/textarea/top-split/panel/collapsing modules, AI module families |
| 06 | Number Controls | Number controls, bar-toggle, sliders, slider input |
| 07 | Switches and Toggles | Binary controls and rectangular switch |
| 08 | Word Controls and Toggles | Word-toggle family and word-toggle controls |
| 09 | Dropdowns | Standard dropdown, spectrum-tag dropdowns, publisher bar, playlist and legend multi-dropdowns, video catalog |
| 10 | Tags | Spectrum tags, closeable badges, tag editor |
| 11 | Badges | Square-icon badges, split badges, badge-switch composition |
| 12 | Compositions | Upload frame, Vault asset list/filmstrip, interactive checklist, component grid |

The registry currently has more specimen selectors than group headings. A selector represents one mounted direct specimen; nested examples inside a specimen remain part of that specimen unless intentionally promoted to an independent Element.

## Standalone Elements

### Fixed Field Label

`StudioFieldLabels.createFixedLabel(text, placement)` is a reusable factory, not merely a setting in the Field Labels configuration composition. The Reusable Elements gallery now mounts a standalone **Fixed Field Label** preview using that factory.

### Rail Elements

Rail Elements are catalogued in their own Elements specimen. The visible 03 subgroup restores the combined square-framed Rail element buttons layout from canonical factories, including:
- Up/down, left, and right chevron rail actions
- Double-chevron left and right actions
- Icon, reset, X, and disclosure rail buttons
- AM/PM toggle rail
- Download split icon
- Four-arrow attention toggle and continuous four-arrow animation

These remain Elements. They are not promoted to top-level Buttons because their intended geometry and semantics are rail primitives.

### Other reusable Element previews

The Reusable Elements gallery includes factory-derived previews for slider value readout/input, bar-toggle cell, word-toggle label cell, counter value cell, button text body, badge Element, and now fixed field label. A preview should be extracted from its canonical factory rather than redrawn with independent markup.

## Registry and validation rules

1. Every primary group has a stable, unique ID.
2. Every direct specimen selector is registered once. Do not register a second selector for the same node merely because it also has a class that the first selector already matches.
3. Every selector must resolve to exactly one mounted specimen at runtime. Optional factory absence should be visible in diagnostics rather than silently mistaken for a complete inventory.
4. Every mounted specimen must contain actual preview content. A heading and description alone do not constitute a working specimen.
5. Unassigned direct sections must be surfaced for review. Automatic classification is a fallback, not a substitute for adding the specimen to its intended group.
6. Registry integration loads after all specimen factories and mounting scripts.
7. The component grid remains outside the delegated direct-primitive event host because it owns its own interactions.
8. Tests must assert the current twelve-group registry and selector uniqueness. They must not retain historical group counts or selector totals.

## Known boundaries and audit notes

- The single-face Studio Button specimen is registered in Buttons and its factory is loaded before its specimen script. Static source confirms the expected mounting path. A subgroup that appears empty in a live browser still requires runtime DOM/console inspection; static source cannot establish the cause.
- Field-label variants are selected in the Field Labels configuration composition rather than all being stacked as separate previews. The standalone fixed-label Element is now separately discoverable.
- Closeable Badge variants remain demonstrated within their owning badge specimen rather than duplicated as independent primary groups.
- The current mainline registry does not contain a `StudioPagination` specimen or a `StudioPagination` factory registration. Do not add a placeholder registry entry until a real factory and mounted specimen exist.
- This inventory is a maintained contract, not yet a generated manifest of every JavaScript export. When a new public factory is introduced, update its specimen and this inventory in the same change.

## Change checklist

- [ ] Add or update the canonical factory.
- [ ] Add a factory-derived specimen or explain why the API is internal/compositional.
- [ ] Assign each direct specimen to exactly one primary group.
- [ ] Keep script order after dependencies and before `library-groups.js`.
- [ ] Add or update reconciliation tests.
- [ ] Confirm the subgroup has actual content in a browser at the deployed/preview revision.
- [ ] Update this inventory when the public catalog changes.
