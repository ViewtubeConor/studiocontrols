# Studio Spectrum Icons

## Source and inventory
Ported from the ViewTube dashboard development icon registry in `src/views/dashboard/WidgetPrimitiveExtensions.tsx`: 50 general-purpose identities from `WIDGET_TINY_ICON_SET` and 12 metric identities from `WIDGET_METRIC_ICON_SET`. The existing 12-color ViewTube spectrum is reused.

## Variants
- **Global Spectrum:** saturated spectrum surface, black glyph, no perimeter. Footprint, radius and glyph size inherit the selected global Studio tier.
- **Monochromatic Spectrum:** exact Spectrum Tags unselected-mode color construction: 35% spectrum / 65% white surface, the unmodified full-strength spectrum color for the glyph, and a border blended equally from that full-strength spectrum color and the light surface. No darkening or black blending is permitted. Border width and radius inherit global tier tokens.

Both variants share the same tier footprint. No new size tier or Vault Spectrum Tag geometry exception is introduced.

## Ownership
- `spectrum-icons.js`: donor icon identity inventory, palette mapping, accessible specimen markup and mounting.
- `spectrum-icons.css`: the two appearances and global-tier consumption.
- `tokens.css`: global height, radius, icon-size and stroke.
- `library-groups.js`: primary placement under Badges.
- `index.html`: stylesheet and script load order.

These are informational icon elements, not interactive icon buttons. Actions, pressed state, tooltips and activation effects remain owned by the square icon-button family.

## Accessibility
Each icon specimen exposes one image role and a stable accessible name. Its nested SVG is decorative and is not a keyboard stop.

## Verification
Run `npm test`; inspect all eight global tiers, both variants, and narrow/wide layouts. The saturated variant must remain borderless; the monochromatic variant must use the shared tier stroke and radius.
