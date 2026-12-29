# Reusable Elements — Canonical Standalone Audit

Status: implementation in progress  
Working branch: `rebuild/reusable-elements-canonical-standalone`  
Baseline inspected: `main`, 2026-12-28

## Purpose

Reusable Elements is an individual-element catalog. It must not display complete controls, paired rails, tracks, or any other multi-element composition as if it were one reusable element.

Each gallery entry has exactly one preview node. The preview node must originate from the canonical production factory or canonical source markup. Gallery-only CSS may establish the isolated element's footprint when the source's normal dimensions are supplied by a parent composition, but must not recreate its visual identity.

## Audit findings

The original `studio-reusable-elements.js` contained two clear taxonomy violations:

- `Double Split Icon Rail` mounted two icon rails as a paired composition.
- `Complete Slider Track Section` mounted the entire slider track, range fill, and handle as one entry.

It also mounted complete parent controls and hid sibling nodes to make an extracted child appear standalone. That pattern obscured source ownership and left the gallery preview dependent on parent-composition layout.

## Existing-entry disposition

| Original entry | Source | Disposition |
|---|---|---|
| Split Icon Rail Cell | `StudioIcon.rail` | Retain as one individual rail face. |
| Double Split Icon Rail | Two `StudioIcon.rail` outputs | Remove from Elements; paired rails are a composition. |
| Slider Value Readout | `StudioSlider.create` → `.sc-slider-readout` | Retain only the output node; apply the documented 7:4 standalone footprint and its own perimeter. |
| Complete Slider Track Section | `StudioSlider.create` → track/range | Remove from Elements; this is a complete slider-track composition. |
| Slider Value Input | `StudioSliderInput.create` → `StudioInputPrimitive.create` → `.sc-input-shell` + `.sc-input` | Retain the complete standalone input primitive shell and field; preserve numeric behavior and the 7:4 footprint without the slider track or adjustment rails. |
| Bar Toggle Cell | `StudioWordToggles.barToggle` → one `.sc-bar-cell` | Retain one cell only; copy the canonical measured cell dimensions before detaching it from its track. |
| Word Toggle Label Cell | `StudioWordToggles.labeledDoubleSideToggle` → center label | Retain only the center label node; remove both side controls and give the standalone label its own perimeter. |
| Counter Value Cell | `StudioNumberControls.createNumberControl` → `.sc-number-face` | Retain the numeric face only, with its standalone cell boundary and tier typography. |
| Button Text Body | `StudioButton.create` → `.sc-face` | Retain the face only, without the button shell or any rail. |
| Icon Title Module Body | Manually assembled markup in the old gallery | Removed from the canonical catalog pending a real source-owned module-body element factory. Do not replace this with another hand-built approximation. |
| Badge Element | `StudioBadges.splitBadgeMarkup` | Retain the canonical badge specimen as one badge element. |
| Overlay Surface Element | `StudioOverlays.createPopover` → panel | Remove pending a source-owned standalone panel factory; the existing panel depends on its parent popover/trigger state. |

## Slider value input — primitive composition

The editable slider value is not a separate, slider-styled input primitive. It is a composition of the canonical single-line text-input primitive with slider numeric behavior.

- `app.js` owns `createStudioInputPrimitive`, exposed as `window.StudioInputPrimitive.create`.
- The factory derives its shell and inner `.sc-input` from the same `inputField(id, "simple", "none")` source used by the Text Input family.
- The slider input wraps that source-owned shell with its 7:4 slider readout footprint and attaches numeric behavior to the inner input.
- The standard input primitive owns border, fill, typography, focus, caret and field geometry.
- Slider-specific behavior owns decimal entry, min/max bounds, min-anchored step snapping, Enter/Escape/blur handling, arrow-key stepping, disabled state and synchronization with the slider.
- The standalone Elements preview mounts the complete input shell and field, without the slider track or adjustment rails.
- The primitive factory removes hard-coded `data-size="standard"` attributes so the field inherits the active global size tier.

This boundary prevents a second visual implementation of text inputs while allowing the slider to retain its own numeric interaction contract.

## Architecture contract

1. One element entry has one preview node.
2. A preview is created by the canonical production source, not by a gallery-only recreation.
3. Never use `hideSiblings` or hide parts of a complete control to simulate standalone rendering.
4. Never place paired rails, complete tracks, or parent controls in this subgroup.
5. Keep element-owned appearance and typography in the canonical source styles.
6. Gallery CSS may restore only parent-supplied geometry needed to display the isolated node.
7. Preserve documented exceptions, including the slider readout's 7:4 footprint.
8. Missing source factories are recorded as gaps; do not fabricate elements to fill them.
9. Production controls and the gallery must continue to consume the same source factories.
10. The Elements subgroup must not become a second source of truth.

## Verification gates

- [ ] Every original entry has a documented disposition.
- [ ] Every retained preview has exactly one child node.
- [ ] No paired or complete control compositions remain.
- [ ] No parent-control sibling hiding remains.
- [ ] Read-only and editable slider readouts remain distinct.
- [ ] The 7:4 readout exception works at all eight global tiers.
- [ ] Bar cells retain source-derived dimensions and state appearance.
- [ ] Label and numeric face previews retain canonical tier typography.
- [ ] Badge preview uses its canonical factory.
- [ ] Overlay panel element is restored only after a standalone source-owned panel renderer exists.
- [ ] Module-body element source factory is established before the entry is restored.
- [ ] All other Elements families referenced by the global inventory are cross-checked against their canonical references.
- [ ] `npm test` passes.
- [ ] Browser visual inspection confirms mobile and desktop standalone rendering, no clipping, and no composition fragments.

## Known limitations in this implementation slice

The repository's GitHub code-search index is not enabled for this repository, and the current environment cannot clone the repository to run its test suite or browser. This branch therefore records the source changes and regression test, but a local/CI test run and browser visual inspection remain mandatory before this work is considered complete or merged.

The global inventory also references additional element families (for example, field labels, tooltips, status indicators and directional rail elements). Their canonical references must be checked and cross-linked before declaring the entire Elements system complete. This audit does not invent source implementations for those families.
