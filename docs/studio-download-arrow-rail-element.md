# Download Arrow Rail Button

**Inventory:** Elements → Rail Elements (subgroup 03)  
**Canonical implementation:** `studio-rail-elements.js` and `studio-rail-elements.css`  
**Consumer:** Studio Fill Bar Download variant.

## Purpose

The Download Arrow Rail Button promotes the animated download icon from the Fill Bar's split-left Download action into a reusable, standalone Studio Rail Element. It is a button Element, not a new split composition and not a private Fill Bar-only icon.

## Foundation and anatomy

- Built by `StudioRailElements.createDownloadButton()`, which delegates its native button construction, canonical icon-button class, disabled state and optional activation callback to `createIconButton()`.
- Uses the same download tray and downward arrow paths as the Fill Bar split-left Download rail.
- The button owns only the icon action and its short animation state. A parent split composition owns the outer border, divider and placement.
- Face geometry, tier sizing, icon sizing, icon stroke, focus and disabled treatment inherit the shared rail-element contract. No local tier dimensions or duplicate button geometry are introduced.
- The standalone specimen is registered in subgroup `03` inside the combined Rail element buttons layout, using the current download factory and square specimen frame.

## Motion

Activation starts the arrow's three-position cycle: 3px upward, centered, then 3px downward. The cycle runs three times at 1.5 seconds per cycle (4.5 seconds total), then stops. Re-activation cleanly restarts all three cycles. The control clears its animation state after both arrow paths emit their final animation-end event, with a 4.5-second fallback timeout. The Fill Bar and standalone button consume the same `sc-download-arrow-cycle` keyframes in `studio-rail-elements.css`; there is one authoritative motion definition. Reduced-motion preferences suppress the arrow animation.

## API

```js
const download = StudioRailElements.createDownloadButton({
  label: "Download",
  disabled: false,
  onActivate: (event, button) => {}
});
```

The returned value is a native button. It inherits `createIconButton()` semantics and exposes `data-rail-element="download"`; activation starts the shared motion and invokes the optional callback.

## Ownership

| Concern | Owner |
|---|---|
| Native icon-button construction and base semantics | `createIconButton()` |
| Download glyph and activation state | `createDownloadButton()` |
| Square face, tier geometry, focus and disabled styling | Canonical rail-element tokens and CSS |
| Three-position download-arrow cycle (three 1.5-second cycles) | `studio-rail-elements.css` |
| Split-left placement and outer divider | Fill Bar composition / shared split geometry |
| Specimen subgroup and preview metadata | Combined Rail element buttons specimen in `app.js` |

## Verification

Run `npm test`. The dedicated contract test verifies the reusable factory, shared icon-button foundation, shared animation timing and keyframes, reduced-motion handling, subgroup 03 registration, and documentation. The Fill Bar contract test verifies that its Download arrow consumes the same animation source.
