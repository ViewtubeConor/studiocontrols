# Studio Controls Verification Gates

**Purpose:** Define observable acceptance checks for design-system changes.
**Authority:** Verification policy. The owning source and specialist reference define the exact expected behavior.

## 1. Evidence is not interchangeable

Report each category independently:

| Evidence | What it proves | What it does not prove |
|---|---|---|
| Source inspection | The inspected branch contains the described code or contract | That it runs or renders correctly |
| Static/source checks | The tested structural or textual condition holds | Correct runtime behavior or visual quality |
| Automated tests | The assertions in those tests passed | Untested cases, visual parity, or accessibility |
| Runtime interaction | The exercised action produced the observed result | Every state, device, or consumer works |
| Visual inspection | The inspected rendering matches the stated comparison at that viewport/state | Other states, breakpoints, or accessibility |
| Responsive inspection | The inspected viewport/content combinations behave as observed | All possible content lengths or devices |
| Accessibility inspection | The named keyboard/semantic/assistive checks were performed | Full conformance beyond the checks actually run |
| CI | The named workflow/jobs completed with the reported result | Manual or visual checks not included in CI |
| Delivery status | The branch/PR/review/merge state at the time checked | Future status or unobserved approvals |

Never compress these into the unqualified statement "tested."

## 2. Gate 1 — Contract and ownership

Before editing, confirm:
- [ ] The requested outcome and scope are explicit.
- [ ] The design is classified using the decision tree.
- [ ] Existing designs and variants were searched.
- [ ] The canonical source owner is identified.
- [ ] Parent, child, family, and consumer relationships are mapped.
- [ ] Global defaults and relevant specialist rules are consulted.
- [ ] Existing exceptions are checked before adding another.
- [ ] Protected behavior and out-of-scope files are recorded.

**Fail condition:** Ownership or authority is unknown, or canonical sources conflict. Stop the affected change and resolve the conflict first.

## 3. Gate 2 — Geometry and visual system

Check only the properties relevant to the change, but do not omit any property the change can affect:

- [ ] Correct canonical tier and supported-tier constraints.
- [ ] Height, width, aspect ratio, and responsive sizing.
- [ ] Border/stroke thickness and perimeter continuity.
- [ ] Divider/seam placement and single ownership.
- [ ] Split-rail proportions and inner-square requirements where applicable.
- [ ] Radius, alignment, spacing, and text/icon positioning.
- [ ] Pair A/Primary and Pair B/Secondary roles.
- [ ] Surface and menu layering/background behavior.
- [ ] Typography, weight, size, and text-format behavior.
- [ ] No unintended clipping, overflow, layout shift, or scroll twitch.

Do not transcribe global metric values into a family or composition guide. Verify them against `tokens.css` and the Global Source of Truth.

## 4. Gate 3 — Behavior and state

For each supported interaction, verify the relevant states:
- Rest.
- Hover.
- Focus-visible.
- Pressed/active.
- Selected/unselected.
- Disabled.
- Expanded/collapsed.
- Loading, error, and success where supported.
- Boundary and empty states.
- Keyboard activation and dismissal.
- Focus entry, movement, and restoration.
- Touch interaction where applicable.

Do not add a visual state without defining its behavior and accessible meaning. Do not claim unsupported states are implemented.

## 5. Gate 4 — Composition and scaling

For a scalable composition, verify:

- [ ] Composition reference tier is explicitly declared and represents the structure's identity.
- [ ] Reference tier is not inferred from the largest child.
- [ ] Every child retains its immutable original tier.
- [ ] Each child/property declares follow-base, preserve-ratio, or fixed/property-scoped behavior.
- [ ] All proportional calculations use original child metrics and the composition reference tier.
- [ ] No calculation uses a previously resolved tier or cumulative scaling.
- [ ] Resolved sizes snap only to canonical tiers through the canonical resolver.
- [ ] Composition-owned layout/reflow is separate from child-owned control geometry.
- [ ] Fixed-size exceptions are explicit and property-scoped.
- [ ] All eight canonical tiers are exercised where the composition supports them.
- [ ] Returning to the reference tier restores original child metrics exactly.

A composition with no scaling policy must not receive an invented one merely to complete the checklist.

## 6. Gate 5 — Responsive and content resilience

Check representative cases:
- Wide desktop.
- Intermediate/tablet width when relevant.
- Narrow mobile.
- Long labels and translated/expanded text.
- Empty and dense content.
- Minimum/maximum supported values.
- Open menus, dialogs, and overlays near viewport edges.
- Scrollable containers and nested compositions.

Record actual viewport dimensions and content cases. Do not claim universal responsiveness from a single screenshot.

## 7. Gate 6 — Accessibility

Verify the applicable items:
- [ ] Correct native HTML element or ARIA role.
- [ ] Accessible name and description.
- [ ] Keyboard reachability and expected activation.
- [ ] Logical tab order.
- [ ] Visible focus indicator.
- [ ] State is not conveyed by color alone.
- [ ] Contrast is adequate for text, borders, focus, and meaningful icons.
- [ ] Disabled state is semantically and behaviorally disabled.
- [ ] Touch targets are usable.
- [ ] Reduced-motion preference is respected.
- [ ] Error/help text is programmatically associated where relevant.

If assistive-technology testing was not performed, say so. Do not claim WCAG conformance from a partial checklist.

## 8. Gate 7 — Regression and source integrity

Before completion:
- [ ] Every direct consumer of the changed source is identified.
- [ ] Relevant indirect consumers are sampled or covered by integration checks.
- [ ] Existing APIs, initialization order, and load order remain valid.
- [ ] No duplicate token, factory, geometry, or behavior owner was introduced.
- [ ] No unrelated selectors or broad overrides were added.
- [ ] No `!important` was added as a shortcut around source ownership.
- [ ] No unrelated behavior was removed or altered.
- [ ] New behavior has appropriate regression tests.
- [ ] Existing failures are distinguished from regressions.

For a behavior change, use the repository's test-first workflow. For documentation-only changes, validate links, paths, source claims, terminology, and formatting; do not report application behavior tests as relevant if none were needed.

## 9. Gate 8 — Documentation and delivery

- [ ] Correct authoritative document updated.
- [ ] Specialist references link to global rules rather than duplicating them.
- [ ] Source registry and relationship metadata updated if ownership/dependencies changed.
- [ ] HTML reference indexes updated for new or revised specimens.
- [ ] Experimental, approved, and production statuses are distinct.
- [ ] Branch and PR base are verified.
- [ ] Diff contains only intended files.
- [ ] CI status is observed, not assumed.
- [ ] Remaining uncertainty and limitations are stated.

## 10. Risk-based minimum matrix

| Change type | Minimum focused verification |
|---|---|
| Global token/default | Token source, all direct consumers, all eight tiers, pair/state interactions |
| Shared rail/split geometry | Every rail consumer and each affected control family |
| Primitive behavior | All supported variants, states, keyboard behavior, direct consumers |
| Element extraction/change | Canonical Element source, all consuming families, geometry and accessibility |
| Family variant | Existing sibling variants, family contract, unsupported combinations |
| Compound | Both component contracts, same-tier qualification, shared perimeter/seam, independent semantics |
| Composition | Blueprint, ownership, child origins, policies, resolver, all supported tiers, rendered layout |
| Module | Module contract, child integration, responsive behavior, keyboard/focus interactions |
| CSS repair | Reproduction, cascade/owner trace, affected consumers, regression assertion, viewport check |
| HTML specimen | Standalone opening, correct index, truthful interaction, status comment, no production authority confusion |
| Documentation | Terminology consistency, authoritative links, file paths, cross-document conflicts, examples versus rules |

## 11. Evidence report template

Use this compact report in the final handoff:

- **Source:** inspected branch/commit and files.
- **Automated:** exact commands/checks and pass/fail.
- **Runtime:** interactions exercised and observed.
- **Visual:** states and viewports inspected.
- **Responsive:** viewport/content cases inspected.
- **Accessibility:** semantic, keyboard, focus, contrast, and assistive checks performed.
- **CI:** exact workflow/job status.
- **Not verified:** relevant checks not performed.
- **Residual risk:** known limitations or unresolved conflicts.

A truthful partial verification report is better than an inflated completion claim.
