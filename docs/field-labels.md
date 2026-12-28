# Field labels

`field-labels.css` and `field-labels.js` own every fixed and floating label in Studio Controls. No other file styles a label.

- **One tag.** A label is a single `.sc-fl-tag` inside a `.sc-fl` host that wraps one control. The host, not the control, positions the tag, so the control's own clipping never cuts it.
- **Fixed placements.** `data-placement` on the tag is one of `top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center`, `bottom-end`. The tag is centred on the control's top or bottom edge. Start and end offsets add the split rail track on that side, so a label never sits over an icon section.
- **Floating.** The same tag rests inside the field as plain text and rises into the top-start placement on focus or when the field has a value. It uses one transition list on `--sc-focus-fade` with one easing token, and no transition at all under reduced motion.
- **Sizes.** Only the tag height is tier specific (`--sc-fl-height`, 42 / 35 / 28 / 20 / 17 / 14 / 12 / 10). Stroke, radius, font and colours come from the global tier tokens.
- **Accessibility.** Text inputs and text areas get a real `<label for>`. Buttons keep their own accessible name and the tag is `aria-hidden`.
- **Markup.** The section builds controls from `inputField`, `StudioSplitButton` and `StudioTextArea` in `app.js`; it adds no control markup of its own.
- **Side labels.** Colored L7 SPINE and black L24 EDGE TAPE side labels are included in this Field Labels subgroup. The same wrapper is reused as text-area, text-box and container variants in those families.
