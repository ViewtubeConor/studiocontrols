# Segmented Spectrum Stat Badges

**Classification:** Composition family specimen / segmented split-stat badge version  
**Inventory:** Badges → Segmented Split Stat Badges  
**Reference tier:** Standard  
**Sizing policy:** Opt-in preserve-ratios composition  
**Canonical implementation:** `segmented-spectrum-stat-badges.js` and `segmented-spectrum-stat-badges.css`

## Purpose

Present the twelve ViewTube analytics metrics as one horizontally segmented split-stat rail. Each segment keeps a fixed spectrum identity and displays a metric label with its value. The rail occupies the full width of its parent; overflow remains inside the rail and never expands the page.

This extends the existing Split Stat Badges and Segmented Split Stat Badges specimens. It does not replace or rename those designs.

## Canonical metric order

The metric index is the spectrum palette index. The component must not sort, alphabetize, recolor, or infer metric colors from label text.

| Index | Metric | Medium / Compact label | Mini / Micro label |
|---:|---|---|---|
| 01 | Views | Views | V |
| 02 | Engaged Views | Eng. | ENG |
| 03 | Watch Time | Watch | WT |
| 04 | Subscribers | Subs | SUB |
| 05 | Revenue | Rev. | REV |
| 06 | Comments | Cmts | CMT |
| 07 | Average % Viewed | Avg. % | AVP |
| 08 | Average View Duration | Avg. Dur. | AVD |
| 09 | Likes | Likes | LIK |
| 10 | RPM | RPM | RPM |
| 11 | Shares | Shares | SHR |
| 12 | Playlist Saves | Saves | SAV |

The color source is `StudioSpectrumTag.VT_SPECTRUM_PALETTE_06`, in its existing order. Metric values in the gallery are demonstration data and must be replaced by real analytics values by consuming applications.

## Treatments

- **Spectrum Split:** metric color on the icon rail and face; black type; white numeric face treatment.
- **Spectrum Accent:** black face treatment with the metric color carrying the label and rail identity.
- **Spectrum Glass:** metric-color rail with a softly tinted face derived from the same metric color.

All three treatments use the same metric manifest, palette lookup, rail geometry, scroll behavior and tier resolver. The treatment is not allowed to change metric order or color identity.

## Ownership and reuse

- Palette: `StudioSpectrumTag.VT_SPECTRUM_PALETTE_06`.
- Eight-tier metrics and proportional child resolution: `StudioChecklistSizing` and `tokens.css`.
- Split icon rail: `StudioIcon.rail()`.
- Global control shell, typography, stroke and split dimensions: existing Studio control classes and tokens.
- Composition: owns the full-width viewport, horizontal track, overflow arrows and gallery arrangement.
- Child segment: owns its metric identity, label/value semantics and metric-specific color assignment.

Do not introduce a second palette array, tier table, custom geometry ladder, or copied icon-rail implementation.

## Sizing contract

The composition reference tier is permanently Standard. Its children originate at Standard and opt into `preserve-ratio`. The global tier selector resolves children from their immutable origin through the canonical resolver; it must never scale from a previously resolved tier.

Labels adapt to the resolved child tier:
- Titanic, Macro, Supreme and Standard: full metric names.
- Medium and Compact: short labels.
- Mini and Micro: compact abbreviations.

Segment width is a composition-owned proportion of the active canonical height. It is not a custom tier or a child geometry override.

## Rail behavior and accessibility

- Rail viewport is always 100% of the parent width.
- Track is content-width and scrolls horizontally within the viewport.
- Native touch/trackpad scrolling and mouse drag are supported.
- Edge arrows appear only when overflow exists and move approximately one segment.
- Arrow disabled states reflect the current scroll boundary.
- The viewport is keyboard focusable; Left/Right move one segment and Home/End reach the boundaries.
- Each metric segment exposes its complete metric name and value as an accessible image/group label.
- Reduced-motion preferences disable smooth scrolling.

## Verification

Automated contract coverage: `tests/segmented-spectrum-stat-badges.test.mjs`.

The reference artifact is `reference-html/badges/segmented-spectrum-stat-badges.html`. Source assertions and automated tests do not certify visual parity. Inspect all eight global tiers at desktop and mobile widths, including first/last scroll boundaries, touch interaction, keyboard scrolling and reduced motion before claiming visual QA.
