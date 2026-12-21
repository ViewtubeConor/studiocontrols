# Studio Controls — Stability, Consolidation and Code Hygiene Plan

**Repository:** `ViewtubeConor/studiocontrols`  
**Status:** Plan recorded; implementation gates defined.  
**Delivery:** Dedicated cleanup branch and reviewable pull request. Do not edit the default branch directly.

## 1. Objective

Stabilize the standalone Studio Controls library by identifying and removing genuinely unnecessary code, contradictory rules, competing implementations, duplicated logic, obsolete experiments, and excessive overrides.

This is a behavior-preserving maintenance project—not a redesign, visual refresh, component API rewrite, or reinterpretation of the reference library.

> **Governing rule: simplify the implementation, not the design.** Remove a rule or implementation only after its responsibility is understood, its replacement is identified, and tests plus visual comparison show that current behavior remains intact.

## 2. Non-negotiable preservation contract

No cleanup may unintentionally change:

- Existing geometry, proportions, dimensions, spacing, alignment, colors, borders, radii, typography, text placement, icon sizing or placement.
- The five global tiers: `micro`, `mini`, `compact`, `standard`, `supreme`, including current token values.
- Existing split arrangements and rail/divider geometry.
- Primitive, composition, family, variant and specimen coverage.
- Hover, focus, active, selected, disabled, expanded, collapsed, keyboard, pointer and dismissal behavior.
- Radio build/orbit/spiral animations; checkbox and X-checkbox drawing; chevron motion; tooltip geometry; word-toggle and bar-toggle behavior.
- Responsive layouts, reduced-motion handling, accessible semantics and public event contracts.
- Confirmed Primitive Library (CPL) designs and source-backed distinctions in the existing research documents.

A screenshot or source-contract mismatch is a regression until explained and explicitly approved.

## 3. Repository baseline and ownership map

The repository has no runtime dependencies and uses Node's built-in test runner through `npm test` (`node --test tests/*.test.mjs`).

| Area | Canonical owner | Responsibility |
|---|---|---|
| `tokens.css` | Global token authority | Five tiers, shared tokens, pair variables, focus and sizing values |
| `studio-controls.css` | Shared visual system | Geometry, layout, borders, rails, typography, states, responsive and motion rules |
| `app.js` | Direct primitive renderer | Five direct primitive specimen families and interactions |
| `binary-controls.js` | Binary controls renderer | Binary specimens, skins, state and motion |
| `word-toggles.js` | Word/bar toggle renderer | Word toggles, bar toggle, shared rails and interactions |
| `index.html` | Library composition | Page structure, global controls and asset loading order |
| `tests/` | Executable behavior contract | Source contracts, geometry, interactions and regression guardrails |
| `docs/` | Project knowledge authority | Source research, design decisions, plans, audits and future skill |

These are ownership boundaries, not a mandate to split or combine files. File movement and new abstractions require evidence.

## 4. Initial audit findings to validate

The initial source inspection identified candidate conflicts, not automatic deletion instructions:

1. **CSS cascade layering:** `studio-controls.css` has an initial ruleset followed by visual-parity, geometry and family-specific correction sections. Later declarations may determine the final design; do not delete them merely because a selector already exists.
2. **Repeated selectors:** `.sc-text-family`, `.sc-option`, `.sc-option[aria-selected="true"]`, `.sc-module-head`, `.sc-module-body`, `.sc-chevron` and dropdown open-state selectors recur. Classify each occurrence as base, state, responsive, family exception or obsolete override.
3. **Chevron motion history:** drop-rise keyframes and open-state animation rules have multiple definitions. Preserve the final intended motion and tested rotation/drop-rise values.
4. **Text-family layout:** `.sc-text-family` starts as a grid and is later changed to vertical flex. Verify viewport and family effects before consolidation.
5. **Module divider:** header border suppression and a pseudo-element divider cooperate to produce one divider. Preserve that single-divider result.
6. **Specimen visibility:** a later `.sc-specimen, .sc-specimen-label` rule uses `!important` to hide elements. Trace generated markup and tests before removing it.
7. **Split geometry:** `--sc-split-rail-track` accounts for the inner square rail plus its divider. Do not conflate it with the rail face or outer control height.
8. **Test overlap:** several tests cover related split-shell and visual contracts. Similar topics do not prove duplicate assertions; retain unique regression coverage.
9. **Workflow overlap:** both workflows run `npm test`, but branch filters and names differ. Review trigger intent before merging or deleting either workflow.
10. **Documentation drift:** tier display order/capitalization and historical status notes vary across documents. Normalize terminology without changing canonical values or rewriting history as current fact.

### Concurrent changes to protect

At the time of this plan, PR #71 (binary controls library x2 parity) and PR #42 (split-rail stacking contract) were open. Recheck their status and changed-file lists immediately before implementation. Both may overlap CSS, JavaScript or tests. Do not clean up against a stale base or overwrite their work.

## 5. Required audit ledger

Every candidate change must be recorded with:

| Field | Evidence required |
|---|---|
| File and selector/function | Exact location and owning component |
| Classification | `KEEP`, `CONSOLIDATE`, `REVIEW`, `REMOVE` or `PROTECT` |
| Current responsibility | What it controls today |
| Duplicate/conflict | Exact competing declaration or implementation |
| Winning behavior | Effective rule and why it wins |
| Replacement owner | Where responsibility will live after cleanup |
| Risk | Visual, behavioral, responsive, accessibility or test impact |
| Verification | Relevant tests and before/after screenshot or computed-style evidence |
| Outcome | Kept, consolidated, removed or deferred, with commit reference |

- **KEEP:** unique, active or source-required behavior.
- **CONSOLIDATE:** duplicate responsibility can be expressed once with identical output.
- **REVIEW:** purpose or reach is uncertain; no deletion until resolved.
- **REMOVE:** proven dead, unreachable, superseded or redundant with a verified owner.
- **PROTECT:** critical design/behavior contract that cleanup must not alter.

No unclassified bulk deletion.

## 6. Implementation sequence

### Phase 0 — Record the baseline

1. Record default-branch commit and current open PRs/changed files.
2. Run the full test command and retain exact output.
3. Capture screenshots at all five tiers, desktop and mobile, for every family and important state.
4. Record computed styles/dimensions for shared shell, rails, dividers, inputs, dropdowns, modules, binary controls, word toggles, tooltips and focus treatments.
5. Record console errors, keyboard paths, reduced-motion behavior and script loading order.
6. Store evidence in the audit report. If browser evidence is unavailable, mark it as a blocker; do not claim visual parity.

**Gate:** No source cleanup until baseline and limitations are recorded.

### Phase 1 — Full read-only audit

1. Inventory files, imports, selectors, functions, event listeners, tests and workflows.
2. Build selector/function reference maps.
3. Identify duplicate declarations, competing handlers, duplicate initialization, dead code and stale documentation.
4. Determine cascade order and winning declaration for each candidate.
5. Complete the classification ledger and choose the smallest safe first batch.

**Gate:** Every proposed removal has a proven replacement or evidence that it is unused.

### Phase 2 — Stabilize tokens

1. Confirm one authoritative definition for each shared token.
2. Preserve all five tier values and pair A/B semantics exactly.
3. Replace repeated literals only where the value is demonstrably global and identical.
4. Keep named source-backed exceptions explicit.
5. Avoid aliases that obscure canonical tokens.

**Gate:** Token values and computed styles match baseline at all five tiers.

### Phase 3 — Consolidate CSS

1. Group rules by ownership: global foundation, shared split shell, direct primitives, binary controls, word/bar toggles, states, responsive rules and reduced motion.
2. Establish one base declaration per component/selector where practical.
3. Keep state and media-query overrides near their owner and label intentional exceptions.
4. Consolidate keyframes and repeated state rules only after checking the final cascade.
5. Unify geometry/focus/chevron styles only when components truly share the same contract.
6. Remove `!important` only after replacing the specificity problem with a stable ownership rule. Never perform blind global removal.
7. Preserve breakpoints and responsive outcomes exactly.

**Gate:** No unexplained competing declarations; snapshots and computed-style contracts remain unchanged.

### Phase 4 — Stabilize JavaScript

1. Identify one render path and one initialization/event-binding path per family.
2. Separate configuration/data, markup construction, state transitions and event wiring where that improves ownership.
3. Consolidate helpers only when behavior and contracts are genuinely shared.
4. Remove duplicate listeners/initialization only after checking lifecycle and delegation.
5. Preserve native button/input/details semantics, keyboard interaction, focus, ARIA state, animations and public events.
6. Do not introduce a framework, build system, dependency or wrapper without demonstrated need.

**Gate:** Behavior tests pass and browser interaction paths match baseline.

### Phase 5 — Tests and workflows

1. Keep tests that protect distinct behaviors, even when similar.
2. Consolidate only truly duplicate assertions; retain clear regression coverage for every contract.
3. For behavior corrections, write a failing regression test first (RED → GREEN → REFACTOR).
4. Cover all five tiers, split geometry, family interactions, motion, accessibility, responsive and reduced-motion contracts.
5. Review workflow triggers/branch filters; preserve distinct purposes.

**Gate:** Full `npm test` passes in CI. No test is skipped or weakened.

### Phase 6 — Documentation and final reconciliation

1. Update README architecture and document links.
2. Reconcile current guidance with source research and confirmed design contracts.
3. Label historical notes as historical.
4. Record every removed/consolidated item and its replacement.
5. Attach screenshot/computed-style and test evidence.
6. Recheck concurrent PRs and verify the final diff contains only this scope.

**Gate:** Documentation, implementation, tests and actual source behavior agree.

## 7. Acceptance criteria

- No unintended visual difference from baseline.
- Five tier token values and rendered dimensions remain unchanged.
- Split-shell perimeter, square rail faces, track widths and divider count remain unchanged.
- Typography, spacing, colors, borders, radii, icons and alignment remain unchanged.
- Dropdown, input, module, binary-control, word-toggle and bar-toggle behavior remains unchanged.
- Radio build/orbit/spiral and checkbox/X-checkbox animations remain intact.
- Tooltip, focus modes, chevron motion, keyboard, reduced-motion and responsive behavior remain intact.
- Shared tokens have one authoritative owner; exceptions are named and documented.
- No duplicate competing event listeners or unexplained CSS conflicts remain.
- Tests/workflows remain meaningful and passing.
- Every deletion/consolidation has a ledger entry and evidence.
- Changes are delivered in a reviewable PR; no unrelated redesign is included.

## 8. Delivery strategy

Use small commits on a dedicated branch. Suggested sequence:

1. `docs: record stability plan and future agent skill`
2. `test: capture baseline contracts and regression coverage`
3. `refactor: consolidate canonical shared tokens`
4. `refactor: consolidate verified CSS rules`
5. `refactor: simplify verified component initialization`
6. `docs: publish cleanup ledger and verification results`

Adjust sequence to actual audit findings. Do not create speculative commits just to match the list. Keep the PR focused. Do not merge until CI passes, visual comparisons are reviewed, risks are listed and the user authorizes merge.

## 9. Immediate next actions

1. Recheck PR #71 and #42 and incorporate accepted changes before touching overlapping source.
2. Run `npm test` against the exact cleanup base and record the baseline.
3. Capture or explicitly mark unavailable the five-tier desktop/mobile visual baseline.
4. Complete selector/function ownership map and classification ledger.
5. Select one low-risk, provably behavior-neutral consolidation.
6. Run focused and full tests, then compare screenshots/computed styles before proceeding.
