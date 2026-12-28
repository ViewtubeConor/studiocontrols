# Field labels

`field-labels.css` and `field-labels.js` own every fixed and floating label in Studio Controls. The library presents one configurable specimen instead of stacking every variation in the section.

## Settings menu

The Field Label subgroup follows the Component Grid's settings-picker pattern:

- **Component:** Text Input, Button, Text Area, or Text Box.
- **Label placement:** Fixed, Floating, or Side, constrained to the placements supported by the selected component.
- **Position / configuration:** Fixed labels expose the six top/bottom and start/center/end positions. Floating input labels expose no split, split left, split right, and double split. Text areas retain their no-split fixed/floating variants. Side labels expose the colored L7 SPINE and black L24 EDGE TAPE treatments.
- **Control split:** Fixed text inputs and buttons expose no split, split left, split right, and double split configurations.
- **Label treatment:** Fixed labels retain both the standard chip and inset-stroke chip treatments.
- **Live preview:** Exactly one specimen is rendered from the selected settings using the existing library factories.

Changing the component resets placement and variant to the first valid choice. Changing placement resets its variant to the first supported choice. Unsupported combinations are never offered.

## Rendering contract

- **One tag.** A label is a single `.sc-fl-tag` inside a `.sc-fl` host that wraps one control. The host, not the control, positions the tag, so the control's own clipping never cuts it.
- **Fixed placements.** `data-placement` on the tag is one of `top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center`, or `bottom-end`. The tag is centred on the control's top or bottom edge. Start and end offsets add the split rail track on that side, so a label never sits over an icon section.
- **Floating.** The same tag rests inside the field as plain text and rises into the top-start fixed placement on focus or when the field has a value. It uses one transition list on `--sc-focus-fade` with one easing token, and no transition under reduced motion.
- **Side labels.** The selected Text Box is wrapped by the existing side-label surface. L7 SPINE uses the secondary color; L24 EDGE TAPE uses black. The separate side-label compositions for Text Area, Text Box, and Container families remain intact.
- **Sizes.** Only the tag height is tier specific (`--sc-fl-height`, 42 / 35 / 28 / 20 / 17 / 14 / 12 / 10). Stroke, radius, font, and colors come from global tokens.
- **Accessibility.** Text inputs and text areas get a real `<label for>`. Buttons and side-label decoration keep their own accessible names; decorative tags are hidden from assistive technology.
- **Markup.** The preview builds controls from `inputField`, `StudioSplitButton`, `StudioTextArea`, and `StudioTextBox`; it does not duplicate primitive control markup.
- **Global defaults.** Settings pickers reuse Component Grid picker classes, compact global dropdown sizing, shared split geometry, and responsive full-width layout.


## Field Label section structure
The library presents two vertically stacked, independently configured Field Label sections:
- **Single-row field labels:** Text Input and Button.
- **Multi-line and container labels:** Text Area, Text Box, and Container.

Each section owns its component, placement, variant, split, and treatment selections and its own live preview. Settings dropdowns open below their triggers. Text Areas retain fixed/floating label placement; Text Boxes and Containers use side-label treatments.
