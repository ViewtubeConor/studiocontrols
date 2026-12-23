# CSS audit and change control

## Before editing
1. Fetch the current target branch and inspect the exact file.
2. Read the complete selector block and nearby rules, not just the matching declaration.
3. Search all selector, custom-property and class consumers.
4. Read index.html stylesheet order and relevant media queries.
5. Identify cascade layers: base, component, state, responsive, motion and late refinement.
6. Determine the computed behavior that must remain.
7. Record canonical owner, intentional exceptions and affected families.

## Selector ownership audit
For each changed selector, record:
- Definition count and source locations.
- Which component/family owns it.
- Whether multiple declarations are intentional cascade layers.
- Which selectors override it later.
- Whether the selector is too broad or too specific.
- Whether it can inherit a canonical token or shared rule.
- Tests and rendered consumers.

Repeated declarations are not automatically duplicates. Two rules may apply at different breakpoints or states. A selector count audit is a lead, not a deletion instruction.

## Custom-property audit
For each token:
- Definition and fallback.
- Scope and inheritance.
- Consumers.
- Tier/pair mappings.
- Runtime mutation or user setting source.
- Whether a family exception shadows it.
- Whether the token is truly shared or has become a misleading global abstraction.

Do not introduce a new token when an existing canonical token already owns the same concept. Do not reuse a token for a different semantic purpose merely because the values happen to match.

## Minimal change protocol
- Change the narrowest canonical owner.
- Prefer deleting redundant code to adding compensating overrides, but only after proof.
- Avoid !important unless the existing contract and cascade require it.
- Do not reformat unrelated files.
- Do not replace a file with a reconstructed copy.
- Preserve selector ordering where order is part of the contract.
- Keep family exceptions local and documented.

## Impact matrix
For each shared change list:
- Direct consumers.
- Indirect consumers.
- Affected states.
- Affected tiers.
- Affected breakpoints.
- Affected interactions.
- Regression tests.
- Visual checks.

## CSS verification
Run the narrowest relevant tests first, then the complete suite. Inspect browser computed styles and screenshots for changed geometry when browser tooling is available. Compare at least the affected standard viewport and narrow mobile viewport. If visual tooling is unavailable, say so; do not imply visual verification from source inspection.

## Rollback discipline
Keep each change scoped and reviewable. If a shared-source change breaks multiple families, revert or isolate that change rather than layering family-specific patches over a broken foundation.
