# Vault Split Rail Grid (StudioVaultSplitGrid)

**Classification:** Composition  
**Primary inventory group:** Compositions  
**Status:** New additive composition; does not replace or modify `[data-primitive-family="vault-asset-grid"]`.  
**Reference:** `reference-html/vault/vault-asset-grid-split-rail-v4.html` (exploratory, 2026-12-30).  
**Foundation:** Split Rail Icon Grid anatomy in `module-controls.css`.

## Composition blueprint

- Immutable reference tier: Standard.
- Composition scope: `data-size-tier-scope="composition"`.
- Composition policy: `data-size-tier-policy="preserve-ratios"`.
- Composition base/reference: `standard`.
- Active composition tier: initialized from `#size-tier`; the root does not hard-code Standard as its active `data-size`.
- Child origins: Supreme for the asset X-checkbox; Standard for the square type badge.
- Child scaling: both children declare immutable `data-size-tier-origin` and `data-size-tier-scaling="preserve-ratio"`. The existing global `applyTier` / `StudioChecklistSizing` contract resolves canonical child tiers from the original origins and active composition tier. The composition does not implement a second resolver.
- Geometry handoff: after tier application, JS reads each tier-scoped child's computed `--sc-height` into `--vsg-face` and `--vsg-badge`. This is a layout measurement only; it does not calculate or mutate child tier assignments.

## Reused building blocks

- `StudioXCheckbox.create` from `binary-controls.js` (Supreme-origin asset checkboxes; Standard select-all control).
- Square icon badge source markup and shared classes `sc-control sc-button sc-square-icon-button sc-square-icon-badge` from `badges.js`; badge face is Standard-origin and uses `StudioIcon.markup`.
- Video Catalog metadata badge anatomy: `vt-studio-split-left-spectrum-tag`.
- `StudioSpectrumTag.createStudioSpectrumTag` at its 16px size; the composition removes the tag radius only within its tag slots.
- `StudioThumbnailContainer.create` for previews.
- `StudioIcon.rail("layout-grid", "start")` for the header rail.

## Column anatomy

1. Standard square type badge over a short, wide pin strip.
2. Supreme-origin X checkbox.
3. Thumbnail, 16:9 by default, with an index marker; 1:1 is selectable.
4. Two-line title and Video Catalog metadata badges; JS fits the title track to the longest title while preserving the two-line limit.
5. Three vertically stacked 16px spectrum tags.
6. Source label.

## Geometry ownership

- Header height is `--sc-rail-size + --sc-stroke`, matching the Split Rail Icon Grid header contract.
- Body row height is the resolved Supreme face plus one seam stroke. The last row omits the trailing seam.
- Column one is a Standard badge face followed by the remaining pin-strip track. The pin button's visible target is `face - badge - stroke` (13px at the Standard reference composition's Supreme/Standard child pairing).
- The composition owns grid tracks, subgrid placement, seams, pin strip, row arrangement, title-column sizing and thumbnail ratio.
- Child controls retain their own canonical face, glyph, typography and interaction sources. No per-tier CSS selectors or local tier values are introduced.
- CSS subgrid is required; unsupported browsers may not align header/body tracks correctly.

## Behaviour and accessibility

- Pin toggles use a black active cell and white filled pin glyph. Pinned rows move to the top in stable original order, with a 240ms FLIP transition and reduced-motion handling.
- X-checkbox selection supports shift-range selection in the current pinned order. Select-all exposes unchecked, mixed and checked states.
- The library composition has no toolbar, ratio toggle or selection-count strip; its 16:9 thumbnail ratio is fixed.
- Selection state is exposed through each checkbox's `aria-checked`; pin changes are announced through the visually hidden polite live region.
- Interactive controls retain native button semantics, accessible names, pressed/checked state and visible focus styling.

## Verification contract

Source tests cover registration, load order, reused source contracts, geometry tokens, title clamp, fixed 16:9 ratio, hidden-container refitting, toolbar removal, pin path and stable ordering. The full verification gate also requires runtime browser inspection and measurement at all eight global tiers: header height, Supreme row face plus seam, Standard badge face, pin target remainder and title line count. Source tests do not certify visual geometry or runtime interactions.
