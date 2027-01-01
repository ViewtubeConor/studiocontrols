# PROJECT BUILDER DESIGN SYSTEM COMPLIANCE

**Date:** 2027-01-01  
**Scope:** Design exploration only. No production component implementation.

## Mandatory global rules respected by all three directions

| Rule | Status |
|------|--------|
| Light mode, white surfaces, black outlines | Enforced |
| Neo-brutalist language, Inter, weight 1000, uppercase labels | Enforced |
| Exact 8 tiers (Micro→Titanic) with canonical metrics from tokens.css | Demonstrated in HTML controls |
| Pair A / Pair B inheritance (no hardcoded role colors) | Demonstrated; live controls |
| Shared split / rail geometry (face = height − 2×stroke) | Used where rails appear |
| Focus and interaction states only where functional | Specified per component |
| No new palette, no 9th tier, no competing typography | Observed |
| No !important overrides of the system | Observed |
| Existing primitives reused (image-display, rails, badges, FillBar, checklist, Publisher Bar, modules, etc.) | Explicit in audit and dependency map |
| Composition scaling policy (immutable reference tier, children keep own tiers) | Required in specifications |

## What this exploration deliberately does *not* do

- Does not implement final production components.
- Does not modify `tokens.css`, `studio-controls.css`, or any canonical factory.
- Does not replace or duplicate Vault grids, Publisher Bar, closeable badges, or image-display.
- Does not introduce decorative emoji, arbitrary title dots, or non-system visual languages.
- Does not treat the HTML exploration as a pixel-perfect production specimen; it is a design-review vehicle that speaks the same visual language.

## Implementation boundary

Production work begins only after design-review selection of preferred directions for each gap. Preferred directions will be translated into canonical factories, specimens, tests, and documentation under the normal Studio Controls authoring workflow.
