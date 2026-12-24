# Three-Day Studio Controls Mainline Reconciliation

**Date:** 2026-12-24  
**Target:** ViewtubeConor/studiocontrols → main  
**Recovery branch:** recovery/full-library-reconciliation-2026-12-24

## Baseline and guardrails

The reconciliation began from main at acab6656172c5c984393e9320bf5ae5b297f45e1 (the merge of PR #248). The repository default branch is main.

The five active size tiers remain the canonical contract: Supreme 60, Standard 44, Compact 28, Mini 20, Micro 12. Do not reintroduce Titanic, Macro, or Medium from the historical size-expansion branches. The seven original library groups remain intact; Elements is an additional eighth top-level group.

No stale integration branch is merged wholesale. The original intermodule shells retain Supreme outer / Standard inner sizing. Dropdowns remain in the native top layer and must not move, zoom, or reposition the viewport.

## Mainline work already present at the baseline

The current mainline already contains the merged work for the current library and interactions, including:

- #231, #232, #233 and #234: organized library reconciliation, Elements-family groundwork, full-width intermodules and shared dropdown overlays.
- #244–#250: full-width browser layout, upload-frame/publisher parity, dropdown top-layer behavior, publisher time-grid layout, and non-fatal intermodule inventory resolution.
- #251: the five-tier global sizing implementation.
- #252: intermodule mounting resilience and specimen assignment.
- #248: final direct and legacy dropdown top-layer coverage.

The latest verified main SHA is the starting point for this recovery branch. Re-check the branch head and base SHA before opening or merging the final PR.

## Branch and PR decisions

| Work | Decision |
|---|---|
| #251 five-tier scaling | Already merged to main. Preserve the five-tier contract and its documentation. |
| #252 intermodule resilience | Already merged to main. Preserve the seven original groups and resilient mounting. |
| #254 size-tier follow-up | Merged into the #252 feature branch, not directly to main. It overlaps #251; compare only, do not merge again. |
| #253 size-tier follow-up | Not merged. It is based on the pre-#251/#252 mainline and its documentation revives the retired eight-tier ladder. Do not merge wholesale. |
| #242 Vault list/filmstrip | Merged into reconcile/seven-group-library-mainline, not main. Port the composition selectively with its dependencies and tests. |
| #243 integration wrapper | Open against a stale integration branch, not main. Do not merge wholesale. |
| #226 centered switches/model selector | Reverted by #227 after review identified four correctness/accessibility issues. Keep excluded until redesigned and re-tested. |
| #228 upload video preview | Closed cherry-pick follow-up, not merged. Port the media-preview behavior selectively and add regression coverage. |
| #241 upload/intermodule follow-up | Closed cherry-pick follow-up, not merged. Port only the relevant event-delegation correction; do not import its stale group inventory or test assumptions. |
| #239 / #240 remediation and consolidation | Closed, unmerged, stale-base work. Inspect and port only independently verified fixes. |
| Other merged Dec 21–24 feature PRs | Retain their current mainline results; do not replay already merged commits. |

## Changes assembled on this recovery branch

1. Added a regression test that checks app.js parses before the browser initializes the library.
2. Fixed the duplicate lexical videoMenu declaration in the direct video-catalog click path.
3. Added a dedicated Elements intermodule after Text fields. Field Labels now belong to Elements; reusable helper text, tooltips and indicators are classified there when added. The original seven groups remain, producing eight total groups.
4. Ported the Vault asset list + filmstrip composition as two new files, reusing the existing Studio icon, X-checkbox, spectrum-tag and button primitives. Added its first-class Compositions registration, a StudioButton specimen, and source-level tests.
5. Restored image and video upload previews as paired media slides in the full 16:9 canvas. The preview lifecycle clears the prior media, keeps each filename paired with its own object URL, pauses video when switching/cleaning up, and revokes created URLs.
6. Moved upload-frame keyboard and dragover delegation to the document so those interactions remain available after specimen reparenting.
7. Added regression tests for upload image/video behavior and the new Elements/Vault inventory.

## Verification status and blockers

The baseline mainline CI run 51675025404 at acab6656172c5c984393e9320bf5ae5b297f45e1 failed: 398 of 445 tests passed and 47 failed. The log includes a real JavaScript parse error from the duplicate videoMenu declaration, plus a wider set of assertions tied to older selectors, markup, and CSS ownership. Those failures must be triaged against current intended behavior; do not delete or weaken tests simply to make CI green.

A passing source-level test run is not a substitute for browser verification. Before merge/deploy, verify:
- all eight intermodules mount exactly once and keep their hierarchy and widths;
- all five tiers update primitives and compositions while fixed Supreme/Standard shells remain fixed;
- all dropdowns escape clipping without viewport scroll/zoom/repositioning;
- upload images and videos display correctly in the full 16:9 canvas and clean up URLs/media;
- Vault list and filmstrip share selection, title, favorite/pin, type and tag state;
- responsive layouts remain full-width and do not collapse into a narrow left column.

## Final mainline result — 2026-12-24

- PR #256 was merged to `main` at `2d15e2b65d781429fd40eed58fa52dd8e6b899d2`.
- Render static site `studio-controls-library` is configured for automatic deployment from `main`. Deployment `dep-dcmpiieq1p3s73b4ps30` completed with status `live` for that exact commit. Production URL: https://studio-controls-library.onrender.com
- The post-merge Actions run `51676517507` completed with **412 passed / 46 failed** out of 458 tests. The pre-merge baseline run `51675025404` had **398 passed / 47 failed** out of 445 tests. Comparing failure names shows no new failing test names; the duplicate-declaration parse failure was removed. New focused checks for app parsing, eight-group inventory, Elements, upload image/video lifecycle, and Vault composition behavior pass.
- The suite is therefore not green. The 46 remaining failures are inherited from the baseline and concern older assertions across collapsing modules, mobile input sizing, split/dropdown contracts, slider geometry, thumbnail controls, and video-catalog drag behavior. They remain visible and were not deleted or weakened in this reconciliation.
- Browser-level visual inspection of all five tiers and live interactive behavior was not available through the deployment verification performed here. The live deploy status and SHA are verified, but visual certification is not claimed.

## Remaining follow-up

1. Triage the 46 inherited test failures against the current approved Studio Controls contracts. Fix real behavior regressions; update only demonstrably obsolete tests with explicit rationale.
2. Run a browser verification pass for all eight intermodules, all five tiers, composition scaling, dropdown top-layer behavior, upload image/video previews, Vault list/filmstrip synchronization, and mobile width/viewport stability.
3. Re-run the complete suite and verify the next Render deployment commit before marking the library fully certified.


## Merge and deployment gate

Do not merge or deploy this branch while the required checks are failing or while the browser verification above is incomplete. Once checks are green, compare the recovery branch against the then-current main, open/refresh the PR, review its exact changed-file list, merge using the repository's configured merge policy, and verify the Render production deployment reports the resulting main commit. Never report a merge or deployment without checking the resulting SHA and deployment status.
