# Studio Image Display Element

**Status:** Implemented; source contract and specimen added. Browser/visual verification remains pending.  
**Primary inventory:** Elements → Reusable Elements  
**Canonical owner:** `studio-image-display.js` and `studio-image-display.css`  
**Public API:** `window.StudioImageDisplay.create(options)`

## 1. Purpose and classification

Studio Image Display is a reusable image/thumbnail frame for video previews, artwork, channel assets and vertical short-form media. It is an Element rather than a complete media-management control: it owns the frame, aspect-ratio variants and image fitting, while the consumer owns upload, selection, replacement, playback, navigation and other task semantics.

The reusable Elements gallery demonstrates all three aspect ratios from the same factory. The gallery does not create a parallel image-frame implementation.

## 2. Visual contract

- The image viewport has a black background and a black perimeter.
- The frame uses the inherited Studio tier radius and stroke.
- A secondary-color outside stroke/outline distinguishes the frame from its surroundings.
- The black border remains the actual perimeter border; it is not replaced or recolored by the accent treatment.
- A primary-color inset stroke is rendered as a non-interactive overlay above the thumbnail image, inside the black border. It follows the inner rounded corners and does not alter image layout or aspect ratio.
- The image fills the viewport with `object-fit: cover` and centered positioning; it is cropped as necessary, never stretched.
- The frame clips image pixels and the primary overlay to the rounded inner corners.
- Layer order is: secondary outside outline → black perimeter border → primary inset overlay → image. The primary overlay uses the canonical primary pair token; the outside outline continues to use the secondary pair token.
- Empty state remains black and displays a restrained IMAGE marker outlined in the secondary color.
- The frame is full-width by default and derives its height from its selected aspect ratio.

## 3. Aspect-ratio variants

| Value | Ratio | Intended use | Default |
|---|---:|---|---|
| `16:9` | 16 / 9 | YouTube landscape video thumbnails and standard video previews | Yes |
| `1:1` | 1 / 1 | Square artwork, avatars or square asset previews | No |
| `9:16` | 9 / 16 | YouTube Shorts and other vertical short-form previews | No |

These are the only supported ratio values. Do not add arbitrary numeric ratios through the public API unless the element contract is deliberately extended with validation and tests.

The ratio changes the frame's width-to-height relationship only. It does not change border thickness, corner radius, image treatment or semantic behavior.

## 4. API and anatomy

```js
StudioImageDisplay.create({
  src: "",                 // optional image URL
  alt: "Image preview",    // descriptive alternative text
  aspectRatio: "16:9"      // "16:9" | "1:1" | "9:16"
});
```

The factory returns one frame element containing one media viewport and either:
- A native `img` with caller-supplied alternative text, lazy loading, asynchronous decoding and `object-fit: cover`; or
- A decorative placeholder with a meaningful accessible image label when no source is supplied.

Invalid aspect-ratio values throw a `TypeError`. Do not silently fall back to a different ratio.

## 5. Ownership and inheritance

| Concern | Owner |
|---|---|
| Global tier stroke and radius | `tokens.css` |
| Primary/secondary pair colors | Global token/pair system |
| Frame, image fitting, clipping, primary inset overlay and placeholder | `studio-image-display.css` |
| Factory, supported ratios and validation | `studio-image-display.js` |
| Placement, available width and surrounding layout | Consumer/module/composition |
| Upload, asset selection, replacement and media actions | Consumer |

The element inherits the current Studio size tier. It does not define a private size ladder and does not claim verified support across all eight tiers until each tier has been rendered and checked. Aspect ratio is independent of composition scaling.

## 6. Accessibility and responsive behavior

- Meaningful images require caller-provided descriptive `alt` text.
- Decorative use should pass an empty alt string and keep its meaning in surrounding content.
- The empty placeholder exposes a concise accessible image label and does not create a tab stop.
- The frame is not independently interactive and must not receive button semantics or keyboard focus.
- The image scales to its available width; its aspect ratio remains stable at narrow viewports.
- The consumer owns responsive width and placement. Do not distort the intrinsic ratio to fit a fixed-height layout.

## 7. Tests and verification

Source-contract coverage is in `tests/studio-image-display.test.mjs`. It verifies the allowed ratios, 16:9 default, black/secondary frame contract, canonical token inheritance, image fitting, asset load order, Elements registration and documentation.

Before claiming visual certification, inspect all three variants at representative wide and narrow viewports, at the relevant Studio tiers, with both a loaded image and the empty state. Check rounded clipping, secondary outside-outline visibility, black perimeter continuity, primary inset overlay visibility above image pixels, image crop, overflow and reduced zoom/reflow. Automated source tests do not prove rendered parity.

## 8. Change gates

1. Keep the factory and its CSS as the single canonical implementation.
2. Keep the Elements gallery as a consumer of the factory.
3. Do not move upload or asset-management behavior into this frame.
4. Preserve the three named ratio values and 16:9 default unless the contract is intentionally revised.
5. Update this guide, the Elements reference router, source map, test map and README whenever ownership or public API changes.
