# Shared Word Toggle and Bar Toggle Implementation

## Source authority
The port is based on the current ViewTube sources:
- src/studio-ui/primitives/StudioValueToggles.tsx
- src/studio-ui/primitives/StudioWordCounter.ts
- src/studio-ui/primitives/useStudioInteractionFocus.ts
- src/studio-ui/primitives/StudioBarToggleTooltip.tsx
- src/styles/studio-control-value-toggles.css
- src/styles/studio-control-shared-focus-contract.css
- src/styles/studio-chevron-button.css

The standalone library remains vanilla JavaScript and CSS. It ports the interaction and visual contract without importing React.

## Shared word-control function
One createWordControl function owns option normalization, cyclic previous/next updates, accessible labels, live value announcements, disabled state and wordchange events. It supports two structural layouts:
- Arrow Toggle: horizontal left/right chevron rails, with left, right or double icon-side configuration.
- Side Toggle: one square rail containing stacked up/down actions, positioned left or right.

Double Side Toggle composes two independent Side Toggle instances from that same function. Each half has its own option list and value. V1 includes the center divider; V2 omits it. The right side supports primary, secondary and black-with-primary-text appearance.

## Bar Toggle
Bar Toggle is a 0–100 meter, not a five-step counter. It:
- Uses two horizontal chevron action rails.
- Measures the available center track and computes an adaptive bar count, bounded to 1–40.
- Uses tier-specific bar width/gap/padding and a 75%-font-height cell.
- Fills active cells black; inactive cells use a 50% white / primary mix.
- Steps by 100 divided by the current bar count.
- Every center cell is a directly selectable button; selecting a cell sets the value to that cell's upper boundary.
- Fills or empties the changed cells sequentially from the previous value toward the selected value. Rapid retargeting cancels stale animation cleanup and transitions from the current rendered state.
- Arrow controls retain their 350ms initial hold delay and 100ms repeat interval.
- Shows the 48×20 secondary-fill percentage tooltip on hover/focus and briefly after adjustment (1400ms).
- Exposes meter semantics and disables actions at 0 and 100.

## Shared visual and focus contract
- All eight global size tiers are inherited from tokens.css.
- Active --pair-a / --pair-b roles remain authoritative.
- Horizontal chevrons are 82% of control height with stroke 2.5. Stacked up/down chevrons are 41% of control height with stroke 5, preserving rendered line weight.
- Arrow and Side Toggle rails consume the single global `--sc-split-rail-track` token from `tokens.css`; the rail track includes the divider while the visible face remains square at `--sc-rail-size`. Do not substitute `--sc-rail-size` for the grid track.
- Chevron press pop uses the shared 180ms cubic-bezier animation; hold uses a 1.15s pulse.
- Focus mode uses one secondary-pair outline at 65% of tier stroke, zero offset and 500ms transition. The active side's text changes to black; no extra light fill is introduced.
- Double Side Toggle owns one outer focus outline; nested halves do not draw their own.
- Reduced-motion disables transitions and animations.

## Acceptance criteria
1. Exactly one shared word-control function powers Arrow Toggle, Side Toggle and both Double Side halves.
2. Left Side Toggle has a left stacked up/down rail; Right Side Toggle has a right stacked up/down rail.
3. Arrow Toggle supports left, right and double horizontal chevron rails.
4. Double Side Toggle has independent left/right values, V1/V2 divider behavior and right appearance variants.
5. Bar Toggle adapts its bar count to available center width, uses a 0–100 value, supports direct cell selection, sequential fill/empty animation, timed hold-repeat and tooltip.
6. All eight tiers, color pairs, focus and motion states are inherited from the shared Studio contract.
7. Existing Direct Primitive specimens and interactions remain unchanged.
8. The new tests and existing test suite pass.
