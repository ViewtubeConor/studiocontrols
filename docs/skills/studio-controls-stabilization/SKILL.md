---
name: studio-controls-stabilization
description: Safely audit, simplify, and stabilize the standalone Studio Controls library without changing confirmed designs, geometry, behavior, or animations. Use for CSS, tokens, component JavaScript, tests, workflows, and project documentation cleanup.
---

# Studio Controls Stabilization

## Trigger

Use whenever asked to remove unnecessary, contradictory, duplicated, conflicting or excessive code from the Studio Controls repository; consolidate CSS, tokens, renderers, event handlers, tests, workflows or documentation; or improve maintainability while preserving Confirmed Primitive Library (CPL) designs.

The full execution plan is `docs/studio-controls-stability-plan.md`.

## Absolute rule

**Simplify the implementation, not the design.** Do not redesign, reinterpret, normalize, resize, recolor, re-space or animate components differently. A cleanup succeeds only when existing appearance and behavior remain intact.

## Protected contracts

- Eight global tiers: `micro`, `mini`, `compact`, `medium`, `standard`, `supreme`, `macro`, `titanic`; preserve current token values and family-specific support boundaries.
- Existing direct primitive families, binary controls, word/bar toggles, variants and compositions.
- Shared split-shell perimeter, rail and divider geometry.
- Text, icon, focus, hover, active, selected, disabled, open/closed and responsive states.
- Radio build/orbit/spiral sequence; checkbox/X-checkbox drawing; chevron motion; tooltip geometry.
- Keyboard/pointer behavior, native semantics, ARIA state, reduced-motion behavior and public events.
- Standalone/no-runtime-dependency architecture.

Read the Design System Foundation, Global Defaults & Exception Index and Authoring Guide for system contracts; read the rebuild plan, source research blueprint and stability plan when their scope is relevant. Preserve the distinction between the master Intelligence skill and this behavior-preserving specialist.

## Repository ownership

- `tokens.css`: canonical shared tokens and eight tiers.
- `studio-controls.css`: shared geometry, styles, states, responsive rules and motion.
- `app.js`: direct primitive rendering and interactions.
- `binary-controls.js`: binary-control specimens and interactions.
- `word-toggles.js`: word/bar toggle specimens and interactions.
- `index.html`: page composition and asset loading order.
- `tests/`: executable behavior and geometry contracts.
- `docs/`: source authority, decisions, audit ledger and delivery evidence.

Do not split/combine files merely to make the architecture look cleaner. Follow existing owners unless the audit proves a change is safer.

## Required workflow

### 1. Read repository and current change state

- Inspect package configuration, README, source files, tests and CI workflows.
- Confirm default branch and working branch.
- Inspect open PRs and changed files before editing shared CSS/JS/tests.
- Recheck source references when the work depends on them.
- Never assume old PR status or prior audit results remain current.

### 2. Establish baseline

- Run documented test command: `npm test`.
- Record exact output and commit SHA.
- Capture before screenshots and computed styles for all eight tiers, desktop/mobile and relevant states.
- Record console errors, keyboard paths and reduced-motion behavior.
- If browser/screenshot capability is unavailable, record the blocker. Never claim visual parity without evidence.

### 3. Audit before deleting

For each candidate rule/function/listener/test/doc item, record:
- File and exact selector/function.
- Current responsibility and callers/references.
- Classification: `KEEP`, `CONSOLIDATE`, `REVIEW`, `REMOVE` or `PROTECT`.
- Competing implementation and winning cascade/behavior.
- Replacement owner, risk and verification evidence.

Repeated selectors are not automatically bugs. They may be intentional states, responsive overrides, family exceptions or historical layers that still determine appearance.

### 4. Change one small batch at a time

- Prefer the smallest behavior-neutral consolidation.
- Preserve specificity and cascade outcomes unless a verified replacement exists.
- Never bulk-delete `!important`, keyframes, media queries, listeners or test assertions.
- Do not add dependencies, frameworks, build steps or abstractions without concrete need.
- For behavior changes, use TDD: failing regression test first, minimum correction, then refactor.
- Pure documentation/static-content edits do not require behavior tests unless repository conventions do.

### 5. Verify every batch

- Run focused tests, then `npm test` before completion.
- Compare before/after screenshots and computed styles.
- Exercise pointer, keyboard, focus, open/close, selected/disabled and responsive states.
- Confirm reduced-motion and accessibility contracts.
- Inspect full diff for accidental design changes, weakened tests, unrelated edits and dead references.
- Update the audit ledger with outcome and commit.

## Specific caution areas

- `.sc-chevron`, keyframes and open-state rules have multiple historical definitions. Preserve final intended motion and tested drop/rise/rotation values.
- `.sc-text-family` has grid/flex definitions. Check viewport and family effects before consolidation.
- Module header borders and pseudo-element dividers cooperate to produce one divider. Do not reintroduce doubled borders.
- `--sc-split-rail-track` includes rail face plus divider; do not conflate it with inner rail face or outer height.
- Hidden specimen selectors may still support generated markup or tests. Trace usage before removal.
- Similar test names may assert distinct contracts. Keep unique coverage.
- Multiple workflows may have distinct branch filters and purposes. Do not delete one just because both run `npm test`.

## Completion requirements

Do not call work complete until:
- All changes are in a reviewable branch/PR.
- Audit ledger explains every removal and consolidation.
- `npm test` passes in CI.
- Visual/behavioral parity is demonstrated, or unavailable evidence is clearly listed.
- Documentation reflects actual implementation.
- Concurrent PR changes are reconciled.
- No design change has slipped into cleanup.

If a condition cannot be proven, leave the item in `REVIEW` or defer it rather than guessing.
