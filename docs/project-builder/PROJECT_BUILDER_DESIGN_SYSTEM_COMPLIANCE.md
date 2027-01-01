# PROJECT BUILDER DESIGN SYSTEM COMPLIANCE

**Date:** 2027-01-01  
**Target authority:** `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`  
**Executable authority:** `tokens.css`, `studio-controls.css`, canonical family/Element sources and active `index.html` load graph.  
**Status:** Design exploration compliance contract; no production components implemented.

## Verified global identity and typography

- Light color scheme; white primary surface; black structural perimeter and default type.
- Inter font stack.
- Global weight 1000, uppercase case, tracking 0 and single-line line-height 1 as defined by the current token source.
- Text-format control in the library supports one-line, two-line button and title/subtitle formats.
- Editable text values retain the canonical left-alignment exception; button/rail labels remain centered according to family contracts.
- Labels are Elements, not locally styled decorations.

## Canonical 12-color palette

Values below were read from `tokens.css`; the gallery's color selectors use these exact family values.

| Family | Value |
|---|---|
| Rose | `#FA618A` |
| Coral | `#FF7F6B` |
| Orange | `#FFA85C` |
| Yellow | `#FFDA47` |
| Lime | `#C0F240` |
| Green | `#3FEE56` |
| Teal | `#4EE4BE` |
| Cyan | `#36E0F6` |
| Royal | `#528FFA` |
| Purple | `#A467F4` |
| Magenta | `#F55EFC` |
| Pink | `#FF7AC8` |

Pair A / Primary is `--pair-a` → `--sc-primary`; Pair B / Secondary is `--pair-b` → `--sc-secondary`. Component roles use these semantic variables. The gallery demonstrates pair changes in nested surfaces and active treatments; no local palette is introduced.

## Canonical eight-tier metrics

Smallest to largest, verified from `tokens.css` and the Global Source of Truth:

| Tier | Height | Stroke | Radius | Text/icon size | Focus |
|---|---:|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px | 0.65px |
| Mini | 20px | 1.5px | 3px | 17.5px | 0.975px |
| Compact | 28px | 2px | 4px | 24px | 1.3px |
| Medium | 36px | 3px | 6px | 30px | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1.95px |
| Supreme | 60px | 3px | 6px | 52px | 1.95px |
| Macro | 76px | 5px | 8px | 66px | 3.25px |
| Titanic | 92px | 6px | 12px | 80px | 3.9px |

The gallery's selected tier changes the actual control height, base stroke, radius, typography and derived rail geometry. It is not a container-only resize.

## Shared split geometry

The Standard reference is 44px outer, 3px stroke, 38px inner rail face and 41px rail track. The rail face derives from height minus two outer strokes; the track derives from rail face plus divider stroke. The gallery uses the same relationship; production components must consume the canonical tokens/factory rather than copy a second implementation.

## Gallery behavior

- Global controls: eight-tier size, Pair A, Pair B, text format, focus mode and stroke scale.
- Nested controls and component previews inherit global pair roles.
- Tier-dependent internal height, type and rail glyph dimensions respond to the selected tier.
- Stroke scale is applied through the same derived stroke variable used by the rail calculation.
- Relevant component states are demonstrated without defining a competing interaction model.
- Preference selection records a local design-review decision only; it is not production approval.
- The HTML is standalone and does not load external CSS/JS dependencies.

## Composition architecture

Every production composition must:
1. Declare an immutable composition reference tier.
2. Declare an explicit scaling policy.
3. Preserve each child primitive's original tier.
4. Resolve only to canonical Studio tiers.
5. Calculate from immutable original metrics, never previously resolved values.
6. Separate composition-owned layout from child-owned geometry and typography.
7. Declare fixed-size exceptions explicitly and per property.

The gallery communicates the design intent but is not a production resolver implementation. Production certification requires resolver integration, reversibility/original-tier tests and browser/computed-style verification at all eight tiers.

## Prohibited approaches

- No new palette, ninth tier, competing typography or focus system.
- No component-local hardcoded palette roles or split geometry.
- No `!important`, CSS `zoom`, or `transform: scale()` to imitate tier support.
- No decorative emoji icons or arbitrary title dots.
- No repeated generic card pattern as a substitute for component-specific information design.
- No duplicate asset store, event engine, Vault, Publisher Bar or specialist tool implementation.

## Verification status

| Requirement | Gallery status | Production evidence still required |
|---|---|---|
| Studio Controls identity | Demonstrated | Browser computed styles |
| Inter and global text format | Demonstrated | Full family propagation |
| Canonical 12 colors | Demonstrated | Pair inheritance across all component states |
| Pair A/B nested roles | Demonstrated | Contrast review across all combinations |
| Eight tiers | Demonstrated by tier-dependent internal metrics | Browser/computed-style matrix |
| Shared split geometry | Formula derived from selected height/stroke | Canonical factory integration |
| Interaction states | Relevant sample states demonstrated | Keyboard/state regression tests |
| Responsive behavior | Responsive layout rules included | Real viewport review |
| Accessibility | Semantic controls and keyboard-capable settings | Manual assistive-technology review |
| Composition scaling | Specified | Immutable-origin resolver + tests |

## Boundary

This branch is an audit and design exploration. It does not modify `tokens.css`, `studio-controls.css`, canonical factories, production application behavior or backend logic. No unimplemented concept is represented as an existing Studio Controls capability.
