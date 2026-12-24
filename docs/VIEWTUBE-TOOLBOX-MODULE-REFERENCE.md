# ViewTube Toolbox and SubToolbox Reference Modules

## Source authority

These specimens recreate the structural shells documented by the ViewTube Toolbox UI master resource and implemented by:

- `src/components/Toolbox.tsx`
- `src/components/subtoolbox/tokens.ts`
- `src/styles/toolbox-system.css`
- `src/styles/subtoolbox-system.css`

The source defines a structural hierarchy separate from ordinary control-size variants. The Toolbox and SubToolbox shells must not be flattened into generic Studio modules.

## Canonical desktop geometry

| Level | Role | Header height | Stroke | Radius | Shadow offset | Title | Icon |
|---|---|---:|---:|---:|---:|---:|---:|
| T0 | Main Toolbox | 80px | 5px | 16px | 10px | 26px / 1000 | 34px |
| T1 | SubToolbox | 56px | 4px | 12px | 6px | 20px / 1000 | 28px |
| T2 | Interior controls | 48px | 3px | 8px | 4–5px | 18px / 1000 | token-owned |
| T3 | Dense interior controls | 32px | 2px | 6px | 2–4px | 12px / 1000 | token-owned |

The source's collapse affordance uses the animated four-direction Expand/Shrink symbol. Disclosure motion is 600ms ease-out; reduced-motion users receive no transition.

## Mobile shell overrides

The source master resource explicitly defines responsive header faces:

- Main Toolbox: 56px header, 14px radius, 6px shadow.
- SubToolbox: 44px header, 10px radius, 4px shadow.

Title and icon contracts remain at their level-owned desktop sizes; the header layout wraps/clips only according to the source header allocation rules.

## Global size-tier mapping

Both reference compositions use **Supreme** as their source base tier. This is intentional: the largest structural header (80px) is above the Studio Controls Supreme primitive height (60px), so Supreme is the closest available base. The SubToolbox remains T1 geometry inside the same family and does not become a separate global composition tier.

The global selector scales every geometry value from the same composition ratio:

`composition scale = selected tier height / 60px`

That ratio applies to header height, border/stroke, radius, shadow, title and text stroke, icon and disclosure-glyph dimensions, square icon rails, padding, gaps and interior control anatomy. It is not a width-only adjustment. The main and nested SubToolbox shells share the same scale when nested; the standalone SubToolbox specimen has its own Supreme-based composition scope.

The specimens are deliberately not marked fixed-size. They remain responsive to Supreme, Standard, Compact, Mini and Micro.

## Composition classification

The Toolbox composition is classified by its largest structural primitive (T0). The SubToolbox composition is classified by its largest structural primitive (T1). Both therefore use the Supreme base for ratio-preserving global adjustment.

## Scope boundary

These are reference-library recreations, not a second production Toolbox implementation. They do not change the seven outer intermodules, their hierarchy, the inner subgroup shell, the existing direct primitive specimens or the application-level Toolbox implementation. Their content is mounted as ordinary specimens in the existing Modules group.
