# Publisher Reconciliation Conflict Log

Date: 2026-12-26  
Working branch: `integrate/publisher-full-library-reconciliation-2026-12-26`

## Decision log

| ID | Source | Area | Evidence | Decision | Reason |
|---|---|---|---|---|---|
| C-001 | Four Publisher-related branches | Branch ancestry | Each branch is 0 commits ahead of main; branch tip equals its merge base | Do not merge branch refs | Their commits are already reachable from main; merging stale snapshots adds no new commits |
| C-002 | Full-library integration branch | Whole-tree merge | 14 commits ahead, 149 behind; net diff touches four files | Reject wholesale merge | Old branch snapshot risks reverting newer main behavior |
| C-003 | Full-library integration branch | `module-controls.css` | Older snapshot lacks shared disclosure rules present in main; textarea inset differs | Preserve main pending targeted validation | Do not regress shared module behavior to port one spacing change |
| C-004 | Full-library integration branch | `studio-controls.css` | Older snapshot changes/removes shared module, icon, slider, and responsive rules | Preserve main pending targeted validation | Broad global CSS changes have cross-library impact |
| C-005 | Full-library integration branch | `tests/size-tier-contract.test.mjs` | Assertion changed from broad variable-based text-stroke check to exact `*.2 currentColor` check | Review contract before porting | A narrower test is not automatically a better or more accurate contract |
| C-006 | Full-library integration branch | `tests/thumbnail-segmented-module.test.mjs` | Dropdown placement expectation changes to bottom + 4px | Verify actual menu geometry before porting | The test should describe the intended and current layout, not force an older implementation |

## Required follow-up

For every code delta eventually accepted or rejected, add:
- Exact source branch and commit SHA.
- File and component/rule name.
- User-visible behavior affected.
- Test added or updated.
- Reason for the decision.
- Verification result.

No production code has been changed as part of this initial audit. The working branch currently contains reconciliation documentation only.
