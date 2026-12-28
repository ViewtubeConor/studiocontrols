# Studio Overlays & Feedback — Implementation Report

**Branch:** `feat/studio-overlays-feedback-current-main-2026-12-28`
**Base:** current `main` at `fb68e98011755fb8ebe049e3b840fd6693681075`
**Pull request:** [#322](https://github.com/ViewtubeConor/studiocontrols/pull/322) — draft
**Status:** Ported onto latest main with the Interactive Checklist composition preserved.

## Implemented

- `overlays-feedback.css`: scoped Studio overlay styling. Geometry, typography, focus mode (`stroke` / `glow` / `both`) and active pair colors consume the existing `--sc-*` token authority. Alerts/toasts now use the canonical split shell and split rails, field-rest face fill and inset primary stroke; alert-specific tone fills and local text typography have been removed.
- `overlays-feedback.js`: framework-neutral DOM API for tooltip, popover, modal, drawer, alert and toast stack, plus a toast manager exposed as `useStudioToasts()`. Public component options accept the source-compatible `sizeVariant` key.
- `library-groups.js`: dedicated Overlays & Feedback primary family. The existing checklist progress element remains in Elements and the interactive checklist composition remains in Compositions. The inventory now contains eleven primary groups.
- `app.js`: global library navigation includes Overlays & Feedback.
- `index.html`: overlay CSS/runtime loaded while preserving the current-main Interactive Checklist stylesheet and runtime.
- `tests/overlays-feedback.test.mjs`: five-tier, token, public API, runtime syntax, reference, entry-point and inventory contract assertions, plus alert/toast shared-rail and global text-format checks.
- `tests/broader-inventory-groups.test.mjs`: updated fallback-index assertions and overlay-group ownership assertion.
- `reference-html/overlays-feedback/studio-overlays-feedback.html`: self-contained interactive reference with tooltip, popover, alerts, destructive modal, right drawer, toast stack and five-tier switch.
- `docs/overlays-feedback-source-contract.md`: source provenance, API and behavior mapping.
- README, task indexes, and reference indexes updated.

## Current-main reconciliation

The previous draft PR #320 was based on an older main and had diverged after the Interactive Checklist composition merged. A clean branch was created directly from current `main`, then the overlay changes were ported onto it.

Preserved current-main work:
- `interactive-checklist.css` and `interactive-checklist.js` remain loaded in `index.html`.
- `StudioChecklistProgressBar` remains classified in Elements.
- `StudioInteractiveChecklist` remains classified in Compositions.
- The eleven-group inventory now inserts Overlays & Feedback after Elements and shifts fallback classification indices consistently.
- README inventory text retains all eleven groups and the checklist remains in the current-main composition.

## Tier decision

The standalone host retains all eight existing global selector choices for legacy families. Overlay instances accept only `supreme | standard | compact | mini | micro`; unsupported explicit overlay values fall back to Standard. Each overlay instance uses its own `data-size` so an overlay API size does not require changing global controls.

## Interaction coverage

- Tooltip hover/focus and accessible description.
- Popover click, outside pointer and Escape dismissal.
- Modal/drawer initial focus, Tab containment, Escape/scrim/close dismissal and focus restoration; destructive modal uses `alertdialog`.
- Alert info/success/warning/danger tones, optional action/dismiss and semantic role defaults.
- Toast push/dismiss, newest-five retention, default five-second timeout, persistent duration zero, action-before-dismiss and timer cleanup.

## Verification status

The prior implementation branch's latest CI run showed:
- Primitive contract tests: 519 passed / 27 failed (546 total).
- Visual parity regression tests: 519 passed / 27 failed (546 total).
- Base PR #319 at `59aa34aa3b25ecf89afb5fc77f11909149f50ba4`: 512 passed / 27 failed (539 total) in both workflows.
- The exact same 27 unrelated pre-existing failures appeared in the prior overlays branch; all ten overlay-specific contract tests passed.

Current-main branch CI completed at `6064a74e9c0378c8ba9fe33a7696425b67b186b2`:\n- Primitive contract tests: **523 passed / 27 failed** (550 total).\n- Visual parity regression tests: **523 passed / 27 failed** (550 total).\n- Current `main` baseline at `fb68e98011755fb8ebe049e3b840fd6693681075`: **512 passed / 27 failed** (539 total).\n- Exact failure-name comparison confirms the same 27 baseline failures and no new failures. All ten overlay-specific tests pass.\n- The branch is **22 commits ahead and 0 behind** current `main`; the Interactive Checklist styles, runtime, progress element and composition are retained.\n\nBrowser visual and keyboard verification at desktop and mobile widths remains open.

## Next verification gate

1. Open the standalone reference and test all six designs at all five tiers, especially alert/toast rails and text formats.
2. Verify palette changes, keyboard focus, modal/drawer Escape and scrim dismissal, focus restoration, and toast timer behavior at desktop and mobile widths.
3. Keep PR #322 in draft until browser verification is complete.
