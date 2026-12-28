# Studio Overlays & Feedback — Source Contract

## Provenance

- Upstream repository: `ViewtubeConor/Viewtube`
- Upstream branch: `fix/studio-controls-regression-recovery-2026-10-31`
- Source revision used for initial implementation: `96216ebe3b189e0bc8adad49503d4247ac09689f`
- Component source: `src/studio-ui/primitives/StudioOverlays.tsx`
- Styling source: `src/styles/studio-extended-primitives.css`
- Target runtime: `overlays-feedback.js`
- Target styling: `overlays-feedback.css`

## Standalone architecture

The target is a dependency-free HTML/CSS/JavaScript library. The source React components are translated to native DOM factories and event behavior; no React dependency or ViewTube runtime import is introduced.

Public browser API: `window.StudioOverlays`.

- `OVERLAY_TIERS`: frozen allowlist `supreme | standard | compact | mini | micro`.
- `createTooltip({ label, side, sizeVariant, trigger })`
- `createPopover({ trigger, content, label, align, sizeVariant, defaultOpen, onOpenChange })`
- `createModal({ title, content, actions, tone, sizeVariant, onClose })`
- `createDrawer({ title, content, actions, tone, sizeVariant, side, onClose })`
- `createAlert({ tone, title, message, action, onDismiss, sizeVariant, role, textFormat })`
- `createToastManager({ max, durationMs })` / `useStudioToasts()`
- `mountToastStack(host, manager, { inline, sizeVariant }) — toast items may set `textFormat``

## Token and tier mapping

All overlay geometry and typography consume the target's existing `--sc-*` variables. Active primary/secondary colors flow through `--sc-primary` and `--sc-secondary`; no `--vt-studio-control-*` variables or duplicate tier values are introduced by the production overlay stylesheet.

Every public component accepts `sizeVariant` (default `standard`); the standalone compatibility alias `size` is also accepted. Unsupported values normalize to Standard. The overlay allowlist is exactly:

| Tier | Canonical height |
|---|---:|
| Supreme | 60px |
| Standard | 44px |
| Compact | 28px |
| Mini | 20px |
| Micro | 12px |

The host library retains its existing eight global selector options for unrelated families. An overlay instance carries its own supported `data-size` and falls back to Standard for unsupported values. Its scoped tier follows the global tier when mounted in the library; toast items read the current host tier when pushed so later notifications do not retain a stale size. This keeps the source's five-size component contract without globally removing Titanic, Macro or Medium from other controls.

## Alert and toast global-default contract

Alerts and toast cards are built on the same `.sc-split-shell` / `.sc-split-control` structure as split buttons and dropdown triggers. Their leading icon and optional dismiss rail use `.sc-rail.sc-split-rail`, the canonical `--sc-split-rail-track` width, secondary rail fill, shared rail borders/corners, and `--sc-icon-size` / `--sc-icon-stroke` for glyph sizing. No alert-specific rail dimensions or icon percentages are defined.

The alert copy face uses the editable-field fill contract: `--sc-field-rest` with an inset `--sc-primary` stroke. Tone changes semantic role and glyph only; it does not replace the global rail or field backgrounds with tone-specific fills.

Alert and toast text uses the shared `.sc-face` / `.sc-text-title` / `.sc-text-subtitle` contract and accepts `textFormat: one-line | two-line | title-subtitle` (default `title-subtitle`). The overlay stylesheet does not define per-alert font sizes, weights, line-height, or text casing.

## Behavior and accessibility

- Tooltip: appears on pointer hover and keyboard focus; trigger is connected to a `role=tooltip` description with `aria-describedby`.
- Popover: trigger exposes `aria-haspopup=dialog` and `aria-expanded`; click toggles; outside pointer and Escape dismiss.
- Modal/drawer: shared dialog chrome, modal semantics, focus moves into the dialog, Tab navigation is contained, Escape/scrim/close rail dismiss, and focus returns to the opener. `tone=danger` maps to `alertdialog`.
- Alert: four tones; optional action and dismiss controls; warning/danger default to `alert`, info/success default to `status`.
- Toasts: newest five retained by default; default timeout 5000ms; duration 0 is persistent; action callback runs before dismissal; timers are cleared on dismissal/manager destruction.

## Intentional implementation differences

The upstream `useStudioToasts` is a React hook; the standalone port exposes a framework-neutral manager with `push`, `dismiss`, `subscribe`, `destroy`, and a read-only `toasts` snapshot. Native browser focus and event handling replace React effects. The reference HTML is intentionally self-contained and is not loaded by production.

## Verification scope

The source-contract test checks public API names, five-tier allowlist, canonical token consumption, entry-point loading, and reference/index presence. Browser-level keyboard/focus and visual checks remain required before the implementation is considered complete.
