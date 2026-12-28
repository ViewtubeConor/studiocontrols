# Studio Overlays & Feedback — Implementation Report

**Branch:** `feat/studio-overlays-feedback-2026-12-27`  
**Pull request:** [#320](https://github.com/ViewtubeConor/studiocontrols/pull/320) — draft, not merged  
**Status:** Implementation and source-contract verification complete; browser visual/keyboard review remains open.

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

- Both GitHub Actions workflows were explicitly enabled for this feature branch and executed against the latest CI commit `f4db466e0f8c54eb6a71b214c7f06ca77069d549`.
- Primitive contract tests: **519 passed / 27 failed** out of 546.
- Visual parity regression tests: **519 passed / 27 failed** out of 546.
- Baseline PR #319 commit `59aa34aa3b25ecf89afb5fc77f11909149f50ba4` produced **512 passed / 27 failed** out of 539 in both workflows.
- The exact same 27 pre-existing failures appear in the current branch runs; no additional failures were introduced by this overlays port.
- All ten overlay-specific contract tests pass, including five-tier API validation, canonical token mapping, six-design reference content, entry-point loading, catalog registration, focus containment, pointer scrim dismissal, and live toast tier behavior.
- The current Actions failures remain in pre-existing unrelated segmented-control, split-control, thumbnail, filmstrip, and word-toggle tests. They are not being silently attributed to this PR.
- Browser visual and keyboard verification at desktop and mobile widths remains open. CI contract success does not establish visual parity or real-browser focus behavior.

## Next verification gate

1. Open the standalone reference directly and test all six designs at all five tiers.
2. Verify palette changes, keyboard focus, modal/drawer Escape and scrim dismissal, focus restoration, and toast timer behavior at desktop and mobile widths.
3. Record screenshots or a browser test artifact and update this report before marking the PR ready for review.
4. Keep the PR in draft until the browser verification gate is complete.

## Latest branch reconciliation check — 2026-12-28

- CI was run on feature head `cf6ed3704f1a086175772af600ed4ac67365c3f4`: both workflows completed with 519/546 passing and the same 27 unrelated failures listed above. The overlay-specific tests all passed (including catalog ownership, navigation, modal/drawer focus containment and pointer scrim dismissal, live toast tier inheritance, and the runtime lifecycle contract).
- The feature branch is 79 commits ahead and 9 commits behind current `main`; GitHub reports the PR merge state as `dirty`. The PR is therefore not mergeable until the branch is reconciled with the newer main-line inventory changes.
- The CI workflows were updated on the feature branch to include this feature branch in their push triggers. The two new runs were triggered and completed as recorded above.
- Do not mark this PR ready or merge it yet. Next engineering step is to reconcile the branch's shared-file changes against current `main` (especially `library-groups.js`, README/task indexes and inventory tests), then rerun CI on the reconciled head. Real-browser visual/keyboard review is still outstanding.
