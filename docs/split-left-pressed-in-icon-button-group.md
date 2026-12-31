# Split-left Pressed-in Icon Button Group

**Classification:** Buttons subgroup / pressed-in icon-button group variant.
**Status:** Source implementation and automated contract added; visual browser certification remains pending.

## Contract

- Each stacked option is a single-select radio button with a leading split-left icon rail and text label.
- The icon rail uses canonical `--sc-split-rail-track`, `--sc-stroke`, `--sc-icon-size`, and `--sc-icon-stroke` tokens.
- Selected rows reuse the existing pressed-in group primary-to-secondary fill, recessed shadow, and label displacement.
- Typography, height, stroke, radius, focus and tier metrics inherit from global tokens and the existing pressed-in group.
- Icons use `StudioIcon.markup`; no duplicate SVG registry is introduced.
- Keyboard behavior includes arrow navigation, Home/End, roving tab stop, and the bubbling `pressedchange` event.
- The icon rail is decorative; the full row is the sole interactive target.

## Ownership

- Renderer and keyboard behavior: `studio-pressed-icon-group.js`.
- Shared pressed-in visuals: `studio-pressed-group.css`.
- Split-left icon rail extension: `studio-pressed-icon-group.css`.
- Global geometry and tier metrics: `tokens.css` / `studio-controls.css`.
- Library registration: `library-groups.js`.
- Standalone reference: `reference-html/buttons/split-left-pressed-in-icon-button-group.html`.

This is a sibling subgroup, not a replacement for the non-icon pressed-in group. It reuses the existing row and pressed-state classes so both variants share one visual source of truth.
