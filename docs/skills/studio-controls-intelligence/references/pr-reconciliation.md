# Pull-request reconciliation and change preservation

Use when a repository has multiple open PRs, stale branches, overlapping files, superseded attempts, or work that must be carried forward without losing accepted changes.

This is a decision workflow, not a blanket instruction to merge, close, rebase or port every PR. The user's explicit branch and merge constraints remain authoritative.

## 1. Establish the authoritative baseline

1. Query the repository's actual default branch; do not infer it from a familiar name.
2. Record the current default-branch commit SHA.
3. Verify whether the task's previous PR is open, closed, merged or draft.
4. If merged, confirm the merge commit is contained in the current default branch.
5. Treat current default-branch source as the implementation authority, not a stale PR base or prior conversation summary.

## 2. Inventory active work

For each relevant open PR, collect:
- PR number, title, state, draft/review status and author.
- Base branch and exact base SHA.
- Head branch and exact head SHA.
- Mergeability indicator, CI state and review state.
- Complete changed-file list.
- Diff/patch for relevant files.
- Whether the PR's purpose is still current.

Do not use a partial recent-PR list as proof that no other PRs exist. State the inventory scope and pagination/limit when relevant.

## 3. Measure divergence against today's base

For each head, compare the current default branch to the PR head. Record:
- ahead/behind counts and compare status.
- Changed paths relative to the current base.
- Whether the old base is an ancestor of current default branch.
- Conflicts or same-file overlap with other PRs.

A PR based on an old commit is not automatically obsolete. A PR marked mergeable is not automatically safe. A PR marked unmergeable is not automatically worthless. Treat all three as signals requiring diff inspection.

## 4. Build an overlap and dependency map

Group PRs by shared paths and shared behavior, not only by title:
- Same file, disjoint hunks: possible independent changes; inspect surrounding current source and tests.
- Same selectors/functions/tests: likely semantic overlap; reconcile behavior before porting.
- One PR depends on another: verify commit ancestry and whether the dependency is already in current base.
- New files plus entry-point changes: inspect registration/load order and collisions with current architecture.
- Tests that assert different contracts: resolve the contract first; do not make tests pass by deleting assertions.

## 5. Classify every PR

Use one disposition:
- **Keep as-is:** current base and diff remain compatible; verify CI and review gates.
- **Rebase candidate:** intended change remains valid but branch needs current base; rebase only with user authorization and after inspecting conflicts.
- **Selective port:** preserve a subset of commits/hunks on a new branch from current base; document included and excluded work.
- **Superseded:** current main already contains the intended behavior or a newer accepted implementation replaces it.
- **Blocked:** unresolved contract, failing tests, visual evidence missing, or dependency unclear.
- **Close candidate:** no longer needed or fully superseded; do not close without user authorization unless explicitly requested.

Never merge, close, force-push, retarget, or rewrite a user's PR as an assumed cleanup step.

## 6. Preserve work safely

Before porting:
1. Read current target files on current base.
2. Read the full relevant PR patch and tests.
3. Map each intended behavior to the current implementation.
4. Identify already-present, conflicting, missing and obsolete hunks.
5. Port the smallest behavior-complete unit; do not copy whole stale files.
6. Preserve useful tests and reconcile their expected contract.
7. Record source PR, original commit, target commit, included and excluded hunks and rationale.
8. Use a new branch from the verified current default tip when the user requests isolated work.

Do not cherry-pick an entire old PR solely because its title matches the current request. Do not transplant stale CSS bundles or generated files over newer main work.

## 7. Verification gates

- Inspect the final diff against current base, not just the source PR diff.
- Run focused tests and the repository test suite when feasible.
- Check whether overlapping PR tests now assert the same contract.
- Verify imports, script/link load order and consumer behavior.
- For UI work, require actual browser/screenshot interaction review when the change is visual; static assertions alone are not visual proof.
- Verify CI on the new head and report pending/unavailable accurately.
- Recheck PR base/head/status after creation or updates.

## 8. Reconciliation record

For each PR, preserve its disposition, evidence, risk, next action and authorization boundary. For selective ports, include a source-to-target mapping. Record unresolved work so future agents do not repeat the same investigation.

## Stop conditions

Stop and ask for direction when:
- Two active PRs encode incompatible user-facing contracts.
- The correct behavior cannot be inferred from current source or explicit user instruction.
- A port would overwrite unrelated accepted work.
- The requested action would merge/close/rewrite a PR but authorization is not explicit.
- The current default branch or merge ancestry cannot be verified.
