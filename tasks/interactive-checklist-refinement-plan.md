# Interactive Checklist Refinement Plan

**Branch:** feat/interactive-checklist-refinement-2026-12-29  
**Base:** main

## Goals
1. Create the optional subtitle through the canonical StudioInputPrimitive factory so it remains a pure single-line Text Input.
2. Make every task X-checkbox Standard-origin and follow-base, matching the Standard composition reference.
3. Let users choose None, High, Medium, Today, Urgent, or Neutral for each newly created task.
4. Use the existing StudioSpectrumTag factory; preserve existing tasks and reset the selector to None after a successful add.
5. Keep the Medium-origin subtitle ratio policy and Standard-origin checkbox follow-base policy distinct across all eight tiers.
6. Update composition documentation and retain a standalone HTML reference.

## Design decisions
- Composition reference tier remains Standard (44px).
- Task X-checkbox origin changes from Supreme to Standard; row and checkbox use follow-base.
- Subtitle remains Medium-origin (36px), uses StudioInputPrimitive.create, and preserves its proportional policy.
- Priority dropdown reuses the global Studio dropdown event and keyboard layer.
- None is the default and produces no badge.
- A successful add resets the selector; invalid empty task titles do not clear the user's selection.

## Acceptance criteria
- Subtitle uses the canonical Text Input factory and contains no Text Area/Text Box implementation.
- Starter and dynamically added rows use identical Standard checkbox factory, origin, and scaling metadata.
- Every priority option produces the matching existing 20px Spectrum Tag; None produces no tag.
- Existing task badges and checked states remain unchanged when another task is added.
- Checkbox matches all eight composition tiers; subtitle retains its original resolver mapping.
- Focused tests and the repository suite pass; visual review covers desktop and mobile.
