# Vault Asset Grid — composition contract

**Status:** canonical replacement implementation  
**Reference tier:** Standard  
**Child face origin:** Supreme  
**Primary library placement:** Compositions

## Intent
Vault Asset Grid is the sole active Vault asset-grid composition. It replaces the former List + Filmstrip runtime rather than appearing beside it. The layout is a dense, horizontally scrollable seven-column asset table: selection, preview, name and metadata, type, pin, tags, and source.

## Ownership
The composition owns column allocation, header and row arrangement, internal dividers, preview ratio allocation, name/metadata layout, horizontal overflow, row selection orchestration, pin orchestration, and state synchronization. It does not redefine child control geometry. X checkboxes, thumbnail containers, icon rails, square star pin buttons, and spectrum tags are created through canonical factories. Keyboard focus remains visible.

## Sizing blueprint
- Composition reference tier: Standard.
- Row-face and square icon/selection origins: Supreme.
- Header and ratio-selector origins: Standard.
- The global selector resolves the composition through the existing preserve-ratios path.
- Each scalable child records immutable data-size-tier-origin and data-size-tier-scaling=preserve-ratio metadata.
- Preview dimensions preserve 1:1 or 16:9.
- Spectrum tags retain the canonical 20px StudioSpectrumTag source variant as a source-family exception; their slots stack within the row.
- Never write resolved tiers back as new origins.

## Behavior
- Individual selection, select-all and indeterminate select-all state.
- Shift-click range selection anchored to the most recently selected asset.
- Independent pin toggles; pinning never reorders rows.
- Inline rename: Enter commits, Escape cancels.
- 1:1 / 16:9 ratio switching preserves selection and pin state.
- VaultAssetGrid.mount(target, assets) accepts external asset data; getState() returns ratio, selected IDs, pinned IDs and normalized assets.

## Replacement and cleanup
The old vault-asset-composition.js, .css, and List + Filmstrip test are retired. Their active stylesheet/script imports and library selector are removed. Historical HTML donors remain preserved byte-for-byte and indexed; they are not runtime implementations. Shared primitives and their tests remain active.

## Verification
Run npm test. Inspect all eight tiers, including Standard → Titanic → Micro → Standard reversibility, desktop/mobile overflow, focus visibility, square face geometry, preview ratios, selection and pin state. Automated source contracts do not replace rendered browser QA.