# Elements Testing & Visual QA

**Status:** Verification contract  
**Scope:** Element unit/source tests, consumer regressions, tier coverage, accessibility and rendered evidence.

## 1. Purpose

This document defines how to verify an Element independently and in every context that consumes it. An element can pass an isolated source test and still break a split button, slider, module, settings menu or composition.

A change is complete only to the level of evidence actually collected. Source inspection, automated tests, browser behavior, visual parity, responsive behavior and accessibility are distinct evidence categories.

## 2. Required test layers

### 2.1 Contract/source tests

Verify:
- Canonical source exists and is the only implementation owner.
- Public API and variant values are stable and validated.
- Unsupported configurations are rejected or excluded.
- Tokens and canonical metrics are consumed rather than copied.
- Accessible names, labels, roles and state attributes are present.
- Script/style load order satisfies dependencies.

### 2.2 Consumer integration tests

For every changed element, enumerate direct consumers and test them:
- Split buttons and split text fields.
- Word toggles and labeled double-side toggles.
- Number controls and counters.
- Sliders and reset rails.
- Dropdown triggers and disclosure controls.
- Square icon buttons and badges.
- Panel modules and compositions.
- Field-label previews and native field families.

Do not test only the Elements gallery. The gallery demonstrates the building block; consumer integration proves reuse.

### 2.3 Tier coverage

Use all eight canonical tiers when the element claims global tier support:
- Micro.
- Mini.
- Compact.
- Medium.
- Standard.
- Supreme.
- Macro.
- Titanic.

If the element has a supported subset, test that subset and verify graceful behavior outside it. If it inherits the consumer's tier, test representative consumers at their supported tiers. Do not infer full support from a Standard specimen.

### 2.4 State coverage

For applicable elements, verify:
- Rest.
- Hover.
- Focus-visible.
- Pressed/active.
- Selected/checked.
- Disabled.
- Expanded/collapsed.
- Content-present/empty for labels.
- Error/status only where explicitly supported.
- Reduced-motion behavior.

Decorative elements should not acquire independent focus or interaction state.

## 3. Current source test map

| Concern | Test files |
|---|---|
| Reusable Elements gallery and factory reuse | tests/studio-reusable-elements.test.mjs |
| Studio Image Display ratios, frame contract and registration | tests/studio-image-display.test.mjs |
| Canonical square rails and source order | tests/canonical-square-rail-elements.test.mjs |
| Chevron adapter and consumer reuse | tests/chevron-buttons-shared-source.test.mjs |
| Chevron/tooltip specimens | tests/chevron-tooltip-specimens.test.mjs |
| Unified rail/chevron tokens, motion and consumer styles | tests/unified-rail-chevron-contract.test.mjs |
| Split rail geometry and icons | tests/split-rail-geometry.test.mjs, tests/split-rail-icons.test.mjs |
| Combined rail subgroup | tests/rail-element-buttons-combined.test.mjs |
| Field Labels | tests/field-labels.test.mjs |
| Side Labels and Vault Star | tests/side-labels-and-vault-star.test.mjs |
| Square icon buttons and effects | tests/square-icon-buttons.test.mjs, tests/square-icon-button-effects.test.mjs |
| Focus and tier contracts | tests/eight-tier-global-sizing.test.mjs, tests/tier-geometry-regressions.test.mjs |

This map is a navigation aid. Inspect the current tests and package scripts before relying on names or assuming coverage is complete.

## 4. Geometry and visual QA

For elements that affect layout or geometry, inspect:
- Correct tier-derived face and track dimensions.
- Image display: 16:9, 1:1 and 9:16 frame ratios; secondary outside outline; uninterrupted black perimeter; primary inset stroke layered above image pixels; inner rounded-corner alignment; object-fit crop; empty-state behavior.
- 1:1 square faces where required.
- Divider position and ownership.
- No doubled borders.
- Correct glyph size/stroke/alignment.
- No flex/grid shrink that distorts a fixed rail face.
- No clipping at narrow viewports or zoom.
- No horizontal overflow or layout shift.
- Correct stacking and visibility for tooltip/label treatments.
- No changes to consumer width or layout outside the intended scope.

Capture before/after evidence with:
- Branch and commit.
- Viewport dimensions.
- Selected global tier.
- Active settings/variant.
- State (rest/focus/disabled/etc.).
- Consumer context.

## 5. Interaction and accessibility QA

Check:
- Keyboard reachability and visible focus.
- Correct accessible name and label association.
- Native disabled and pressed/expanded state semantics.
- No duplicate or nested labels.
- No decorative SVG exposed as redundant content.
- No unexpected tab stops on decorative wrappers.
- Touch activation and target size.
- Tooltip behavior on hover and keyboard focus, and no hover-only essential content.
- Reduced-motion preferences.
- Focus restoration when settings-driven specimens rerender.
- No pointer interception by decorative overlays.

## 6. Regression and impact analysis

Before editing a shared element:
1. Search all source imports and factory calls.
2. Search selectors/classes and data attributes.
3. Enumerate direct consumers.
4. Identify indirect family/composition consumers.
5. Run focused tests first.
6. Run the full repository test command when practical and report its result.
7. Inspect rendered consumer contexts for geometry, state and responsive regressions.

If a shared element source changes, a passing element test alone is insufficient. Every direct consumer family needs a relevant regression check.

## 7. Evidence labels

Use precise completion language:

| Evidence | What it proves |
|---|---|
| Source inspected | Current implementation and ownership were read |
| Automated tests passed | The named tests passed |
| API verified | Public factory/contract was checked against current source |
| Behavior exercised | Interaction was actually performed |
| Visual inspected | Rendered appearance was viewed |
| Responsive checked | Named viewport sizes were exercised |
| Accessibility checked | Named keyboard/semantic/contrast/motion checks were performed |

Never report browser or visual verification based solely on a source test.

## 8. Definition of Done

An element change is ready when:
- Its owner and boundary are clear.
- Its contract and supported options are documented.
- Canonical sources are reused; no duplicate implementation remains.
- Global and family inheritance are preserved.
- Exceptions are property-scoped and justified.
- All direct consumers are identified.
- Relevant tests pass.
- Rendered and accessibility checks are recorded to the required level.
- Element index, family docs, source map and skill routes are updated.
- No unverified behavior is presented as implemented.
