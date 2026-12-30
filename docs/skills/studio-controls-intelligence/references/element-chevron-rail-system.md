# Element Chevron & Rail System

**Status:** Canonical rail source and consumer adapter implemented; source tests inspected 2026-12-28.  
**Canonical source:** studio-rail-elements.js → StudioRailElements.  
**Adapter:** chevron-buttons.js → StudioChevronButtons.

## 1. Purpose

This document defines the shared directional glyph and rail contract used by split controls, word toggles, number controls, sliders, disclosure controls and icon-bearing controls.

The rail is a reusable Element. The consumer remains responsible for its task, value, action, state and accessible control semantics.

## 2. Source authority and architecture

StudioRailElements owns:
- The four canonical directional SVG paths.
- Chevron SVG construction.
- Directional rail construction.
- Icon rail markup.
- Disclosure rail markup and disclosure button creation.
- Reset button creation.
- Icon button creation.
- Download Split Icon creation, reusing the canonical icon-button factory and shared download glyph/keyframes.
- Four-Arrow Attention Toggle creation, including paired outward/inward glyphs and reversible disclosure state.
- Four-Arrow Continuous Animation creation as a separate looping specimen.

StudioChevronButtons is intentionally a thin adapter that delegates to StudioRailElements.createChevronRail. Do not add a second rail builder to it.

Consumers include:
- word-toggles.js.
- number-controls.js.
- slider-controls.js.
- app.js split controls and icon/disclosure consumers.
- legend-multi.js and other modules that use the shared disclosure rail.

## 3. Canonical anatomy and direction

The four directional paths are defined once in studio-rail-elements.js:
- Left: m15 18-6-6 6-6
- Right: m9 18 6-6-6-6
- Up: m18 15-6-6-6 6
- Down: m6 9 6 6 6-6

The SVG uses a 24×24 viewBox, no fill, current-color stroke, rounded caps and joins, and is decorative/focusable=false inside its owning button.

The rail factory derives orientation from the configured directions:
- One direction → single.
- A set consisting of left/right directions → horizontal.
- Multi-direction vertical controls (normally up/down) → vertical.

The factory rejects unsupported direction names. Do not introduce a second direction vocabulary or silently reinterpret a direction.

## 4. Geometry and tier inheritance

The rail consumes canonical tokens from tokens.css; consumers do not calculate local rail dimensions.

Verified relationships:
- Chevron glyph width/height: --sc-height × --sc-rail-chevron-ratio (ratio 0.82).
- Stacked glyph width/height: --sc-height × --sc-rail-chevron-stacked-ratio (ratio 0.41).
- Standard rail glyph stroke uses --sc-rail-chevron-stroke; stacked glyph uses its separately derived stacked stroke token.
- Square icon/disclosure/reset button face: --sc-rail-size, with a 1:1 aspect ratio.
- Split rail track: --sc-split-rail-track, including the shared divider allowance.
- Icon rail background and foreground use shared rail color tokens.
- Disabled rail foreground uses the canonical 50/50 white/secondary mix and does not rely on opacity dimming.

The global tier ladder is Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic. These tokens scale the rail. Do not hardcode per-tier chevron dimensions in consumers.

A borderless component-grid specimen may use the full cell height as its square face and a separate track expression. That specimen context is not permission to replace the bordered split-control rail metric.

## 5. Divider and orientation behavior

- A single-direction chevron rail is a standalone square action and has no internal divider.
- A vertical up/down rail uses the stacked treatment and shared vertical divider construction.
- A horizontal left/right rail uses the horizontal rail arrangement.
- Start/end placement belongs to the consuming shell; the rail receives its side and does not reposition the parent shell.
- A split shell owns the outer perimeter and the divider between its content region and rail track. The rail owns its internal action faces. Do not draw duplicate borders on both sides of the same shared divider.
- Slider rail tracks include the reset, adjustment and value sections according to the slider family's canonical geometry; the reset action face remains a square face inside its divider-inclusive track.

Direction-specific divider details must remain in the canonical rail CSS. Do not recreate them in word-toggle, number-control or slider stylesheets.

## 6. API and semantics

The current source exposes:
- chevronSvg(direction, className, options)
- createChevronRail(options)
- iconRailMarkup(options)
- disclosureRailMarkup(options)
- createDisclosureButton(options)
- createResetButton(options)
- createIconButton(options)
- createDownloadButton(options)
- createToolboxTransformButton(options)

The directional rail factory accepts options for side, directions, step callback, disabled state/predicate, labels, button hook, rail class, group label, size and slider-rail context. Verify the current source signature before changing or documenting a new option.

The rail wrapper is a labeled group. Each directional action is a native button with its own accessible label. Default action labels are Previous, Decrease, Next and Increase, with “value” appended by the current factory. Consumers may provide context-specific labels.

For a disclosure action, use the disclosure button/rail factory and expose the actual expanded state through the consumer's state. The glyph alone is not the state owner.

Decorative icon rail markup is aria-hidden; do not use it as the only accessible name for a button.

### Download Arrow Rail Button

`StudioRailElements.createDownloadButton(options)` returns a reusable native square icon-action button built on `createIconButton()`. It reuses the exact download tray and arrow paths used by the Fill Bar split-left Download action. Activation runs three 1.5-second cycles (4.5 seconds total; 3px up, center, 3px down) and restarts cleanly on re-activation. The button uses canonical rail-element face, icon, focus and disabled tokens; it does not own a split-shell border or local tier sizing.

The Fill Bar and standalone Download Split Icon share the `sc-download-arrow-cycle` keyframe definition, but have independent timing: the standalone specimen runs 1.5s × 3, while Fill Bar retains its 3s infinite loop. Reduced-motion preferences suppress the animation for both consumers. The standalone button is registered in Elements → 03 Rail Elements with all-eight-tier support.

See `docs/studio-download-arrow-rail-element.md` for the dedicated element contract.
 
### Four-Arrow Attention Toggle

`StudioRailElements.createToolboxTransformButton(options)` returns one native square rail-section disclosure button. It owns the four-arrow outward/inward glyph states and exposes `aria-expanded`, `getExpanded()`, `setExpanded(value)`, `setDisabled(value)`, and `onChange(expanded, event, button)`.

- The button face inherits canonical square rail geometry, icon size, icon stroke, focus and disabled behavior.
- The icon group uses the Toolbox reference's 45-degree orientation and 600ms ease-out spin/scale/opacity cross-fade.
- The motion never changes the button's geometry.
- Reduced-motion preferences remove transitions without changing the disclosure state.
- The Elements gallery displays the button alone; the gallery does not create a mock split-rail composition or duplicate its styling.

### Four-Arrow Continuous Animation

`StudioRailElements.createToolboxTransformSpinButton()` returns the separate continuously looping four-arrow specimen used by O3 **Four-Arrow Continuous Animation**. Keep it explicitly labelled as continuous motion; it is not the default toggle and must not replace the stationary/reversible Attention Toggle specimen.

## 7. State and motion

- Disabled status may be a boolean or a direction-aware predicate.
- A disabled button retains full opacity and uses the shared disabled foreground token.
- Chevron pointer-down sets the shared pop state; the source clears it after 220ms.
- Animation and transition details belong to studio-rail-elements.css and shared styles, not to consumers.
- Reduced-motion behavior must be retained.
- Focus-visible, pressed and selected states remain controlled by the owning native button/control and global state rules.

Do not apply number-control repeat behavior to generic chevron rails unless the consumer explicitly implements it. The rail's click callback is a step/action hook; value constraints and repeat logic belong to the consuming control.

## 8. Element and consumer ownership examples

| Concern | Owner |
|---|---|
| Chevron path and SVG construction | StudioRailElements |
| Square rail face dimensions | Canonical rail tokens/CSS |
| Split shell outer border and content allocation | Consuming component |
| Divider between shell and rail | Shared split geometry owner |
| Up/down or left/right action labels | Rail API/consumer context |
| Number value, bounds and step | Number Controls |
| Slider value, range, thumb and track | Slider family |
| Disclosure expanded/collapsed state | Consuming module/component |
| Reset target value | Consuming control |
| Composition placement and surrounding gap | Composition |

## 9. Anti-patterns

- Duplicating a chevron SVG path in a consumer.
- Creating a private createRail implementation.
- Replacing --sc-split-rail-track with --sc-height in a bordered split shell.
- Adding a divider to a single-direction square action.
- Giving the rail responsibility for a number input's min/max/step or a disclosure's expanded state.
- Dimming disabled rails with opacity when the canonical disabled color is defined.
- Reintroducing per-consumer glyph transforms or size overrides.
- Loading chevron-buttons.js before studio-rail-elements.js.

## 10. Tests and verification

Run:
- tests/canonical-square-rail-elements.test.mjs
- tests/chevron-buttons-shared-source.test.mjs
- tests/chevron-tooltip-specimens.test.mjs
- tests/unified-rail-chevron-contract.test.mjs
- tests/split-rail-geometry.test.mjs
- tests/rail-element-buttons-combined.test.mjs

These source tests verify the single factory, canonical token ratios, 1:1 square faces, divider/track relationships, disabled color, consumer delegation and script load order. Browser verification is still required for visual parity, focus, touch targets, pointer interaction, animation and responsive behavior.


### Rail Elements library registration

The canonical rail factories mount a dedicated direct-child section with `data-primitive="StudioRailElements"` and `data-subgroup="03"` inside `#direct-primitives`. The Elements group consumes it as **03 Rail Elements**. Every specimen is a standalone row using the shared reusable-element copy/stage structure, canonical typography and spacing, and black border/separator treatment. The Download Split Icon, Four-Arrow Attention Toggle and Four-Arrow Continuous Animation belong here—not in the general Reusable Elements gallery or an invented split-rail composition.
