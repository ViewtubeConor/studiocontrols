# Publisher Main Merge Verification

Date: 2026-12-26  
Target branch: `main`  
Working branch: `integrate/publisher-full-library-reconciliation-2026-12-26`

## Pre-merge requirements

- [ ] Confirm main has not advanced unexpectedly; refresh base SHA.
- [ ] Confirm all four ancestor-only branch behaviors against current main source and tests.
- [ ] Review all four net-different files from the 14-commit integration branch.
- [ ] Confirm no older global CSS or component implementation overwrites main.
- [ ] Confirm Publisher Bar has one canonical implementation and no competing duplicate.
- [ ] Verify time-grid and three-day shortcut interactions.
- [ ] Verify dropdown top-layer, fallback, clipping, and viewport positioning.
- [ ] Verify all five global size tiers, including nested Toolbox scaling.
- [ ] Verify Vault behavior and registrations.
- [ ] Verify exports and catalog/library registrations.
- [ ] Run targeted tests for every changed behavior.
- [ ] Run the complete test suite.
- [ ] Run lint/type checks where configured.
- [ ] Run the production build.
- [ ] Review responsive screenshots at mobile and desktop widths.
- [ ] Confirm no deleted tests, untracked implementation files, or unintended file removals.
- [ ] Update the feature inventory and conflict log with evidence.
- [ ] Open one PR from the reconciliation branch to main.
- [ ] Confirm PR checks pass and review feedback is resolved.
- [ ] Merge only after explicit verification of the final PR state.

## Merge safety

Do not force-push main. Do not merge the old source branches directly. Do not treat branch ancestry as proof that current behavior is correct. Keep all original branches available until the reconciliation PR is merged and the resulting main build is verified.

## Verification results

Not yet run. This document is a checklist, not a claim of passing tests or successful merge.
