# Source audit and consistency procedure

Use this procedure for an audit or before a risky consolidation. It is an evidence-gathering workflow, not permission to rewrite the repository.

## Audit contract

- Audit the requested branch and record its commit SHA.
- Read the current owner files before interpreting search results.
- Separate confirmed facts, likely candidates and unknowns.
- A repeated string is not proof of duplicated responsibility.
- Do not edit production source during a read-only audit.
- Record the search scope and any exclusions so another agent can reproduce the result.

## Audit sequence

### 1. Establish repository shape

Inspect README.md, index.html, tokens.css, studio-controls.css, family CSS/JS, tests/, docs/ and package.json. Confirm the actual entry point, script/load order, test command, default branch and current PR changes. Treat documentation maps as navigation, not source authority.

### 2. Token and default inventory

Search for declarations and uses of shared values:
- CSS custom properties and repeated literal values.
- Tier/size names and dimensions.
- Palette and primary/secondary pair mappings.
- Typography, spacing, border, radius and focus defaults.
- JS/TS constants that mirror CSS tokens.

For each candidate, capture definition location, consumers, cascade position and whether the difference is intentional. Distinguish a repeated value from a shared semantic contract.

### 3. CSS ownership and cascade

For each target selector:
1. Find every definition, modifier, pseudo-state and media-query override.
2. Record source order and import/link order.
3. Inspect specificity and custom-property dependencies.
4. Identify which file owns the component contract.
5. Compare computed behavior only when a browser is available.

Classify repeated declarations as canonical, intentional variant, responsive override, state override, legacy residue or unresolved. Never delete on text similarity alone.

### 4. Imports and runtime loading

Trace HTML script/link order and JS module imports. Identify:
- Duplicate imports or script inclusion.
- Consumers of shared modules.
- Import cycles or dependency direction reversals.
- Stale paths and unused exports.
- Production-to-prototype dependencies.

Use the repository's existing tooling first. If no graph tool exists, a bounded text search and manual trace are preferable to adding a dependency solely for an audit.

### 5. Behavior and configuration

Search for duplicated event listeners, state transitions, resolvers, default objects, configuration maps and accessibility behavior. Compare lifecycle, inputs, outputs, error behavior and keyboard semantics before proposing unification.

### 6. Documentation consistency

Compare README, source registry, skill maps, specimens and tests against current source. Mark drift with the verified branch/SHA and owner. Do not silently resolve a source conflict through documentation.

### 7. Findings and disposition

For every finding record:
- ID and severity.
- Evidence: file, symbol/selector, line or search result.
- Classification: confirmed duplicate / intentional specialization / stale / potential / unresolved.
- Consumers and blast radius.
- Recommended owner and smallest safe next step.
- Verification required and confidence.

Use severity:
- Critical: breaks a protected contract, runtime loading or broad shared behavior.
- High: likely regression across a component family or shared source.
- Medium: maintainability/documentation drift with bounded impact.
- Low: isolated cleanup or naming inconsistency.

## Safe search examples

Run from repository root; adapt paths to the actual tree.

```sh
# Locate token and tier definitions
rg -n --glob '*.{css,js,mjs,ts,tsx,html,md}' -- '--sc-|--.*(size|tier|radius|stroke)|Supreme|Standard|Compact|Mini|Micro'

# Find selector ownership and repeated selector blocks
rg -n --glob '*.css' '^\s*[^@/].*\{'

# Trace script and stylesheet entry order
rg -n --glob '*.html' '<script|<link'

# Trace imports and likely consumers
rg -n --glob '*.{js,mjs,ts,tsx}' '^(import|export)|addEventListener'

# Run the repository's declared tests (inspect package.json first)
node --test tests/*.test.mjs
```

These searches produce leads, not automatic duplicate verdicts. Do not add a linter, dependency or script unless the audit demonstrates a repeatable gap and the user authorizes the scope.

## Exit criteria

An audit is complete when scope, commit, findings, classifications, consumers, confidence and recommended next actions are recorded. A source audit does not imply behavior, visual, responsive or accessibility certification.
