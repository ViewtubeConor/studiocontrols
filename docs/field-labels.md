# Field labels

`field-labels.css` and `field-labels.js` own the configurable Field Labels specimen inside Elements. The specimen contains two independent families with one live preview per family.

## Single-row field labels

Text Input and Button share a single **Labeled Double Side Toggle** row:
- Left side selects **Text Input** or **Button**.
- Right side selects the control split: **None**, **Left**, **Right**, or **Double**.
- Side-label designs are deliberately excluded because they do not fit single-row controls.

A second Labeled Double Side Toggle row controls label appearance:
- Left side selects **Floating Label**, **Fixed Floating Label**, or **Fixed Label**.
- Right side selects the label position: **Top Left**, **Top Center**, **Top Right**, **Bottom Left**, **Bottom Center**, or **Bottom Right**.

## Multi-line and container labels

Text Area, Text Box, and Container all support the complete label design set:
- **Floating Label** — rests inside the field and rises to the selected edge position on focus or when content is present.
- **Fixed Floating Label** — a raised, filled chip that overlaps the field's border.
- **Fixed Label** — a bordered chip that straddles the selected top or bottom edge.
- **Side Label** — the established L7 SPINE colored treatment or L24 EDGE TAPE black treatment.

The component selector chooses Text Area, Text Box, or Container. A Labeled Double Side Toggle row then selects label design on the left and position on the right. The side-label style picker appears only when Side Label is selected. Side labels are available to all three multi-line/container components and never appear in the single-row family.

## Shared behavior

- Both settings rows use the repository's canonical `StudioWordToggles.labeledDoubleSideToggle` factory; their controls are real interactive toggle instances, not serialized markup or imitation buttons.
- All six top/bottom and left/center/right positions are supported by fixed and floating labels.
- Input and Button split choices retain the native shared split factories and geometry.
- Side-label previews use `StudioTextArea`, `StudioTextBox`, and `StudioContainer` factories. Text Area receives a programmatic label association.
- The preview uses existing library factories and does not duplicate primitive control markup.
- Sizes, typography, color pair, border, and focus continue to inherit the global Studio tokens and selected size tier.
- Settings remain within one Field Labels subgroup inside Elements; the two family sections own independent state and live previews.

## Verification

Run `npm test`. Browser verification should confirm both toggle rows cycle independently, all six placements render correctly, and Side Label is selectable for Text Area, Text Box, and Container only.
