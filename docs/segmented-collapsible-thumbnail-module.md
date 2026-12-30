# Studio Segmented Collapsible Thumbnail Module

**Classification:** Studio composition in Modules  
**Renderer:** `StudioThumbnailSegmentedModule` in `app.js`  
**Shared artwork owner:** `thumbnail-artwork.js` / `window.StudioThumbnailArtwork`

## Header

The module's disclosure header is a full-bleed 16:9 mountain-and-sun thumbnail graphic. The title and disclosure control sit above the artwork. The header ratio is a property-scoped media exception (`thumbnail-header-16:9`); it does not alter the global tier geometry of the module body, segmented controls, text or rails.

The text-input header variant retains its editable title field and selection control over the same artwork.

## Body

The expanded module contains the same shared mountain-and-sun graphic as its media preview, followed by the INFO / TAGS / NOTES segmented selector and its corresponding detail panels. The segment controls remain the canonical Studio segmented-button design and inherit global tier tokens.

## Shared thumbnail artwork

`thumbnail-artwork.js` is the single source of truth for empty-thumbnail SVG artwork. Its palette tone is selectable, but all consumers use the same mountain-and-sun silhouette:

- Studio Thumbnail Container and its top-split/collapsing module specimens.
- Studio Video Catalog trigger, rows and filmstrip through Thumbnail Container.
- Calendar Thumbnail Event Chip placeholder.
- Studio Segmented Collapsible Module header and body preview.
- Vault Storyboard Thumbnail and Reel cards.

Real supplied images continue to take precedence over the placeholder artwork.

## Acceptance checks

- Header is a native `summary` disclosure surface and retains keyboard operation.
- Header artwork is 16:9 and remains full-bleed at all eight global size tiers.
- Text-input variant preserves editable title and selection control.
- Body preview uses the same shared artwork factory, without a separate play glyph or text overlay.
- INFO / TAGS / NOTES segmented behavior remains unchanged.
- No component introduces a second thumbnail-artwork implementation.
