# Quality and regression engineering

## Evidence categories
Report each independently:
- Source inspection: exact files and branch inspected.
- Static/source contract tests: assertions passed/failed.
- Runtime behavior: interactions actually exercised.
- Visual evidence: screenshots/rendered states inspected.
- Responsive evidence: viewport sizes and overflow checked.
- Accessibility evidence: semantics, keyboard, focus and assistive-technology checks.
- CI evidence: workflow and job status.
- Delivery evidence: branch, PR, review and merge state.

Never use tested as a vague substitute for these categories.

## Risk-based test selection
| Change | Minimum targeted checks |
|---|---|
| Token/global default | Token mapping, all consumers, all named tiers and pair variants |
| Shared split shell | Button, field, dropdown trigger, module header and any other consumers |
| Primitive variant | Default plus every supported variant and existing sibling variants |
| State/interaction | Rest, hover, active, focus, selected, disabled, keyboard and boundary states |
| Disclosure/module | Open/closed, transition, focus, body visibility, reduced motion, narrow width |
| Responsive CSS | Desktop, tablet if relevant, narrow mobile, long labels and overflow |
| Import/load order | Script/style parse, actual dependency order and no duplicate initialization |
| Catalog/CPL | Actual production export, direct import, taxonomy, representative specimen and explicit approval |
| Documentation only | Link/path consistency, factual source claims, formatting and applicable repository checks |

## Regression matrix
For shared components, construct a consumer matrix before editing. A change to a canonical token or split shell must test every direct consumer family, not only the component that prompted the change.

Record expected and observed behavior. A failing assertion must not be deleted or weakened simply to get a green run. First determine whether the assertion is stale, the implementation regressed, or the test encodes a disputed contract.

## Visual acceptance
For each changed component inspect:
- Geometry and proportions.
- Border/perimeter/divider ownership.
- Typography and alignment.
- Pair roles and contrast.
- State appearance.
- Focus and keyboard indication.
- Content density and long text.
- Responsive width and overflow.
- Motion and reduced-motion fallback.

A screenshot proves only the rendered state and viewport it shows.

## Accessibility acceptance
Verify:
- Correct native element and role.
- Accessible name and state.
- Keyboard reachability and activation.
- Predictable tab order.
- Visible focus.
- No color-only state communication.
- Touch target usability.
- Reduced-motion behavior.
- Error/help associations where relevant.

## Definition of Done
A task is complete only when:
1. Requested outcome is implemented or prototype is delivered.
2. Scope matches the request.
3. Canonical ownership and consumers are reconciled.
4. No unnecessary duplicate source was introduced.
5. Relevant tests are reported accurately.
6. Visual/responsive/accessibility evidence is reported where relevant.
7. Documentation and registries reflect changed contracts.
8. PR/base/branch status is verified.
9. Known failures and limitations are explicit.

A pre-existing failure is not proof of a regression. A passing test suite does not prove visual parity.
