# Split-left Pressed-in Icon Button Group

**Classification:** Buttons subgroup / pressed-in icon-button group variant.
**Status:** Source implementation and automated contract added; visual browser certification remains pending.

## Contract

- Each stacked option is a single-select radio button with a leading split-left icon rail and text label.
- The icon rail uses canonical `--sc-split-rail-track`, `--sc-stroke`, `--sc-icon-size`, and `--sc-icon-stroke` tokens.
- Selected rows reuse the existing pressed-in group primary-to-secondary fill, recessed shadow, and label displacement.
- In the selected row, the split-left icon glyph uses global Primary (`--sc-primary`) while the rail retains its Secondary surface; the SVG inherits the rail's `currentColor`.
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


## Shared row geometry

The pressed-in icon variant inherits the same row geometry as the non-icon pressed-in group and the segmented-controls donor. The outer shell owns the full tier perimeter and must establish a vertical flex-column layout; rows are border-box flex items so inline line-box/baseline gaps cannot inflate the stack. The first row uses `--sc-rail-size` (tier height minus the top and bottom shell strokes); each subsequent row uses `calc(var(--sc-rail-size) + var(--sc-stroke))`, with its top stroke included in that footprint. This keeps the complete first-row frame at exactly one global tier height and prevents an extra stroke from inflating the group. The rule scales through all eight global size tiers.
