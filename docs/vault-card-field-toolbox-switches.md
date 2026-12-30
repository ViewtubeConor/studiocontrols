# Vault Card Fields & Toolbox Switches

**Status:** Source-backed Studio Controls composition.  
**Primary inventory:** Compositions.  
**Source donor:** `viewtube_vault_libraryx 3.html` — the `Sw()` switch-box helper, `MODS.settings` settings markup, and `TB` toolbox registry.  
**Global authority:** [Studio Controls Global Source of Truth](./STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md).

## Purpose

Reconstruct the two settings groups from the Vault source as a reusable Studio Controls library composition:

- **Card Fields:** TAGS, NOTES, SIZE, STAGE.
- **Toolboxes:** COMMAND, UPLOAD, TAGS, FOLDERS, LIBRARY, BULK, AUTO, HEALTH, ASK, BRIDGE, EXPORT, SETTINGS.

Each setting is an outlined box containing its own rounded Studio switch and text label. The switch sits inside the box on the left; the label sits beside it on the right, preserving the source `.vx-sw` anatomy and `Sw()` ordering.

This is a component-library specimen. It demonstrates the settings controls and their independent on/off state; it does not connect to, persist, or change a live Vault application.

## Classification and ownership

- **Primary classification:** Composition.
- **Reuse role:** Reusable library specimen.
- **Canonical composition source:** `vault-card-field-toolbox-switches.js`.
- **Composition stylesheet:** `vault-card-field-toolbox-switches.css`.
- **Canonical child switch:** `StudioBinaryControls.createSwitch()` from `binary-controls.js`.
- **Primary inventory subgroup:** Compositions → Vault Card Fields & Toolboxes.
- **Reference specimen:** `reference-html/vault/vault-card-field-toolbox-switches.html`.

The composition does not introduce a new switch primitive or copy the Binary Controls switch CSS. It consumes the existing round, solid Studio switch. The composition owns the setting-box perimeter, padding, spacing, label placement, and responsive wrapping. The switch owns its own dimensions, shape, selected state, focus behavior, disabled behavior, keyboard interaction, and Pair A / Pair B treatment.

## Source mapping

| Source design | Library reconstruction |
|---|---|
| `Sw(label, on, fn)` | One boxed setting with a canonical round Studio switch and visible label |
| `MODS.settings` → Card fields | Four Card Fields settings |
| `TB` registry | Twelve Toolbox settings |
| `.vx-sw` | Composition-owned box geometry and label/switch arrangement |
| `.vt-studio-44-switch.is-round.is-solid` | Existing `StudioBinaryControls.createSwitch()` round/solid variant |

The original source uses a wrapping row of compact switch boxes. The reconstruction retains the inline, intrinsic-width wrapping arrangement and scales its box padding, gap, label and switch through the canonical Studio tier tokens. The setting switches use Medium, the next smaller canonical tier below the composition's Standard reference tier. Labels inherit the global `--sc-weight` default and use the proportional font-size ratio that maps the Standard composition font to the Medium font size (30px at the Standard reference), keeping label height visually closest to the 36px switch height while scaling with the active composition tier.

## Sizing and global inheritance

- Immutable composition reference tier: **Standard**.
- Supported global tiers: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic.
- Composition scope: `data-size-tier-scope="composition"`.
- Composition policy: `dominant`, with Standard as the declared reference tier.
- Child switch origin: Medium (one canonical tier below the Standard composition reference); switches inherit global composition scaling through the existing tier application.
- No custom size tier, switch-specific dimension, duplicated pair token, or local switch geometry is introduced.

The box uses canonical `--sc-height`, `--sc-stroke`, `--sc-radius`, `--sc-font`, and `--sc-body` values. Its relative padding, gap and label scale are composition-owned proportions; the switch remains controlled by the Binary Controls family. The global source of truth and `tokens.css` remain the only authorities for tier metrics and shared color roles.

## Interaction and accessibility

- Every switch is an independent native button with `role="switch"`.
- Each control exposes `aria-checked`, `aria-label` / `aria-labelledby`, and a native keyboard activation path.
- Each setting begins enabled, matching the donor's initial state.
- The canonical factory emits a bubbling `switchchange` event with `detail.checked` and the optional control ID.
- `setChecked()` and `getChecked()` are available for programmatic consumers; a changed programmatic value emits the same bubbling `switchchange` event as user activation.
- Disabled and focus-visible states remain owned by Binary Controls.
- Switch movement respects the existing reduced-motion treatment.

## Responsive behavior

The boxes retain their intrinsic switch-and-label width and wrap naturally. At narrow widths, the composition allows two flexible columns; very narrow layouts use one full-width setting per row. Labels remain on one line and are not allowed to push the switch outside its box.

## Verification contract

- Confirm all 16 settings are present and independently interactive.
- Confirm the composition is registered under Compositions.
- Verify the actual switch remains the round/solid Binary Controls variant.
- Verify all eight global tiers change the switch dimensions and the box geometry.
- Verify Pair A / Pair B, focus, disabled and reduced-motion behavior through the canonical switch source.
- Run the focused `tests/vault-card-field-toolbox-switches.test.mjs` test and the full `npm test` suite.
- Inspect all eight tiers at desktop and narrow mobile widths before declaring visual parity.

## Scope boundaries

This work does not modify Vault card data, toolbox behavior, local storage, asset filtering, upload, bulk actions, or the Vault runtime. The source HTML remains preserved as the original donor; this composition is an additive Studio Controls library implementation.
