# Interactive Checklist Refinement — Task List

**Plan:** interactive-checklist-refinement-plan.md  
**Branch:** feat/interactive-checklist-refinement-2026-12-29

## Phase 1 — Primitive and sizing corrections
- [x] Add regression tests for canonical subtitle input, Standard checkbox origin, and priority options.
- [x] Replace raw subtitle input with StudioInputPrimitive.create.
- [x] Set the shared row/checkbox origin to Standard and scaling to follow-base.
- [x] Update all-eight-tier checkbox resolver expectations.
- [x] Preserve Medium-origin subtitle proportional sizing.

## Phase 2 — Priority authoring
- [x] Add a canonical Studio dropdown for None / High / Medium / Today / Urgent / Neutral.
- [x] Apply selected priority through the existing Spectrum Tag factory.
- [x] Reset to None after a successful task add.
- [x] Preserve existing task badges and task state.

## Phase 3 — Documentation and verification
- [x] Update composition architecture and Intelligence case-study documents.
- [x] Add standalone HTML reference and indexes.
- [x] Run focused checklist tests; the checklist and eight-tier sizing subtests pass in CI.
- [x] Run the full npm test suite and compare with main: 683/716 pass; the same 33 pre-existing failures occur on the base main commit, with no new failures from this branch.
- [ ] Verify all eight tiers and responsive rendering in a browser.
- [ ] Review PR before merge.
