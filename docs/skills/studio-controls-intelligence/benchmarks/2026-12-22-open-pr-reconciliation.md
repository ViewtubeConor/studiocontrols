# Benchmark 8 — Reconcile the live open-PR set

- Snapshot date: 2026-12-22
- Repository: ViewtubeConor/studiocontrols
- Verified default branch: main
- Verified main commit: 26a352eb780457fe80c7c42f90864e98a1174fd6
- Source of baseline: PR #200 merge commit; compare main against that commit returned identical (0 ahead / 0 behind).
- Scope: six open PRs returned by the recent-PR query; not a claim that this was every PR in the repository.

## Inventory and comparison

All six heads were compared against current main. Every comparison returned diverged; their original base SHAs predate current main.

| PR | Purpose | Head ahead / behind main | Changed paths | Reconciliation signal |
|---|---|---:|---|---|
| #199 | Seven-group library organization | 29 / 44 | index.html; library-groups.css; library-groups.js; tests/library-groups.test.mjs | New grouping files are mostly isolated, but entry-point edits target stale index.html. Requires current-main source/selector/26-specimen reconciliation before any port. Draft explicitly awaits visual review. |
| #144 | Slider reset animation test/behavior | 3 / 426 | slider-controls.js; tests/slider-double-reset-variant.test.mjs | Shares slider-controls.js with #142. Must reconcile behavior and tests rather than stack blindly. |
| #142 | Studio slider family | 28 / 516 | docs/slider-family.md; slider-controls.js; studio-controls.css; tests/slider-controls.test.mjs; tokens.css | Broad stale slider-family patch; overlaps #144 in slider-controls.js and #129 in studio-controls.css plus slider tests. Requires selective behavior-level port, not whole-file replacement. |
| #129 | Slider number typography/focus | 2 / 460 | studio-controls.css; tests/slider-controls.test.mjs | Same CSS and slider-test paths as #142; inspect current canonical number tokens/typography before deciding if already present or still missing. |
| #71 | Binary controls parity | 1 / 759 | binary-controls.js; studio-controls.css; tests/binary-controls.test.mjs | Shares studio-controls.css with #42, #129 and #142, but binary-controls.js is a separate family owner. One patch excerpt showed suspicious literal escaped newline text in a test assertion; validate source/test syntax before any port. |
| #42 | Split input label stacking assertion | 3 / 876 | studio-controls.css; tests/primitive-contract.test.mjs | Small z-index change overlaps the shared stylesheet with several PRs. Its focused selector contract may be independently useful, but inspect current main and test before porting. |

## Overlap graph

- **Slider cluster:** #142 ↔ #144 share slider-controls.js; #142 ↔ #129 share studio-controls.css and tests/slider-controls.test.mjs.
- **Shared stylesheet cluster:** #71, #42, #129 and #142 all modify studio-controls.css. Their selectors/behavior differ, so same-file overlap is a review trigger, not proof of semantic conflict.
- **Library organization:** #199 changes index.html and adds dedicated grouping assets/tests. It does not share changed paths with the slider/binary PRs in this snapshot, but its index.html is 44 commits behind current main and must be revalidated.
- All six branches are substantially behind current main; the ahead/behind figures are against the verified current base, not their original PR bases.

## Safe dispositions

- #199: **blocked pending current-main reconciliation and browser review**. Preserve as a design task; do not merge or port the stale index.html patch wholesale.
- #144 and #142: **coupled slider reconciliation**. Compare current slider behavior to each desired behavior, then selectively port only missing, compatible behavior and tests.
- #129: **candidate for superseded or selective port** after checking whether its typography contract is already present on main.
- #71: **binary-family review candidate**. Inspect current binary controls and validate the suspicious test patch before any port.
- #42: **small focused review candidate**. Confirm the z-index layering and test remain necessary on current main.
- No PR was merged, closed, rebased, force-pushed or modified as part of this benchmark.

## Evidence limits

This is a GitHub metadata, changed-path and patch review benchmark. It did not fetch every complete current source file or execute tests/browser checks for all six PRs. It therefore establishes the overlap map and safe next steps, not final code correctness or readiness to merge.

## Score

**2 / 2 for inventory, divergence and overlap mapping.** The workflow records the actual default SHA, current PR heads, comparison results and changed paths; it does not overclaim that a PR is safe to merge. Source-level and visual dispositions remain provisional until each candidate is inspected against current main.
