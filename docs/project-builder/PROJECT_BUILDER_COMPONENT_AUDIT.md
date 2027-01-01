# Project Builder Component Audit

**Repository:** `ViewtubeConor/studiocontrols`  
**Audit target:** `main` (default branch, verified 2027-01-01)  
**Exploration branch:** `feature/project-builder-component-design-exploration`  
**Status:** Initial source-backed audit; prototype parity gate remains open.  
**Scope:** Design exploration and documentation only. No production component implementation.

## Executive summary

The current library already provides a substantial set of primitives, Elements, control families and compositions. The Project Builder should consume those sources rather than establish parallel controls. The largest gaps are not generic buttons, fields, badges or checklists; they are Project Builder-specific compounds and coordinated information surfaces: project inspection, suggestion review, calendar surface composition, ContentBuild lineage, readiness synthesis and context-aware specialist-tool handoff.

### Evidence and confidence

- **Verified from current main:** repository metadata, `README.md`, `AGENTS.md`, `index.html`, `tokens.css`, the Global Source of Truth, the composition scaling contract, the authoring guide, and the current source files named in the dependency map.
- **Functional reference summary:** a prior Project Builder workspace prototype was previously generated as `project-builder-workspace.html`. Its prior handoff describes eight workspace sections and local interactions for project/toolbox, project/task/goal creation, AI suggestions, calendar, lifecycle, package/assets and Studio Hub. The artifact bytes were not mounted in this execution environment and no matching Library file was returned by an exact filename search. Therefore this audit does **not** claim a direct line-by-line inspection of that HTML.
- **Additional Project requirements evidence:** the Project/Toolbox resource reference retrieved from the user's Library describes the shared project calendar, inspector, embedded Toolbox behavior, mobile agenda, project-to-tool handoffs and the Project/ContentBuild/Video Package identity chain. Treat those as corroborating architecture context, not as a substitute for the missing prototype bytes.

The missing prototype is a review gate: reattach or commit it before declaring complete prototype parity. No requirement has been invented to conceal that limitation.

## Repository baseline

- Default branch: `main`.
- Target branch: `main`; feature branch created from it.
- Library architecture: standalone HTML/CSS/JavaScript, no ViewTube runtime dependency.
- Canonical design authority: `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`.
- Executable global tokens: `tokens.css`.
- Active load graph: `index.html`.
- Canonical authoring route: `AGENTS.md`, `docs/skills/studio-controls-intelligence/SKILL.md`, and `docs/studio-controls-authoring-guide.md`.
- Test command: `npm test` (Node test runner, `tests/*.test.mjs`).

## Existing building blocks — reuse directly

| Requirement area | Current source evidence | Audit classification | Reuse decision |
|---|---|---|---|
| Shared control geometry, tier tokens, Pair A/B | `tokens.css`, `studio-controls.css`, global settings in `index.html` | EXISTS | Consume tokens and global settings; never fork them. |
| Buttons, split buttons, icon rails | `app.js`, `studio-button.js`, `studio-rail-elements.js` | EXISTS | Reuse canonical button and rail factories. |
| Text entry and multiline content | `app.js`, `studio-controls.css`, text-box sources | EXISTS | Reuse canonical input, textarea and text-box sources. |
| Selectors and multi-select | `app.js`, `playlist-dropdown.js`, segmented-control sources | EXISTS | Reuse dropdown/segmented families; add project semantics only as composition data. |
| Labels, icons, chevrons, action rails | `studio-rail-elements.js`, `field-labels.js`, `open-label.js`, `side-labels.js`, `studio-reusable-elements.js` | EXISTS | Reuse Elements; do not copy their markup or glyph geometry. |
| Badge and status vocabulary | `badges.js`, `closeable-badges.js`, `editable-closeable-badges.js`, spectrum tags | EXISTS | Reuse; introduce a variant only for a missing semantic behavior, not a new visual skin. |
| Task completion | `interactive-checklist.js` | EXISTS | Reuse task completion behavior and checkbox Elements. |
| Project board primitives | `kanban-composition.js`, `divided-cell-buttons.js`, `stat-grid.js`, `initials-rail.js` | EXISTS | Reuse as task/board building blocks; verify Project Builder-specific composition behavior. |
| Progress / numeric feedback | `studio-fillbar.js`, slider/number controls, `stat-grid.js` | EXISTS | Reuse for progress, counters and readiness metrics. |
| Thumbnail/media frame | `studio-thumbnail-container.js`, thumbnail artwork and image display references | EXISTS | Reuse for project/content identity and preview. |
| Vault asset selection | `vault-asset-grid.js`, `vault-split-grid.js` | EXISTS | Vault remains canonical asset owner; Project Builder links/filters assets rather than duplicating a Vault. |
| Publisher scheduling controls | `publish-bar.js`, `calendar-thumbnail-event-chip.js` | EXISTS — REFINEMENT NEEDED | Reuse date/time controls and event chip; they are not a complete Project Calendar surface. |
| AI-related control family | `ai-components.js` | EXISTS — REFINEMENT NEEDED | Reuse available AI primitives/modules; audit suggestion provenance and accept/dismiss semantics before adding a review compound. |
| Toolbox/Subtoolbox modules | `toolbox-modules.js`, module controls | EXISTS — REFINEMENT NEEDED | Reuse module shell and tool grouping; embedded/bare behavior and project-context handoff require explicit integration contracts. |
| Overlay and feedback primitives | `overlays-feedback.js` | EXISTS | Reuse for inspector/confirmation/feedback where semantics fit. |

## Requirement classification

The classifications below separate verified reusable sources from the new Project Builder-specific capability. A gap does not imply that every child control is missing.

| Project Builder requirement | Classification | Decision |
|---|---|---|
| Project identity and thumbnail | EXISTS | Compose from thumbnail/media frame, title field, labels and badges. |
| Thumbnail action rail | EXISTS — REFINEMENT NEEDED | Reuse canonical rails; verify action set and accessible naming in the Project Builder context. |
| Project selector | EXISTS | Reuse dropdown/segmented selector; no duplicate selector primitive. |
| Project media preview | EXISTS | Reuse Thumbnail Container/image display. |
| Content identity/context indicators | EXISTS — REFINEMENT NEEDED | Reuse badges, labels and thumbnail identity; define a project-context recipe. |
| Task, task completion, priority, progress | EXISTS — REFINEMENT NEEDED | Checklist, Kanban, binary controls, badges and stat grid cover the primitives; a Project Task compound remains a gap only where unified task metadata/actions are required. |
| Goal and project-level progress | EXISTS — REFINEMENT NEEDED | Compose progress bar, stat grid and checklist; do not add another progress primitive. |
| Deadline/date selection | EXISTS — REFINEMENT NEEDED | Publisher Bar/date controls exist; project deadline semantics and calendar event mapping need integration. |
| Lifecycle status | EXISTS — REFINEMENT NEEDED | Badges and Kanban stage controls exist; ContentBuild lifecycle semantics need a distinct data contract. |
| AI generation action/status | EXISTS — REFINEMENT NEEDED | AI components and buttons exist; generation run state/provenance contract must be verified. |
| AI suggestion review | MISSING COMPOUND | A single reviewable suggestion unit needs provenance, rationale, category, and accept/dismiss transitions. |
| Source/evidence indicator | MISSING VARIANT / INTEGRATION GAP | Reuse labels/badges and evidence data; add a provenance-aware semantic variant only if current AI components do not expose it. |
| Calendar navigation/date selection | EXISTS — REFINEMENT NEEDED | Publisher Bar provides date/time controls; calendar navigation needs full view integration. |
| Calendar day/event surface | COMPOSITION GAP | No verified complete month/week/agenda Project Calendar surface in the Studio Controls library. |
| Agenda item | MISSING COMPOUND | Compose date/time, event type, project identity and status using existing Elements. |
| Unscheduled item / event inspection | MISSING COMPOUND | Requires project-aware event assignment and inspector behavior. |
| ContentBuild lifecycle step | MISSING COMPONENT | Requires explicit lifecycle semantics and handoff context, not a generic badge. |
| Video Package status | EXISTS — REFINEMENT NEEDED | Reuse status badges/progress; package-specific readiness and identity contract is missing. |
| Metadata field | EXISTS | Reuse TextInput/TextArea and labels; no new generic metadata input. |
| Asset item / preview | EXISTS | Vault owns assets; reuse its grid/card identity and Thumbnail Container. |
| Asset variant selector | EXISTS — REFINEMENT NEEDED | Reuse segmented controls/dropdowns; variant preview/selection context may require a compound. |
| Publishing requirement/readiness | MISSING COMPOUND | Combine checklist, status, blockers, schedule and package state without creating another checklist or progress bar. |
| Revision context | MISSING VARIANT | Reuse badges/labels and metadata fields; add a revision-aware context treatment if the prototype requires compare/review history. |
| YouTube binding context | MISSING VARIANT / INTEGRATION GAP | Reuse project/package identity and status Elements; explicitly communicate bound/unbound/sync-error states. |
| Tool identity/description/capability/status | EXISTS — REFINEMENT NEEDED | Toolbox modules and labels exist; specialist tool registry content is not a new primitive. |
| Tool launcher | MISSING COMPOUND | A discoverable, independently launchable specialist-tool entry with project-aware context is not verified as a reusable unit. |
| Tool detail inspector | COMPOSITION GAP | Requires tool capability, requirements, dependencies and handoff detail; reuse module/overlay foundations. |
| Handoff action/project-context handoff | INTEGRATION GAP | Reusable buttons exist; no verified shared handoff contract that carries project identity and destination context. |
| Dependency indicator | MISSING VARIANT | Reuse badges/status and relationship labels; define dependency states and accessible explanation. |
| Project Inspector | COMPOSITION GAP | A canonical project-level inspector is not verified in this library. |

## Genuine design exploration scope

The gallery includes nine gaps, grouped so each visual specimen corresponds to a distinct reusable responsibility:

1. Project Inspector — composition.
2. Project Task Unit — compound, built on checklist/Kanban primitives.
3. AI Suggestion Review — compound.
4. Project Calendar Surface — composition.
5. Agenda/Event Item — compound.
6. ContentBuild Lifecycle Step — component.
7. Publishing Readiness Summary — compound.
8. Asset Variant Decision — compound/variant.
9. Specialist Tool Launcher & Handoff — compound.

The gallery does not recreate existing buttons, text inputs, checkboxes, dropdowns, progress bars, badges, thumbnails, Vault asset cards or Publisher Bar controls as new components.

## Exclusions and no-duplicate decisions

- No new global palette, typography system, focus system, tier system, split geometry, button family, field family, checkbox, badge, progress bar, calendar date picker, thumbnail frame or asset library.
- No second Project Calendar data engine: the composition must consume the shared event model described by the Project architecture reference.
- No second Vault: Project Builder references and filters Vault-owned assets.
- No generic master tool that hides specialist tools. Tool entries remain individually discoverable.
- No production backend, YouTube API, persistence or application integration in this branch.
- No production components until design review selects a direction.

## Open audit gates

1. Retrieve the actual `project-builder-workspace.html` artifact and compare its eight sections and interactive states against this inventory.
2. Inspect the exact active source of the upstream Project Builder/Projects experience if the prototype alone does not define semantics.
3. Confirm AI component provenance and suggestion review capabilities at source/API level.
4. Confirm calendar event model ownership and existing Publisher Bar integration contract.
5. Run the repository test suite and browser verification against the completed HTML gallery before the PR is marked ready.

## Result

This is a source-backed initial audit with explicit evidence boundaries. It is not a claim that the prototype was directly inspected or that any proposed Project Builder compound is already implemented.
