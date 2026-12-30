# Open Label Element

**Status:** Implemented Elements specimen (`StudioOpenLabel`); source-verified 2026-12-30. Browser verification of the focus-ring join is outstanding.
**Canonical sources:** open-label.js, open-label.css, field-labels.js, field-labels.css, tokens.css.

## 1. Purpose and boundary

The Open Label is the open label design as a standalone label Element: a filled chip with black type that labels a text input, usable as a fixed label or as the floating label behaviour. It is a label design in its own right, not a view of the Field Labels settings composition.

Floating is a behaviour, not a design. The design is the open chip; floating is what that chip does when it rests inside the field and rises to the label position on focus or content. The same chip therefore serves both the fixed and the floating function, and both are rendered as siblings in the specimen rather than as separate designs.

The label is an Element. The Text Input remains the semantic control; the label never owns the input's value, editing, constraints or native focus behaviour.

## 2. Authority

- Global colors, typography, tier metrics, stroke, radius and focus defaults come from the Studio Controls Global Source of Truth and tokens.css.
- field-labels.css remains the single owner of label appearance, placement geometry and the floating transition. Open Label adds no second label stylesheet and no second tag element.
- field-labels.js owns the canonical label host. Open Label consumes it through `StudioFieldLabelHost.create` and does not build its own chip.
- This document owns the Open Label boundary, its wrap treatments and their geometry contract.
- open-label.js and open-label.css own only the specimen arrangement.

## 3. Wrap treatments

`data-label-wrap` records how the component's stroke relates to the label box. It is a treatment of the open appearance, not a second label design, and it never changes the chip's fill or type.

| Value | Treatment | Description |
|---|---|---|
| `none` | Open label | The canonical borderless, primary-filled chip. No component stroke touches the label box. |
| `border` | Open label · bordered | The black component stroke wraps the label box. The chip's bottom border coincides with the field's top border, so one stroke draws both edges. |
| `border-focus` | Open label · bordered + focus ring | As `border`, and the focus ring also wraps the label box while the field is focused. |

`data-label-wrap` is emitted only when the value is not `none`, so existing Field Labels output is unchanged.

## 4. Geometry contract

- The chip keeps its primary fill, black type, uppercase case and global font settings. The wrap treatment never restyles type.
- The wrap border is `var(--sc-stroke) solid var(--sc-border)`, and the wrap corner is `var(--sc-radius)` so the label box matches the component's corner language. The borderless chip keeps its own 3px radius as a named exception of the open design.
- A wrapped chip is seated one stroke higher than a borderless chip. The borderless chip overlaps the field edge by two strokes; the wrapped chip gives one back so its bottom border lands exactly on the field's top border. Sharing the stroke is mandatory; a doubled seam is not permitted.
- The wrap applies to the fixed kind and to the raised floating state only. The resting floating label stays plain text inside the field.
- The focus ring is a separate layer inset by the focus width plus the stroke, so its outer edge sits outside the chip's border. Its seam is clipped by `--sc-focus` plus two strokes, which ends the ring's side segments at the field's top edge where the field's own ring begins. The ring is never drawn across the join.
- Every dimension is derived from the tier tokens. No tier-specific value is declared for the wrap treatments.
- Bottom placements mirror the top geometry exactly.

## 5. States and interaction

- The wrap stroke is static: it is part of the design and does not appear on hover.
- The focus ring appears on focus only, through `:focus-within` on the host. It is not tied to the filled state, so a populated but unfocused field shows the wrap stroke without the ring.
- The floating transition, its timing and its reduced-motion fallback are the Field Labels behaviour; this Element adds nothing to the transition.
- The ring's own fade is disabled under `prefers-reduced-motion`.

## 6. Accessibility and semantics

- A text input label is a real `label` element associated with the input through `for` / `id`. This applies to both the fixed and the floating specimen.
- The specimen keeps the moving label out of the accessibility tree duplication problem by relying on the canonical host: one tag serves the resting and raised state, and the input carries its own association.
- The chip does not intercept pointer or keyboard interaction.

## 7. Source and dependency map

| File | Responsibility |
|---|---|
| open-label.js | Specimen arrangement, variant registry, mounting |
| open-label.css | Specimen layout only |
| field-labels.js | Canonical label host, tag, placement, floating transition, `StudioFieldLabelHost` export |
| field-labels.css | Label appearance, wrap treatments, focus ring layer, placement geometry |
| tokens.css | Tier sizes, stroke, radius, focus width and color |
| inputField (app.js) | Canonical text input factory |
| StudioFieldLabelHost.create | Shared label host used by this Element |

Load order: open-label.js loads after field-labels.js and before library-groups.js. open-label.css loads after field-labels.css.

## 8. Exceptions and compatibility

- This Element is an explicit, narrow exception to the rule that label designs are not rebuilt as separate specimens. The reason is that the open label is a complete label design with its own border and focus-ring relationship to the component, not a configuration of the Field Labels composition. The Field Labels composition is unchanged and remains the owner of label configuration.
- `data-label-wrap` is a treatment name, not a label design name. Do not introduce a fourth value; a new relationship between the stroke and the label box is a design change that belongs in this document first.
- Do not add a second `sc-fl-tag` element or a parallel label stylesheet to obtain these treatments.
- Preview copy `LABEL` is specimen content, not an element or variant name.

## 9. Verification

Run `node --test tests/open-label.test.mjs`, which covers registration, the three wrap treatments, fixed and floating coverage, reuse of the canonical host factory, the shared single stroke, the focus-only ring, token usage and load order.

Browser verification is still required for the ring-to-field join at Standard and Titanic, at the wide and narrow specimen layouts, and in both the stroke and glow focus modes. Do not record that check as complete until it has been performed.
