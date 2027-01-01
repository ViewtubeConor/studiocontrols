# PROJECT BUILDER DESIGN REVIEW

**Date:** 2027-01-01  
**Status:** Human design selection pending. No direction is preselected.

## How to review
1. Open `reference-html/project-builder/project-builder-component-design-exploration.html`.
2. Change Global Size, Pair A, Pair B, Text Format, Focus Mode and Stroke.
3. Compare A/B/C for each of the 14 gallery entries.
4. Use the per-component SELECT controls to record A, B or C. The selection is a local design-review preference, not production approval.
5. Use state demonstrations and keyboard navigation; review desktop and narrow mobile widths.

## Decision table

| Component | A Direct | B Expressive | C Alternative | Preferred |
|---|---|---|---|---|
| Project Identity Card | Operational identity strip | Media-led dossier | Project spine/index | Undecided |
| Project Inspector | Operational record inspector | Media-led project dossier | Command-oriented progressive inspector | Undecided |
| Project Selector | Searchable identity dropdown | Visual project switcher | Command-style project index | Undecided |
| Thumbnail Action Rail | Inline split action rail | Media-edge action stack | Contextual action sequence | Undecided |
| Project Context Indicator | Compact semantic indicators | Layered context ribbon | Key/value context markers | Undecided |
| Project Task Item | Dense task row | Priority-forward task unit | Next-action timeline | Undecided |
| AI Suggestion Review | Review panel | Evidence-led comparison | Sequential triage queue | Undecided |
| Generation Status | Compact status line | Progress-forward meter | Stepwise generation trace | Undecided |
| Calendar Day | Classic day cell | Event-rich date tile | Micro-agenda day | Undecided |
| Agenda / Event Item | Compact agenda row | Time-led event marker | Temporal sequence item | Undecided |
| Project Calendar Surface | Month-first calendar | Workload map | Agenda-first timeline | Undecided |
| ContentBuild Lifecycle Step | Clear stage step | Stage identity marker | Dependency ledger | Undecided |
| Publishing Readiness | Gate checklist summary | Readiness overview | Blocker-first decision | Undecided |
| Specialist Tool Launcher | Direct launch directory | Capability-led specialist | Dependency-aware handoff | Undecided |

## Evaluation criteria

Score each direction 1–5 for:
- Functional clarity.
- Interaction quality.
- Studio Controls consistency.
- Visual distinction.
- Eight-tier integrity (internal primitives, not just outer dimensions).
- Pair A/B inheritance, including nested states.
- Canonical typography and text-format inheritance.
- Reusability across workspace, Toolbox and inspector contexts.
- Responsive behavior.
- Accessibility and keyboard operation.
- Implementation quality without duplicate systems, local geometry or overrides.

A score of 3 is adequate; 5 requires clear evidence of excellence. Do not award production implementation quality from a static preview alone.

## Evidence boundaries and open gates

- Repository default branch, canonical global source, tokens, active load graph and source inventories were inspected.
- The gallery uses a standalone transcription of current global tier and palette values for offline review. It is not the production token source.
- The previously generated `project-builder-workspace.html` artifact was not available in the active runtime or Library search. Prototype parity is therefore not signed off.
- The gallery is exploratory; no production components, backend behavior, YouTube binding or persistence have been implemented.
- Composition scaling is specified but still requires production resolver integration and browser/computed-style verification.

## Required next steps

1. Restore the original Project Builder functional prototype and reconcile every action, section and state.
2. Browser-review the gallery at desktop, tablet and mobile sizes.
3. Verify all eight tiers alter control height, stroke, typography, icon metrics and derived rail dimensions.
4. Verify Pair A/B, text format, focus and stroke propagation.
5. Run `npm test` and review CI against the current-main baseline.
6. Record a preferred direction and rationale for each component.
7. Only after approval, prepare a separate production implementation plan.

## Future exploration

A provenance-first AI evidence ledger may be explored as a fourth future concept. It does not replace the three required directions.
