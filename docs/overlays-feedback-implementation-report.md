# Studio Overlays & Feedback — Implementation Report

**Branch:** `feat/studio-overlays-feedback-2026-12-27`  
**Pull request:** [#320](https://github.com/ViewtubeConor/studiocontrols/pull/320) — draft, not merged  
**Status:** Initial implementation committed; full verification pending.

## Implemented

- `overlays-feedback.css`: scoped Studio overlay styling. Geometry, typography, focus mode (`stroke` / `glow` / `both`) and active pair colors consume the existing `--sc-*` token authority.
- `overlays-feedback.js`: framework-neutral DOM API for tooltip, popover, modal, drawer, alert and toast stack, plus a toast manager exposed as `useStudioToasts()`. Public component options accept the source-compatible `sizeVariant` key.
- `library-groups.js`: dedicated Overlays & Feedback primary family. The inventory now contains eleven primary groups; fallback classification indexes were updated to preserve the other groups.
- `app.js`: the global library navigation dropdown includes Overlays & Feedback.
- `index.html`: overlay CSS/runtime loaded, with the overlay specimen mounted before library-group inventory initialization.
- `tests/overlays-feedback.test.mjs`: five-tier, token, public API, runtime syntax, reference, entry-point and inventory contract assertions.
- `tests/broader-inventory-groups.test.mjs`: updated fallback-index assertions and new overlay-group assertion.
- `reference-html/overlays-feedback/studio-overlays-feedback.html`: self-contained interactive reference with tooltip, popover, alerts, destructive modal, right drawer, toast stack and five-tier switch.
- `docs/overlays-feedback-source-contract.md`: source provenance, API and behavior mapping.
- README and task indexes updated.

## Tier decision

The standalone host retains all eight existing global selector choices for legacy families. Overlay instances accept only `supreme | standard | compact | mini | micro`; unsupported explicit overlay values fall back to Standard. Each overlay instance uses its own `data-size` so an overlay API size does not require changing global controls.

## Interaction coverage

- Tooltip hover/focus and accessible description.
- Popover click, outside pointer and Escape dismissal.
- Modal/drawer initial focus, Tab containment, Escape/scrim/close dismissal and focus restoration; destructive modal uses `alertdialog`.
- Alert info/success/warning/danger tones, optional action/dismiss and semantic role defaults.
- Toast push/dismiss, newest-five retention, default five-second timeout, persistent duration zero, action-before-dismiss and timer cleanup.

## Verification status

- The repository's full `npm test` suite ran on the earlier implementation commit `8934730cbb3a684f2253435c0076b2f741fa945c`: 512 passed, 28 failed.
- Comparison against the contemporaneous base PR #319 run shows 27 of those failures already existed on the base (including the malformed regex in `tests/segmented-controls.test.mjs` and the missing `--sc-focus` token assertion). The remaining failure was the new overlay test's `dataset.size` assertion pattern; that assertion was corrected in a subsequent commit.
- The later runtime, inventory, global navigation, pointer-dismissal, live toast-tier and test corrections have not yet received a fresh Actions run. The current PR head is `28cfbcdc5799da221afb3e1a551209aaf0652d71` and has no check runs recorded yet. The last recorded Actions run remains on commit `8934730cbb3a684f2253435c0076b2f741fa945c`, before the current `sizeVariant` and follow-up fixes. Do not treat the latest tree as fully green until the current PR head is re-tested.
- Current-branch syntax checks passed for the runtime, host app, inventory script, both new/updated test modules, and the self-contained reference script. Static contract checks also confirmed the five-tier allowlist, named APIs, token mapping, focus-mode inheritance, catalog registration, and script load order.
- Browser visual and keyboard verification at desktop and mobile widths remains open.

## Next verification gate

1. Re-run the current PR head's two Actions workflows.
2. Confirm the overlay tests pass and the full suite has no failures beyond the same pre-existing base failures; investigate any changed baseline.
3. Open the standalone reference directly and test all six designs, all five tiers, palette changes, keyboard focus, modal/drawer dismissal, and toast timer behavior.
4. Update this report with the exact final head SHA, test counts, and browser evidence before marking the work ready for review.
