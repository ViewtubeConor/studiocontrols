# Studio Location Input

**Classification:** Primitive composition / searchable single-select location control.  
**Status:** Library implementation and reference specimen; not integrated into ViewTube production.  
**Scope:** Local mock provider only. Provider seam is injectable; this library ships no network code.

## Ownership and reuse

The field reuses the canonical `StudioTextInput` input shell and its fixed/floating Field Label treatments. Its menu reuses the shared `StudioDropdownLayer` for top-layer positioning and outside-pointer dismissal, and the existing `.sc-menu` / `.sc-option` dropdown family. It does not create a second overlay manager.

## Tier and state contract

Supports Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic through the global tier scope and `tokens.css`. Menu rows inherit the active tier. Rest fill uses `--sc-field-rest`; focus fill uses the location-scoped `--sc-location-field-focus` token (15% primary) as explicitly authorized for this component, without changing other text inputs. Focus transition uses the global 500ms token.

## Behavior

- Searches after one typed character with a 150ms debounce.
- Results sort prefix, word-start, then substring; matching is case-insensitive and limited to eight.
- Displays a short loading state and a disabled no-results state.
- Arrow keys move active option; Home/End jump; Enter selects; Escape closes and preserves text; Tab closes without selecting.
- Selection stores the complete record and emits bubbling `locationchange` with `{id,name,secondary,type}`. Clearing emits `null`.
- Provider replacement: `setProvider(root, async query => records)`. The default provider filters the local mock dataset.

## Dataset

New York, New York City, New Jersey, New Hampshire, New Mexico, New Orleans, New Haven, Newark, Newport Beach, New Amsterdam Bar, New Delhi, New Zealand, Boston, Austin, Los Angeles, London, Paris and Tokyo.

## Accessibility

The input is an ARIA combobox with listbox controls and option selection state. Keyboard focus remains in the input while `aria-activedescendant` tracks the active result. The loading row is announced as status text and no-results is disabled.

## Verification boundaries

Automated tests cover pure filtering and ranking. Browser interaction, visual inspection across all tiers, and assistive-technology testing must be reported separately; no claim of full WCAG conformance is made.
