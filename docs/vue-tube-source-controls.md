# VueTube source controls

This integration ports three active VueTube control designs into the standalone Studio Controls library. It uses the repository's eight global tiers, pair A / pair B palette, shared split-rail geometry and focus tokens. No VueTube runtime imports are introduced.

## Included controls

### Split Rail Accordion — Modules

Source primitive: StudioSplitAccordion (src/studio-ui/primitives/StudioSplitAccordion.tsx and src/styles/studio-split-accordion.css).

- Secondary square icon rails with primary content panels.
- One expanded section at a time; the rightmost enabled section is selected initially.
- Click and mouse-hover variants.
- Arrow keys, Home and End navigation; selected tab owns the tab stop.
- Responsive panel measurement and reduced-motion support.
- The retired StudioSplitRailAccordion is intentionally not restored.

The standalone implementation retains the split-rail anatomy and interaction contract while using the library's canonical eight-tier variables rather than VueTube's historical five-tier size list.

### Checkbox Card — Switches & Toggles

Source primitive: StudioCheckboxCard (src/studio-ui/primitives/StudioCheckboxCard.tsx).

- Full-width primary-tinted card, 10% when unchecked and 25% when checked.
- Compact X checkbox inside the card.
- Native checkbox semantics and keyboard operation.
- The checkbox child remains two canonical tiers below the composition tier, preserving the source Standard-card / Compact-checkbox relationship.

### Resource Split Button — Buttons

Source primitive: StudioResourceSplitButton (src/studio-ui/primitives/StudioResourceSplitButton.tsx).

- Shared split-left button shell and square icon rail.
- Two-line category / title copy.
- Right-aligned stacked time and difficulty badges.
- Optional completed-state badge and selected state.

## Ownership

- vue-tube-source-controls.js: renderers, accordion state, keyboard handling and responsive sizing.
- vue-tube-source-controls.css: component-only presentation; all global size, stroke, radius, typography and color values resolve from tokens.css.
- tests/vue-tube-source-controls.test.mjs: source-contract and integration checks.
- index.html: stylesheet and deferred script registration.

The controls are presented in their primary library groups: Modules, Switches & Toggles, and Buttons. The accordion and checkbox card are compound controls; the resource split button is a direct button primitive.
