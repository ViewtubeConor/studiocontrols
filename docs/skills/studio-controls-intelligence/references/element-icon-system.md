# Element Icon System

**Status:** Icon glyph and square-rail/button implementations exist; source responsibilities inspected 2026-12-28.  
**Primary sources:** app.js, studio-rail-elements.js, studio-rail-elements.css, tokens.css.

## 1. Purpose and boundaries

This reference separates three things that are often incorrectly treated as one:

1. **Icon glyph:** the visual symbol (SVG/path) used to communicate or decorate.
2. **Icon rail/container:** a reusable square or split-shell region that positions a glyph.
3. **Icon button:** a complete interactive control with an action, accessible name and state.

The glyph is an Element. The rail/container is a structural Element. A square icon button is a button component/primitive that consumes those elements; it is not merely an icon.

## 2. Ownership

- Canonical global icon lookup/markup is defined by the existing icon implementation in app.js; inspect its actual exported helper before adding glyphs.
- StudioRailElements owns rail icon markup and the canonical square icon, disclosure and reset rail factories.
- StudioSquareIconButton in app.js owns the complete button markup, accessible name, selected/pressed state, effect and optional tooltip/badge/status children.
- tokens.css owns tier-derived icon and rail metrics.
- studio-rail-elements.css owns shared rail face geometry and icon alignment.
- Consumer components own the action and any consumer-specific state.

Do not create a second icon registry or copy SVG markup into a composition. Before changing a glyph, identify whether it comes from the shared icon() helper, StudioIcon.markup, a named preset, or the Vault-specific source path.

## 3. Icon sizing and geometry

- Glyphs inherit canonical tier sizing and icon-stroke tokens where the source supports them.
- A square icon-button/rail face uses a 1:1 footprint from the canonical rail-size token.
- The face's size is distinct from the full-width shell around it.
- A split icon rail uses the same divider-inclusive split track as other shared rails.
- Icons align centrally within square faces unless the owning family contract explicitly specifies otherwise.
- Do not set glyph width, height or stroke independently in each consumer.
- Do not use a chevron-specific glyph ratio for unrelated icon families.

The current rail-chevron ratios (0.82 full glyph and 0.41 stacked glyph) are specific to chevrons. They are not universal icon ratios.

## 4. Decorative and semantic use

### Decorative glyph

When the parent already has an accessible name:
- Set the SVG to aria-hidden="true".
- Set focusable="false".
- Do not create a separate keyboard stop.
- Do not use icon color as the only signal of meaning.

### Icon-only button

An icon-only button must:
- Use a native button.
- Have a stable accessible name via aria-label or an equivalent visible label.
- Expose toggle state with aria-pressed when it is a toggle.
- Use disabled when unavailable, not only a visual disabled class.
- Preserve visible keyboard focus.
- Keep the glyph decorative inside the button so the button name is announced once.

The current square icon button sets aria-label from its label and aria-pressed for its selected/toggle model. Keep the visual preset separate from the semantic accessible name.

## 5. Variants and effects

The current square icon button family demonstrates:
- Visual variants V1–V4.
- Activation effects including heart-pop, bell-ring, refresh, like counter, download-success, tooltip, notification badge and activation pop.
- A Vault Filmstrip Star variant using the star path from the Vault filmstrip and selected toggle behavior.

These are button-family variants/effects, not new icon-element families. Keep the icon glyph, button shell, effect layer and semantic state separate.

The Vault Filmstrip Star's selected pin state inside the Vault remains composition-specific. The reusable button specimen demonstrates the button appearance and accessible selected state; it must not become coupled to Vault asset data.

## 6. Accessibility and motion

- Icon-only controls require meaningful accessible names.
- Decorative SVG paths must be hidden from assistive technology.
- Selected toggles expose their state with native pressed semantics.
- Badge/counter text must not be the only accessible description of the action.
- Motion effects respect reduced-motion preferences.
- Avoid changing the hit target when adding a badge, counter or tooltip.
- Tooltips supplement names; they do not replace the button's accessible name.

## 7. Change and verification

Before adding or changing an icon:
1. Search the canonical icon helper and existing named presets.
2. Confirm whether the glyph is decorative or semantic.
3. Reuse the existing path if the icon already exists.
4. Preserve icon size/stroke tokens and the square face geometry.
5. Check all consumers and variants, including V1–V4 and effects.
6. Add tests for path/preset registration and accessible button state.
7. Inspect selected, disabled, focus-visible and reduced-motion states.

Relevant tests:
- tests/square-icon-buttons.test.mjs
- tests/square-icon-button-effects.test.mjs
- tests/canonical-square-rail-elements.test.mjs
- tests/side-labels-and-vault-star.test.mjs
- tests/split-rail-icons.test.mjs

Do not document a specific glyph API or export name without verifying the current implementation. This reference describes the current division of responsibility, not a new icon framework.
