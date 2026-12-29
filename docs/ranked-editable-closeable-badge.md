# Ranked Editable Closeable Badge

## Purpose

Adds the ranked counterpart to the canonical editable closeable tag in **Tags → subgroup 02 → Closeable badges**. It is an additive variant; the existing canonical specimen and editable two-action specimen remain unchanged.

## Anatomy

The ranked editable badge uses the exact canonical badge clone and adds one informational rank circle after the two existing action circles:

1. Label
2. Pencil action — opens the existing Tag Editor split-right input in place.
3. X action — preserves the canonical close/removal behavior.
4. Rank circle — displays the tag's actual rank as a number from 1–100.

The pencil and X retain the exact same canonical '.sc-closeable-badge__close' class and geometry. The rank circle is not a button, has no tab stop, and cannot trigger edit or removal.

## Rank meaning and color ownership

The displayed number is the actual tag rank supplied by the caller. It is not the badge's position in a rendered list, a local array index, or a rank recomputed by Studio Controls.

The color adapter mirrors the current ViewTube 'getTagRankColor()' implementation in 'src/components/metadata/TagRankTag.tsx':

| Rank | Color |
|---|---|
| 1–10 | Cyan '#36E0F6' |
| 11–20 | Green '#3FEE56' |
| 21–30 | Yellow '#FFDA47' |
| 31–40 | Orange '#FFA85C' |
| 41–100 | Pink '#FA618A' |

ViewTube owns tag analysis, rank assignment, and the authoritative resolved color. When integrated into ViewTube, pass both 'rank' and 'rankColor'. The local 'tag-rank-colors.js' adapter exists for the standalone Studio Controls library and parity tests; it is not a runtime dependency that ViewTube must import.

Only integer ranks 1–100 are accepted. Invalid ranks are rejected with a 'RangeError' at creation and return 'false' from 'setRank'.

## Editing behavior

Ranked and unranked editable badges share one editing implementation:

- Pencil replaces the badge visually with the Tag Editor split-right input in the same position.
- The input grows to fit the text and uses global Studio tokens.
- The split-right checkmark applies changes.
- Enter applies; Escape cancels.
- Blank values are rejected.
- A successful label edit emits 'sc-badge-edit' and calls 'onLabelChange(nextLabel, previousLabel)'.
- The rank indicator remains presentation-only and is not modified by label editing.

The returned ranked instance exposes 'element', 'setLabel', 'setRank', 'edit', and read-only 'label' and 'rank' properties.

## Public API

```js
const ranked = StudioCloseableBadges.createRankedEditableBadge({
  label: "MILITARY STRATEGY",
  rank: 8,
  rankColor: "#36E0F6", // pass ViewTube's resolved color in the app
  onLabelChange: (nextLabel, previousLabel) => {},
  onRemove: (label) => {},
  onRankChange: (nextRank, nextColor) => {}
});

container.append(ranked.element);
ranked.setRank(12, "#3FEE56");
```

The library also mounts a ranked editable specimen in the existing subgroup-02 row so it can be reviewed beside the canonical and unranked editable versions. It does not create a separate showcase section.

## Geometry and styling

- The badge is cloned from the existing subgroup-02 StudioCloseableBadge specimen.
- Pencil and X use the canonical close-circle class, size, fill, focus treatment, icon box, and global icon stroke.
- The existing reduced pencil-to-X gap is preserved.
- The rank circle uses the same '--cb-close' diameter as the action circles and the rank color as its face.
- Rank text uses the Studio font family, heavy weight, and tabular numerals.
- Rank circle is non-interactive and uses 'pointer-events:none'.
- All badge dimensions and typography continue to inherit the selected global size tier.

## Verification

Tests cover all five rank-color boundaries, invalid ranks, adapter load order, canonical badge cloning, rank-circle anatomy and semantics, shared pencil/X/editor behavior, rank updates, and the eight-tier token-based geometry contract. Browser visual QA should inspect all eight size tiers and ranks 1, 10, 11, 20, 21, 30, 31, 40, 41, and 100.
