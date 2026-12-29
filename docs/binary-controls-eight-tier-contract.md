# Binary Controls — Eight-Tier Family Contract

**Status:** Integrated by PR #402; live family-scope correction and runtime verification are tracked in the follow-up PR.  
**Global authority:** [Studio Controls Global Source of Truth](./STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md) and `tokens.css`.  
**Production specimen:** `binary-controls.js` + the Binary Controls section of `studio-controls.css`.

## 1. Ownership and inheritance

Binary Controls does not own a size selector, tier registry, or duplicate tier metrics. The family section is a `.sc-tier-scope` with `data-size-tier-scope="specimen"` and is updated by the existing global `applyTier()` routine. This local scope is required because the parent `#direct-primitives` section carries a fixed Standard size scope; relying on root inheritance would leave the primitives frozen at Standard. The family consumes canonical `--sc-height`, `--sc-radius`, `--sc-focus`, and other global tokens.

The family consists of five designs and four skins:

- Round switch
- Rectangular switch
- Radio
- Checkbox
- X checkbox
- Skins: SOLID, COLOR SWAP, BLACK, WHITE

The comparison matrix contains all 20 specimens at every tier. Tier changes alter geometry and matrix density only; they do not remove a specimen or change its interaction state.

## 2. Canonical tier and matrix density

The tier values below are a readable summary only. The executable values remain in `tokens.css`.

| Global tier | Height | Skin variants per row |
|---|---:|---:|
| Micro | 12px | 4 |
| Mini | 20px | 4 |
| Compact | 28px | 4 |
| Medium | 36px | 4 |
| Standard | 44px | 4 |
| Supreme | 60px | 2 |
| Macro | 76px | 1 |
| Titanic | 92px | 1 |

The component heading row remains five columns because it identifies the five control families. The skin heading row and each specimen row share the same 4 / 2 / 1 column definition so their labels stay aligned. Supreme, Macro, Titanic, and the narrow Standard exception are scoped to `.sc-binary-family[data-size]` so layout density follows the same live family tier as primitive geometry.

At very narrow viewport widths (360px and below), Standard may use two columns to prevent the 1.72× switch footprint from overflowing. This responsive exception changes only presentation density, not the global tier or specimen count.

## 3. Family geometry

- Control choice footprint: `--sc-height` square.
- Switch footprint: `calc(var(--sc-height) * 1.72)` wide by `--sc-height` high.
- Switch handle: `calc(var(--sc-height) * .833333)` square.
- Switch inset: `calc(var(--sc-height) * .083333)`.
- Switch travel: `calc(var(--sc-height) * .72)`.
- Check/X mark stroke: `calc(var(--sc-height) * .181818)` (8px at Standard).
- Radio base stroke: `calc(var(--sc-height) * .068182)` (3px at Standard); build/orbit/spiral variants retain their relative 2.5px / 3.5px Standard proportions.
- Focus outline: canonical `--sc-focus`.

The check and X path geometry, skin pairing, state animation, accessible labels, and reduced-motion behavior remain family-owned and are not redefined by the global tier system.

## 4. Runtime behavior

- The family section owns a live tier scope and receives the selected tier from `applyTier()`.
- The global `MutationObserver` in `app.js` detects the newly mounted section and reapplies the current selection.
- Primitive geometry and family density both derive from the same local `data-size` value; no duplicate tier registry or per-control adapter is needed.
- `StudioXCheckbox.create()` may accept a caller-provided size attribute; when mounted in the document, the global size application continues to own the active tier unless the caller explicitly marks a fixed-size exception.
- Checked state, `aria-checked`, `aria-pressed`, radio animation state, and all 20 comparison specimens are independent of matrix density.

## 5. Verification contract

Tests must cover:

1. All eight canonical tiers and shared geometry tokens.
2. 4 columns for Micro through Standard, 2 for Supreme, and 1 for Macro/Titanic.
3. The narrow Standard exception at 360px.
4. Five designs × four skins = 20 specimens.
5. Switch, choice, mark, radio, and focus geometry derived from global tier variables.
6. Existing accessibility, checked state, radio motion, X draw animation, and reduced-motion rules.

Do not add tier-specific pixel overrides, a second selector, hidden specimens, arbitrary transforms, or broad `!important` patches.
