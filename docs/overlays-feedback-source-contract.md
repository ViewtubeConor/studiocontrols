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

- `OVERLAY_TIERS`: frozen allowlist `titanic | macro | supreme | standard | medium | compact | mini | micro`.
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
| Titanic | 92px |
| Macro | 76px |
| Supreme | 60px |
| Standard | 44px |
| Medium | 36px |
| Compact | 28px |
| Mini | 20px |
| Micro | 12px |

The overlay allowlist matches the library's eight global size tiers. The composition uses the active tier for its module frame and header; footer action buttons default to Medium when the composition is Standard or Supreme, and Compact at all other composition tiers. Each action may override this with `actions[].size`. Unsupported values normalize to Standard. All child sizing remains canonical and resolves through the existing `data-size` tier tokens.


## Alert and toast global-default contract

Alerts and toast cards are built on the same `.sc-split-shell` / `.sc-split-control` structure as split buttons and dropdown triggers. Their leading icon and optional dismiss rail use `.sc-rail.sc-split-rail`, the canonical `--sc-split-rail-track` width, secondary rail fill, shared rail borders/corners, and `--sc-icon-size` / `--sc-icon-stroke` for glyph sizing. No alert-specific rail dimensions or icon percentages are defined.

The alert copy face uses the editable-field fill contract: `--sc-field-rest` with an inset `--sc-primary` stroke. Tone changes semantic role and glyph only; it does not replace the global rail or field backgrounds with tone-specific fills.

Alert and toast text uses the shared `.sc-face` / `.sc-text-title` / `.sc-text-subtitle` contract and accepts `textFormat: one-line | two-line | title-subtitle` (default `title-subtitle`). The overlay stylesheet does not define per-alert font sizes, weights, line-height, or text casing.

## Behavior and accessibility

- Tooltip: appears on pointer hover and keyboard focus; trigger is connected to a `role=tooltip` description with `aria-describedby`.
- Popover: trigger exposes `aria-haspopup=dialog` and `aria-expanded`; click toggles; outside pointer and Escape dismiss.
- Modal/drawer: a `.sc-module` composition with a canonical top-split `.sc-module-head`, module body, module footer and shared Studio Split Buttons, modal semantics, focus moves into the dialog, Tab navigation is contained, Escape/scrim/close rail dismiss, and focus returns to the opener. `tone=danger` maps to `alertdialog`.
- Alert: four tones; optional action and dismiss controls; warning/danger default to `alert`, info/success default to `status`.
- Toasts: newest five retained by default; default timeout 5000ms; duration 0 is persistent; action callback runs before dismissal; timers are cleared on dismissal/manager destruction.

## Intentional implementation differences

The upstream `useStudioToasts` is a React hook; the standalone port exposes a framework-neutral manager with `push`, `dismiss`, `subscribe`, `destroy`, and a read-only `toasts` snapshot. Native browser focus and event handling replace React effects. The reference HTML is intentionally self-contained and is not loaded by production.

## Verification scope

The source-contract test checks public API names, eight-tier allowlist, canonical token consumption, entry-point loading, and reference/index presence. Browser-level keyboard/focus and visual checks remain required before the implementation is considered complete.


## Modal and drawer composition contract

Modal and drawer shells are compositions, not independent control families:

- Outer dialog: `.sc-module.sc-overlay-dialog`; the module owns the perimeter and radius.
- Header: `.sc-module-head.sc-split-shell.sc-split-control` with a title face in the primary column and one canonical `.sc-rail.sc-split-rail` close rail at the end.
- Header rail width and divider come from `--sc-split-rail-track` and the shared split-rail rules. The title must occupy only the primary grid column and must never span underneath the close rail.
- Body: `.sc-module-body`; it owns the content inset and scroll region.
- Footer: `.sc-module-foot`; its actions are created through `StudioButton.create()`, not bespoke flat buttons.
- Footer action size defaults to Medium for Standard/Supreme dialogs and Compact for other tiers. An individual `actions[].size` is a property-scoped override.
- The standalone reference loads `studio-button.js` before `overlays-feedback.js`.

The overlay's focus trap, Escape/scrim dismissal, focus restoration, tone semantics and callback lifecycle remain unchanged by the visual composition refactor.

## AM/PM rail perimeter correction

The AM/PM rail is an inner element whose owning square shell supplies the outside perimeter. Its default class is only `.sc-ampm-toggle-rail`; option buttons do not inherit `.sc-side-action`. The rail and options explicitly suppress inline borders, while the single internal horizontal divider between AM and PM remains. Compatibility selectors also neutralize inline edges if legacy `.sc-word-rail` or `.sc-split-rail` classes are supplied.
