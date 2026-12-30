# Vault Card Field & Toolbox Setting Cards

**Status:** Implemented on `feat/vault-card-field-toolbox-switches-2026-12-30`; PR verification pending.  
**Source donor:** `viewtube_vault_libraryx 3.html`, Vault settings renderer (`Sw`, `MODS.settings`, `TB`).  
**Global authority:** [Studio Controls Global Source of Truth](./STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md).

## Scope

Extract the Vault settings controls into one reusable Studio Controls composition with two labeled sections:

- **CARD FIELDS:** TAGS, NOTES, SIZE, STAGE.
- **TOOLBOXES:** COMMAND, UPLOAD, TAGS, FOLDERS, LIBRARY, BULK, AUTO, HEALTH, ASK, BRIDGE, EXPORT, SETTINGS.

TAGS intentionally appears in both groups because it is independently configurable in the source.

## Source anatomy

The source's `Sw(label, on, fn)` renderer creates a compact outlined box containing a rounded, solid Studio switch followed by its text label. The switch is inside the box, not a separate adjacent control. The settings renderer uses the same boxed switch anatomy for both Card Fields and Toolbox visibility.

This extraction preserves that switch-first order and the contained label/switch relationship. It does not reproduce the old hard-coded 44px dimensions, fixed 3px border, or fixed typography. Those are replaced by the current canonical Studio tokens.

## Ownership and reuse

- Composition owner: `vault-card-field-toolboxes.js`.
- Composition layout: `vault-card-field-toolboxes.css`.
- Switch primitive: existing `.sc-binary-control.sc-binary-switch.is-round.is-solid` from Binary Controls.
- Tier tokens, stroke, radius, typography, pair colors and focus behavior remain owned by `tokens.css` and `studio-controls.css`.
- Inventory registration: Compositions → Vault Card Fields & Toolboxes.
- No parallel switch implementation or new palette/tier values are introduced.

## Interaction contract

Each card contains one native button with `role="switch"`, an accessible label and `aria-checked`. Click toggles that card independently, synchronizes `aria-checked`, the canonical `is-on` switch state and the card's `data-state`. The specimen is a behavior demonstration only; it does not persist or modify Vault data.

## Size and responsive behavior

The composition declares a live specimen tier scope and the existing largest-child tier policy. Each boxed setting and its switch inherit the active global tier; no per-card tier, fixed pixel size, transform scaling or local typography scale is introduced. The grid adapts to available width and retains two columns on narrow screens where possible.

## Verification

Run:

```sh
npm test
```

The dedicated contract suite checks registration, all labels, switch-first anatomy, independent accessible states, global tier coverage, and reuse of canonical color/focus tokens.
