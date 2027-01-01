# Project Builder Design-System Compliance

**Target authority:** `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`  
**Executable authority:** `tokens.css`, `studio-controls.css`, canonical family/Element sources and active `index.html` load graph.  
**Status:** Gallery-level compliance contract; no production components implemented.

## Verified global values

### Identity and typography

- Light color scheme.
- White body/surface baseline.
- Black structural border and default type.
- Inter font stack.
- Global weight 1000, uppercase case, tracking 0, single-line line-height 1 (as defined in `tokens.css`).
- Global text-format selector supports one-line, two-line button and title/subtitle modes in the active library.
- Editable field content retains the canonical left-alignment exception.
- Labels are Elements; do not invent local label typography.

### Palette and pair inheritance

The executable `tokens.css` palette values are:

| Family | Canonical value |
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

The canonical variables are `--sc-primary: var(--pair-a, #36e0f6)` and `--sc-secondary: var(--pair-b, #ff7f6b)`. The active global controls in `index.html` expose Pair A and Pair B. Components must consume the semantic roles, not literal family colors.

### Eight-tier ladder

The canonical order is smallest to largest:

| Tier | Height | Stroke | Radius | Text/icon |
|---|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px |
| Mini | 20px | 1.5px | 3px | 17.5px |
| Compact | 28px | 2px | 4px | 24px |
| Medium | 36px | 3px | 6px | 30px |
| Standard | 44px | 3px | 6px | 38px |
| Supreme | 60px | 3px | 6px | 52px |
| Macro | 76px | 5px | 8px | 66px |
| Titanic | 92px | 6px | 12px | 80px |

These are the global tier metrics in `tokens.css` and the Global Source of Truth. Family-specific text/shape exceptions remain owned by their family contracts.

### Split geometry

The Standard split reference is 44px outer, 3px stroke, 38px rail face and 41px rail track. Rail face and track derive from shared tokens; the gallery must not establish a second rail formula. Full-row width is the default where appropriate; text fields remain left-aligned.

## Gallery implementation rules

- Use global CSS custom properties as the only source for tier-dependent height, stroke, radius, typography and icon size within the gallery.
- Pair A/B settings change semantic primary/secondary roles throughout the specimens, including nested controls.
- Text-format, focus mode and stroke settings propagate through the shared gallery shell.
- No component-specific palette, typography or focus model.
- No `!important`, `transform: scale()`, CSS `zoom`, or container-only tier simulation.
- No decorative emoji icons or arbitrary title dots.
- No repeated generic card treatment: each concept must express the component's own information model.
- Responsive behavior must change information density and interaction mode, not merely overflow the desktop layout.
- Use semantic HTML and keyboard-operable controls. Focus indicators must remain visible and not change layout footprint.

## Composition scaling contract

For each scalable composition:
1. Declare an immutable reference tier.
2. Declare an explicit scaling policy.
3. Preserve original child tiers.
4. Resolve outputs only to canonical Studio tiers.
5. Calculate from immutable original metrics, never previous resolved values.
6. Keep composition-owned layout separate from child-owned geometry and typography.
7. Declare fixed exceptions by property and reason.

The gallery can demonstrate all eight tiers and the design intent, but production certification requires source-level resolver integration and browser/computed-style checks for every proposed composition.

## Known verification boundary

The gallery is a standalone HTML reference, not a production consumer of the library runtime. Its embedded CSS values are transcribed from the current source for a self-contained review experience. The production implementation must import/reuse canonical sources; the gallery must not be treated as a new token authority.

## Compliance checklist

| Requirement | Gallery expectation | Production acceptance evidence |
|---|---|---|
| White/black Studio identity | Yes | Computed styles against canonical tokens |
| Inter/global text format | Yes | Global selector propagation test |
| 12 canonical colors | Yes | Pair A/B inheritance test |
| Pair A/B nested roles | Yes | Nested component state test |
| All eight tiers | Yes | All tier metrics + visual browser matrix |
| Real internal primitive resizing | Yes | Child geometry, icon, typography and rail checks |
| Shared split geometry | No duplicated formulas | Shared factory/token consumer inspection |
| Focus/disabled/selected/loading/error/success | Relevant states shown | Keyboard and state tests |
| Responsive | Desktop/tablet/mobile variants | Browser viewport checks |
| Accessibility | Semantic and keyboard behavior | Automated + manual keyboard/screen-reader review |
| Composition resolver | Specified, not promoted as production | Immutable-origin, reversibility and isolation tests |
