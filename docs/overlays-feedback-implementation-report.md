# Studio Alerts & Toasts — Global Defaults Correction

**Branch:** `fix/alerts-toasts-global-defaults-2026-12-28`
**Base:** `main` at `97940a3333deb797c16553d1c53a50115b562290`
**Prior overlay port:** PR #322, merged
**Status:** Alert/toast source and tests updated on a clean branch from current main; follow-up PR pending verification.

## Requested correction

All alert and toast designs must follow the same global Studio primitive rules as split buttons, dropdown triggers and modules:
- shared split-shell and split-rail geometry;
- 1:1 square rail sections sized by `--sc-split-rail-track`;
- icon sizing/stroke from `--sc-icon-size` and `--sc-icon-stroke`;
- secondary rail fill and canonical shared border/corner treatment;
- editable-field face background from `--sc-field-rest` with inset `--sc-primary` stroke;
- global one-line, two-line and title-subtitle text formatting.

## Implementation

- Alerts are now composed with `.sc-split-shell.sc-split-control`.
- Leading icon and optional dismiss rails reuse `.sc-rail.sc-split-rail`; rail sizing, borders, corners and secondary fill come from the same global rules as split controls.
- Alert glyphs no longer set their own percentage width/height. They inherit the global icon size and stroke tokens.
- The alert copy face uses the same field-rest fill and primary inset stroke as editable text fields.
- Tone affects semantic role and the icon glyph only. Per-tone background fills were removed so alert colors do not override the global field/rail color contract.
- Alert and toast text is generated with `.sc-face`, `.sc-text-title` and `.sc-text-subtitle`, using `one-line`, `two-line` or `title-subtitle`.
- Removed per-alert font size, weight, line-height, casing and tone-mixed background rules.
- The reference specimen exercises all three global text formats.
- Toast cards use the same alert implementation, including live host tier inheritance.

## Changed files

- `overlays-feedback.css`
- `overlays-feedback.js`
- `tests/overlays-feedback.test.mjs`
- `docs/overlays-feedback-source-contract.md`
- Both GitHub Actions workflows now run on this fix branch.

## Verification

On the immediately preceding implementation branch, both workflows ran against the same code and new tests:
- Primitive contract tests: **525 passed / 27 failed** (552 total).
- Visual parity regression tests: **525 passed / 27 failed** (552 total).
- Current-main baseline before this correction: **512 passed / 27 failed** (539 total).
- Failure-name comparison showed the same 27 pre-existing failures and no new failures.
- Both new alert/toast contract tests passed in both workflows.

This follow-up branch has its own CI runs configured. Record the exact branch-head result here before requesting review. Browser visual review at desktop and mobile widths remains required, especially checking all five overlay tiers and all three text formats.

## Review gate

1. Verify both GitHub Actions workflows on this branch.
2. Open the merged standalone library and compare alert/toast rails against split buttons and dropdown triggers at all five overlay tiers.
3. Verify primary/secondary palette switching, field-rest/inset-stroke treatment, and one-line/two-line/title-subtitle typography.
4. Check toast stacking, dismiss/action behavior and mobile overflow.
5. Keep the follow-up PR draft until visual verification is complete.
