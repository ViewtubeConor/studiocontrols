# Video Catalog Icon-Spectrum Tag Variants

The standalone Studio Controls video catalog uses ViewTube's `StudioSplitLeftSpectrumTag` design for its three metadata badges: views, duration, and publish date.

## Supported brackets

| Property | 16px compact | 20px expanded |
| --- | ---: | ---: |
| Height | 16px | 20px |
| Text | 10px | 16px |
| Icon | 10px | 14px |
| Border | 2px | 2px |
| Radius | 4px | 5px |
| Horizontal padding | 4px | 5px |
| Icon/text gap | 3px | 4px |
| Weight | 1000 | 1000 |

The 16px bracket remains the default in live video-catalog option rows to preserve the existing dense three-metric layout. The specimen beneath the catalog displays all three metadata tags in both 16px and 20px sizes.

## Color and icon contract

- The tags reuse the same alphabetical spectrum identity resolver as StudioSpectrumTag.
- The icon is inline with the label, has no separate rail or divider, and uses the tag's current text color.
- The tag fill is the spectrum color mixed 35% with white; the border is a 50/50 mix of text color and fill.
- In video catalog rows, the views and publish-date tags use the primary/accent color; the duration tag uses the secondary color.
- The icon set is Eye (views), Clock (duration), and Calendar (publish date).

## Ownership

- `video-catalog.js` owns the standalone renderer and the paired size specimen.
- `video-catalog-dropdown.css` owns the catalog-local geometry and specimen layout.
- `tests/video-catalog-tags.test.mjs` protects both size brackets and the upstream 20px measurements.

The 20px bracket is a named tag variant, not a global size-tier mapping. It does not change the global Studio Controls tier geometry or the existing 16px catalog rows.
