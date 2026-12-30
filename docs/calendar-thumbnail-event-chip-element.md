# Calendar Thumbnail Event Chip Element

**Classification:** reusable interaction-bearing Element  
**Source design:** ViewTube `StudioCalendarThumbnailEventChip` in `src/studio-ui/primitives/StudioCalendarPrimitives.tsx` and `studio-calendar-primitives.css`  
**Studio Controls implementation:** `calendar-thumbnail-event-chip.js` / `calendar-thumbnail-event-chip.css`

## Anatomy

- A single horizontal event chip with a black global-stroke perimeter.
- A left media panel showing a supplied thumbnail or the shared mountain-and-sun thumbnail artwork when no image is supplied.
- A shared black vertical divider between media and event information.
- A flexible body containing a left-aligned event label and optional status.
- Optional selected state and click callback.

## Global inheritance

The outer chip consumes the selected global size tier directly:

- Height: `--sc-height`
- Stroke: `--sc-stroke`
- Radius: `--sc-radius`
- Typography: `--sc-font`, `--sc-font-size`, `--sc-weight`, `--sc-line`, `--sc-case`
- Focus: `--sc-focus`, `--sc-focus-offset`
- Primary surface: solid `--sc-primary`
- Selected surface: solid `--sc-secondary`

The element supports all eight canonical tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. It does not declare local tier dimensions, a local scale ladder, a blended primary fill or an alternate size system.

## Property-scoped geometry exception

The media panel is the only fixed-ratio region. It uses a 16:9 aspect ratio and derives its width from the selected chip height. This deliberately overrides the global split-face 1:1 default for the media panel only. The outer chip remains full-width and tier-height; the adjacent information panel consumes the remaining width.

The exception does not change the body geometry, global tier, outer corner radius, stroke, typography or focus behavior.

## API

`StudioCalendarThumbnailEventChip.create({ label, thumbnailSrc, thumbnailAlt, status, kind, selected, onClick })`

- `label`: event label; left aligned and ellipsized when constrained.
- `thumbnailSrc`: optional thumbnail image URL.
- `thumbnailAlt`: optional accessible image description.
- `status`: optional trailing status.
- `kind`: event category metadata; defaults to `publish`.
- `selected`: selects the global secondary surface.
- `onClick`: optional click callback; when present, the chip is a native button.

## Ownership

This is an individual Element, not a complete calendar or event-card composition. Its own source owns media/body arrangement and the one 16:9 media exception. The parent owns placement and available width. Global tokens remain the only source of tier geometry and color roles.

## Verification

The source-contract test checks gallery registration, all-eight-tier support, solid primary fill, tier-token inheritance and the fixed 16:9 media exception.
