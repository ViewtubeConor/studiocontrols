# Studio Controls inventory groups

## Purpose

The library is grouped by the user's primary interaction model. Implementation files are not inventory categories: related specimens may be implemented in separate files but belong together when their behavior and role are the same.

## Primary groups

| Order | Group | Included families |
|---:|---|---|
| 01 | Buttons | Standard, split and icon buttons; single-select, multi-select and icon segmented button groups |
| 02 | Text fields | Text inputs, text areas and text boxes |
| 03 | Elements | Field labels, helper text, tooltips and status indicators |
| 04 | Modules | Containers, panels, toolbox/sub-toolbox modules, top-split/collapsing modules and AI modules |
| 05 | Number controls | Number counters, sliders, slider-input combinations, numeric readouts and reset/step rails |
| 06 | Switches and toggles | Binary controls, word toggles and RectSwitch |
| 07 | Dropdowns | Split dropdown, Spectrum tags, Publisher bar, Playlist menu, Legend multi, and Video catalog |
| 08 | Tags and badges | Spectrum tags, tag editors and closeable badges |
| 09 | Compositions | Multi-primitive layouts and composed workflows |

## Primary versus secondary classification

Every specimen is mounted exactly once, in one primary group. A specimen may declare one or more secondary groups when its overall form belongs to a composition but its primary interaction contract belongs elsewhere.

Secondary classification is represented as metadata and a navigational cross-reference. It must not clone or move the specimen DOM, create a second copy of its controls, or make the same specimen appear as two independent inventory entries.

### Publisher Bar exception

Publisher Bar has two valid identities:

- **Primary: Dropdowns.** Its user-facing interaction is an anchored trigger that opens and closes a menu/dialog surface.
- **Secondary: Compositions.** Its complete date/time scheduler composes a date picker, time selection, minute steppers, AM/PM controls and a scheduling action.

Therefore it is physically mounted under Dropdowns, marked with `data-library-secondary-groups="compositions"`, and linked from the Compositions group. The Compositions link targets the one Dropdowns specimen and opens both its primary group and the Publisher Bar subgroup before scrolling to it. This is the canonical pattern for future cross-family compositions.

## Placement rules

- Segmented controls are button groups, so they belong under **Buttons**, not the general Controls group.
- Sliders are value-adjustment controls, so all slider variants and slider-plus-number inputs belong under **Number controls**.
- Binary switches, word toggles and RectSwitch remain under **Switches and toggles**.
- Dropdowns are classified by their open-menu interaction, even when the menu's content is a larger composition.
- When uncertain, choose the primary group by the user's dominant interaction with the specimen; add a secondary reference only when the secondary identity is meaningful and documented.
