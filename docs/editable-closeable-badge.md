# Video Badge Variants

## Purpose

The Tags → subgroup 02 specimen demonstrates the base, editable and ranked-editable forms of the same closeable badge. Every displayed badge label reads **VIDEO**; “closeable” and “editable” remain implementation names, not specimen copy.

## Source of truth

The canonical source is:

- `closeable-badges.js` — creates the existing closeable tag specimen.
- `closeable-badges.css` — owns the pill, label, circular X button, circle diameter, spacing, palette, focus treatment and global tier behavior.
- `library-groups.js` — places `StudioCloseableBadge` second in the Tags group, making it subgroup 02.

The editable factory clones the actual `.sc-closeable-badge-slot` from that specimen. It does not reconstruct the pill or X circle from copied CSS.

## Visual contract

- Preserve the original badge pill, label typography, size-tier response, palette and spacing.
- Match ViewTube's close-action proportions: the action circle is 80% of the borderless badge height; the X glyph is 75% of the circle (60% of badge height), with a 2.34 SVG-unit stroke.
- Insert the pencil action immediately to the left of the existing X action. Both actions retain the same canonical circle class and geometry.
- The pencil glyph is 65% of its circle and uses a subtly lighter 1.8 SVG-unit stroke; this is a glyph-only exception and does not change the circle.
- Ranked editable variants reuse the same badge and actions, adding the canonical rank circle after the X. The five displayed samples use ranks 8, 15, 25, 35 and 45 to represent all five official ranking color bands.
- Rank colors come from `tag-rank-colors.js`, which mirrors ViewTube's `getTagRankColor()` bands; do not hardcode per-sample colors.
- Do not add a second circle geometry rule, separate edit/remove button token or independent badge composition.

## Interaction

- Pencil transitions the badge into the Tag Editor split-right text-input design in the same position.
- The text field expands to fit the label and uses the shared Studio tier, typography, field and focus tokens.
- The split-right checkmark button applies the edited text; Enter also applies.
- Escape cancels and restores the prior label.
- Empty or whitespace-only values are rejected.
- X continues to use the original closeable badge's delegated removal behavior.
- Successful changes emit `sc-badge-edit` and call `onLabelChange(nextLabel, previousLabel)`.

## API

```js
const editable = StudioCloseableBadges.createEditableBadge({
  label: "Napoleonic History",
  onLabelChange: (nextLabel, previousLabel) => {},
  onRemove: (label) => {}
});

container.append(editable.element);
editable.setLabel("Military History");
editable.edit(); // opens the split-right Tag Editor field
```

The base, editable and ranked samples are mounted directly into the existing badge row in Tags subgroup 02. The additional ranked samples are variants of the same ranked design, not separate top-level specimens or new subgroups.

## Verification

Run `npm test`. Run `npm test`. Visually inspect the VIDEO specimens at all eight global size tiers. Confirm the X circle/glyph ratios and 2.34 stroke match ViewTube, the pencil is slightly larger with a 1.8 stroke, all five rank color bands resolve from the ranking source, and the existing editor, Apply, Enter, Escape, blank-value rejection and X removal behavior remains intact.
