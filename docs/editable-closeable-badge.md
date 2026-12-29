# Editable Closeable Tag

## Purpose

Add one editable version of the existing closeable tag in **Tags → subgroup 02 (Closeable badges)**. This is an extension of the existing specimen, not a parallel badge design or a new subgroup.

## Source of truth

The canonical source is:

- `closeable-badges.js` — creates the existing closeable tag specimen.
- `closeable-badges.css` — owns the pill, label, circular X button, circle diameter, spacing, palette, focus treatment and global tier behavior.
- `library-groups.js` — places `StudioCloseableBadge` second in the Tags group, making it subgroup 02.

The editable factory clones the actual `.sc-closeable-badge-slot` from that specimen. It does not reconstruct the pill or X circle from copied CSS.

## Visual contract

- Preserve the original closeable tag's pill, label, typography, size-tier response, palette and spacing.
- Insert a pencil action immediately to the left of the existing X action.
- Both actions use the exact same `.sc-closeable-badge__close` class and therefore the same width, height, diameter, fill, foreground, border, icon box, focus treatment and hover/transition behavior.
- Do not add a second circle geometry rule, separate edit/remove button token, rank indicator or independent badge composition.
- The only new visual rules are the pencil glyph's stroke and the inline text input.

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

The library's specimen is mounted directly into the existing closeable badge row in Tags subgroup 02. It does not create another top-level specimen or alter the subgroup order.

## Verification

Run `npm test`. Visually inspect the original and editable tags side by side at all eight global size tiers. Confirm the two circles are indistinguishable in diameter, fill, color, border and icon scale; verify the reduced inter-circle gap, in-place split-right editor transition, Apply, Enter, Escape, blank-value rejection and X removal.
