# StudioSplitButton — Glass Face Variants

**Status:** Implemented on `feature/studio-split-glass-button-variants`; PR review pending.  
**Classification:** StudioSplitButton primitive family; ten visual variants of the existing button face.  
**Primary library placement:** Buttons → Split button.  
**Reference:** `reference-html/buttons/studio-split-glass-variants.html`, derived from the supplied ViewTube Editor Glass Component Library V3 Vol IV Base HTML, section 03 editor button designs and the Vol IV clip surface treatment.

## Purpose

Add ten named glossy face treatments to the existing StudioSplitButton without creating a second button primitive or changing the existing split-left, split-right, double-split or none geometry contract.

The family keeps one native button as the semantic and perimeter owner. The selected split arrangement continues to use the canonical rail factory and shared split-shell geometry. The ten variants change only the face's material/fill treatment.

## Shared glass-face contract

Every variant inherits the same material anatomy:

- A translucent white highlight covers the upper 40% of the button face.
- The lower edge of that highlight has one crisp, hard horizontal divide.
- The highlight and divide are clipped by the existing tier-owned rounded perimeter.
- The shell retains one canonical outer border; the highlight is not a second frame.
- No white gap is introduced between the button face and its split rail.
- The rail, divider, label, typography, focus, selected state and disabled semantics remain owned by the existing Studio Controls sources.
- The upper highlight is decorative and does not intercept pointer or keyboard input.

The highlight proportions and opacity are derived from the supplied Vol IV `.clip .h1` / `.glass-btn:before` treatment. The face treatment is an explicitly scoped StudioSplitButton variant family, not a global surface change.

## Variant inventory

| Variant | Reference treatment | Face treatment |
|---|---|---|
| 01 · Plain Gloss | Plain Gloss | Primary-to-secondary diagonal gradient |
| 02 · Left Dock | Left Dock | Dark left docking strip over the gradient |
| 03 · Right Dock | Right Dock | Reversed diagonal gradient |
| 04 · Split Action | Split Action | Dark left block and warm gradient action face |
| 05 · Spectrum Key | Spectrum Key | Twelve-color horizontal spectrum |
| 06 · Dark Glass | Dark Glass | Primary/secondary gradient with a translucent inset glass edge |
| 07 · Frost Key | Frost Key | Frosted white-to-primary gradient |
| 08 · Capsule | Capsule | Hard two-color horizontal face split; global tier radius is retained |
| 09 · Inset Action | Inset Action | Dark face with a restrained inset lower shade |
| 10 · Command Bar | Command Bar | Full-width horizontal spectrum gradient |

## Ownership and inheritance

- `app.js` owns the existing `StudioSplitButton` markup factory and the ten named specimen configurations.
- `studio-controls.css` owns the shared glass highlight, horizontal divide and variant fills.
- `tokens.css` remains the only authority for the eight global size tiers, border stroke, radius, typography and focus metrics.
- `StudioRailElements` remains the canonical owner for split icon rails.
- `library-groups.js` continues to place the single StudioSplitButton specimen in Buttons; no duplicate inventory entry or new subgroup is created.
- The selected state remains a native `aria-pressed` button state and keeps the existing event delegation.

The Capsule color treatment deliberately retains the canonical tier radius. It does not introduce a per-variant capsule-radius exception, because this request is for material/face variants rather than a new global geometry tier.

## Tier and responsive behavior

All eight canonical tiers remain inherited from the active global tier scope: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. The variants do not define private height, stroke, radius, font-size or rail dimensions. The ten-card specimen reflows from five columns to three and then two columns at narrower viewports. A separate four-item row retains the existing none, left, right and double split geometry demonstrations; the controls remain full-row within each specimen cell.

## Verification contract

Verify:
- Ten unique variant IDs and labels are present.
- All ten use the same 40% white translucent highlight and hard lower divide.
- Each uses the existing StudioSplitButton native button, split-right rail and selected-state contract.
- Global tier changes alter the button shell and rail through the canonical tokens.
- Selected, keyboard focus and disabled states remain visible and operable.
- The standalone HTML reference remains directly openable and is indexed.

Automated source-contract tests: `tests/studio-split-glass-buttons.test.mjs`.  
Visual browser inspection and CI status must be reported separately; a passing source test is not visual certification.
