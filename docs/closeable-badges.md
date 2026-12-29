# Closeable badges

The Closeable Badges family includes the original closeable badge and two additive variants:

- **Original closeable badge:** label plus one trailing X action circle.
- **Editable closeable badge:** label plus pencil and X action circles.
- **Ranked editable closeable badge:** label plus pencil, X and a non-interactive rank circle.

The original implementation remains in `closeable-badges.js` / `closeable-badges.css`. The editable extensions live in `editable-closeable-badges.js` / `editable-closeable-badges.css` and reuse the original badge's global tier geometry and action-circle proportions.

The ranked variant accepts the real integer tag rank (1–100) and its resolved color. ViewTube owns ranking analysis and color resolution; Studio Controls owns presentation. The standalone library includes `tag-rank-colors.js` as a parity adapter for ViewTube's current five-band palette. It does not introduce a runtime dependency on ViewTube.

See [Editable and Ranked Closeable Badges](./editable-ranked-closeable-badges.md) for the component API, interaction contract, rank-color source, ownership boundaries and verification requirements.
