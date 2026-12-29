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

Current follow-up branch head `deca566d39e2deaf66e2f5e96434c4d172c1ee89`:
- Primitive contract tests: **540 passed / 29 failed** (569 total).
- Visual parity regression tests: **540 passed / 29 failed** (569 total).
- Current-main baseline at `97940a3333deb797c16553d1c53a50115b562290`: **538 passed / 29 failed** (567 total).
- Exact failure-name comparison: the same 29 pre-existing failures; no new failures.
- Both alert/toast contract tests pass in both workflows.
- The ten original overlay contract tests also pass.
- Both workflow failures are the repository's existing baseline failures, not alert/toast regressions.

Browser visual review at desktop and mobile widths remains required, especially checking all five overlay tiers and all three text formats.

## Review gate

1. Verify both GitHub Actions workflows on this branch.
2. Open the merged standalone library and compare alert/toast rails against split buttons and dropdown triggers at all five overlay tiers.
3. Verify primary/secondary palette switching, field-rest/inset-stroke treatment, and one-line/two-line/title-subtitle typography.
4. Check toast stacking, dismiss/action behavior and mobile overflow.
5. Keep the follow-up PR draft until visual verification is complete.

## Alerts & Toasts follow-up — 2026-12-28

The follow-up in PR #331 restores the source tone palette while preserving canonical geometry:
- Info cyan `#36e0f6`, success green `#3fee56`, warning yellow `#ffda47`, danger red `#fa618a`.
- Full tone on the left icon rail; centre copy uses the source's lighter 80% white / 20% tone blend.
- Right dismiss rail inherits the global secondary pair fill and canonical end-rail track.
- Split shell remains the sole owner of control height, rail width, icon size/centering, border and radius. No overlay-specific rail or SVG geometry.
- Alerts expose `data-text-base` and `data-text-subtitle` to the existing global text-format updater. One-line contains title only; two-line and title-subtitle contain both title and message. Newly pushed toasts read the current global format selector.
- Alert centre face is transparent over the lighter tone copy; it no longer uses the editable field fill/inset treatment.

The regression tests assert all four source tone colors, lighter copy blend, shared split-shell geometry, global icon sizing, end-rail inheritance, and global text-format propagation. Fresh CI and browser review are tracked in PR #331.


## Modal composition + AM/PM rail correction — 2026-12-29

**Branch:** `fix/modal-top-split-ampm-rail-2026-12-29`

### Modal and drawer

- Rebuilt both dialog shells as `.sc-module.sc-overlay-dialog` compositions.
- Reused the canonical `.sc-module-head` top-split shell, with title restricted to the main grid column and a single canonical end close rail.
- Reused `.sc-module-body` for content and `.sc-module-foot` for footer structure.
- Footer actions now require `StudioButton.create()`; no flat-button fallback remains.
- Default action tier is Medium for Standard/Supreme compositions and Compact for all other tiers. `actions[].size` is the explicit per-action override.
- Expanded overlay tier support and the standalone reference specimen to all eight global tiers; the specimen now loads `studio-button.js` before the overlay runtime.

### AM/PM rail

- Default rail class is now only `.sc-ampm-toggle-rail`.
- Option buttons no longer inherit `.sc-side-action`.
- Explicitly suppress inline borders on the rail and its options, including compatibility selectors for legacy word/split rail classes. The internal AM/PM horizontal divider remains.

### Regression coverage

- Added assertions for the eight-tier allowlist, canonical module composition, Studio Split Button actions, action sizing override, AM/PM class ownership and inline-border suppression.
- Updated source contracts and reference specimen tier controls.

### Verification status

Automated tests and browser visual verification must be confirmed from the pull request checks and preview before merge. In particular, inspect the modal at all eight tiers, confirm title/close-rail separation, and verify that AM/PM has only one outer perimeter and one internal divider.
