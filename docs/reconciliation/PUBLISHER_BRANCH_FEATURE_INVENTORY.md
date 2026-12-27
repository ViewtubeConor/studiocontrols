# Publisher Branch Feature Inventory

Date: 2026-12-26  
Repository: ViewtubeConor/studiocontrols  
Main baseline: `9ea5bfe4f93f46d40a941c2cc2823908e1898ce0`

## Branch inventory

| Branch | Ahead | Behind | Merge-base | Finding |
|---|---:|---:|---|---|
| `feat/publish-bar-time-grid-and-top-layer-2026-12-24` | 0 | 333 | `d3fc516ddb95ff000b78ef7823818941e42ff95e` | Tip equals merge-base; no branch-only commits |
| `feature/studio-publish-bar` | 0 | 477 | `4290ee715c0997c7dfe06b35913d214851b1e35a` | Tip equals merge-base; no branch-only commits |
| `fix/global-dropdown-layer-fallback-and-publisher-regressions-2026-12-24` | 0 | 33 | `08ab19ec6a8cac6d818925ba3bd8d997f93dbcc8` | Tip equals merge-base; no branch-only commits |
| `fix/publish-bar-three-day-shortcuts-2026-12-24` | 0 | 235 | `e29a62c3b05c1443989599af5d7f1d877d11dd88` | Tip equals merge-base; no branch-only commits |
| `integrate/full-library-tier-toolbox-publisher-vault-main-2026-12-24` | 14 | 149 | `4b75c2e9eb9879f8fdd6498f4b238898f1587cb9` | 14 branch-only commits; four net-different files |

## Feature families to verify in current main

These are verification targets inferred from the branch names and the reconciliation request. They are not claims that a missing implementation has already been found.

- Publisher Bar canonical composition and layout.
- Publisher time grid and top-layer rendering.
- Global dropdown stacking, overflow, positioning, and fallback behavior.
- Three-day calendar shortcuts and date-range calculations.
- Five global size tiers and nested Toolbox scaling.
- Vault integration and existing Vault behavior.
- Component exports, library/catalog registration, and responsive layouts.

For each target, record the current source file(s), component/export names, associated tests, observed behavior, and any gap before changing code.

## Net differences in the full-library integration branch

The branch's 14 unique commits produce these four file-level differences against main:

| File | Main lines | Integration lines | Review focus |
|---|---:|---:|---|
| `module-controls.css` | 870 | 841 | Module body inset and thumbnail/textarea spacing; main has shared disclosure rules absent from the older snapshot |
| `studio-controls.css` | 2550 | 2500 | Global icon sizing, module-body typography/stroke, mobile breakpoints, slider track/handle geometry, and other shared rules |
| `tests/size-tier-contract.test.mjs` | 119 | 119 | Text-stroke contract assertion changed |
| `tests/thumbnail-segmented-module.test.mjs` | 279 | 279 | Thumbnail tag dropdown placement assertion changed |

### Initial delta observations

- The integration snapshot changes the textarea inset from a font-size-relative formula to a height-relative formula.
- Its `studio-controls.css` snapshot removes or changes several main rules, including shared module body and collapsing behavior, icon sizing, slider sizing, and responsive rules. These require full contextual review; do not copy the older file wholesale.
- The size-tier test changes its text-stroke assertion from a broad variable-based match to an exact `*.2 currentColor` expression.
- The thumbnail test changes the tag dropdown placement assertion to `bottom:calc(100% + 4px)`.

No one-line or substring-only comparison is sufficient to approve these changes. Inspect complete rule context and verify the current implementation in the browser/test suite.

## Acceptance record

Update this file with exact current source paths, component names, test names, behavior evidence, and disposition for each feature family. Mark a feature as recovered only after verifying the actual implementation, not merely because its branch commit is reachable from main.
