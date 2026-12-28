# Studio Controls Design System Foundation — Consolidated

**Status:** Superseded as a standalone normative document.  
**Canonical authority:** [Studio Controls Global Source of Truth](./STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md)

The global design-system contract has been consolidated into one authoritative document. This file is retained as a compatibility pointer for existing links.

Use the Global Source of Truth for:
- The source-of-truth hierarchy and inheritance rules.
- All eight global size tiers and tier-owned metrics.
- Global geometry, split rails, borders, widths and spacing.
- Global color, typography, surfaces, icons and alignment.
- Interaction states, focus, disabled behavior and overlay rules.
- Component-family defaults and family-level exceptions.
- Composition ownership, scaling boundaries and individual exceptions.

Use specialist documents for implementation details that are narrower than the global contract. They must inherit from and link back to the Global Source of Truth rather than redefine global defaults.

Executable token values remain owned by `tokens.css`; shared base geometry remains owned by `studio-controls.css`. If either source conflicts with the normative contract, record and reconcile the discrepancy rather than creating a competing source.

The standalone repository boundary, taxonomy, source ownership and verification principles are now covered by the Global Source of Truth and the Studio Controls Intelligence System.
