> **Branch disposition (2026-12-27):** This branch is an audit scratchpad created before discovering the already-open comprehensive reconciliation PR [#276](https://github.com/ViewtubeConor/studiocontrols/pull/276). The Publisher-specific findings have been added to that existing PR's canonical `docs/BRANCH-RECONCILIATION-2026-12-26.md`. Do not open a second PR from this scratch branch or merge it into main. Keep it only as an audit artifact unless the owner explicitly asks to consolidate these draft files.

# Publisher and Full-Library Reconciliation Plan

Date: 2026-12-26  
Repository: ViewtubeConor/studiocontrols  
Target: `main`  
Working branch: `integrate/publisher-full-library-reconciliation-2026-12-26`  
Starting main commit: `9ea5bfe4f93f46d40a941c2cc2823908e1898ce0`

## Objective

Reconcile the five named Publisher/full-library branches into the current `main` without losing main's newer implementation or valuable behavior from earlier work. Use selective, evidence-based integration rather than wholesale merges of stale branch snapshots.

## Initial GitHub audit

All five requested refs exist. GitHub compare results against `main`:

| Branch | Ahead of main | Behind main | Initial interpretation |
|---|---:|---:|---|
| `feat/publish-bar-time-grid-and-top-layer-2026-12-24` | 0 | 333 | No unique commits; branch tip is an ancestor of main |
| `feature/studio-publish-bar` | 0 | 477 | No unique commits; branch tip is an ancestor of main |
| `fix/global-dropdown-layer-fallback-and-publisher-regressions-2026-12-24` | 0 | 33 | No unique commits; branch tip is an ancestor of main |
| `fix/publish-bar-three-day-shortcuts-2026-12-24` | 0 | 235 | No unique commits; branch tip is an ancestor of main |
| `integrate/full-library-tier-toolbox-publisher-vault-main-2026-12-24` | 14 | 149 | Contains 14 commits not reachable from main; net tree differs in four files |

The four Publisher-related branch tips are not merge candidates: each has zero commits ahead of main, and comparing each branch against its reported merge base returned `identical`. Their historical work is already reachable from main. This does not, by itself, prove every behavior survived later edits or reversions; verify current source and tests rather than merging these stale refs.

The full-library integration branch is the only one with unique commits. Its net difference from main is limited by GitHub's compare result to:
- `module-controls.css`
- `studio-controls.css`
- `tests/size-tier-contract.test.mjs`
- `tests/thumbnail-segmented-module.test.mjs`

The unique branch snapshot is substantially behind main. Do not merge its entire tree.

## Preservation rules

1. Treat current `main` as the preservation baseline.
2. Never force-push, reset, or directly modify `main` during reconciliation.
3. Do not merge the four ancestor-only branches; use them as provenance and behavior references.
4. Inspect each net difference from the 14-commit integration branch individually.
5. Keep main's current global tokens, size tiers, module behavior, responsive rules, and component contracts unless a tested, demonstrably superior correction is proven.
6. Preserve unique behavioral improvements with focused patches, not wholesale old-file replacement.
7. Keep source-branch and commit provenance in the conflict log.
8. Run relevant tests and the full available test/build commands before opening a PR.
9. Open one comprehensive PR from this working branch to `main`; do not merge it until CI and review are clean.

## Execution sequence

1. Inventory current main Publisher, dropdown, time-grid, calendar-shortcut, tier, Toolbox, and Vault implementations.
2. Verify that the four ancestor-only branches' behaviors are present in main; record any behavior that appears absent.
3. Review the four net-different files from the full-library integration branch, including complete diffs and dependent source/test contracts.
4. Decide each delta as preserve-main, selectively-port, or reject-as-regression.
5. Apply only approved focused changes on this branch, with tests first for behavior changes.
6. Run targeted tests, full tests, lint/type checks if configured, and production build.
7. Update the inventory, conflict log, and verification report.
8. Open one PR targeting `main`, then wait for CI/review before merge.

## Current status

- [x] Repository and all five branch refs located.
- [x] Main baseline identified.
- [x] Branch ancestry and ahead/behind counts recorded.
- [x] Dedicated reconciliation branch created from main.
- [ ] Current source/behavior inventory completed.
- [ ] Four net-different files fully reviewed and decisions recorded.
- [ ] Focused changes implemented and tested.
- [ ] Verification complete.
- [ ] Reconciliation PR opened.
- [ ] PR merged after approval and passing checks.
