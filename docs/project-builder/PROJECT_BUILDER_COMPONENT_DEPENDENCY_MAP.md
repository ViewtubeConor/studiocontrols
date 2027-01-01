# Project Builder Component Dependency Map

**Branch:** `feature/project-builder-component-design-exploration`  
**Target baseline:** `main`  
**Status:** Design-time dependency map; proposed components are not production implementations.

## Dependency principles

- Existing canonical sources remain the owner of their anatomy and behavior.
- New compounds coordinate existing primitives; they do not fork their geometry or state systems.
- A composition may own arrangement, layout, responsive behavior and composition-scoped spacing. Child controls retain their internal geometry, typography, semantics and interaction.
- Project identity, ContentBuild, Video Package, Vault assets and publishing bindings are data relationships. A visual component must not create a competing source of truth.

## Existing source nodes

| Node | Canonical source | Owns |
|---|---|---|
| Global tokens | `tokens.css` | Pair A/B, tier metrics, typography tokens, stroke/focus variables, rail derivations |
| Shared control shell | `studio-controls.css` | Base control geometry, shared split shells and common state styling |
| Rails / icon Elements | `studio-rail-elements.js/css` | Rail factories, glyph placement, divider/rail behavior |
| Buttons | `studio-button.js`, `app.js` | Button behavior and supported split variants |
| Text fields | `app.js`, text-box sources | Input, textarea, text-box behavior |
| Dropdown / segmented selectors | `app.js`, `playlist-dropdown.js`, segmented-control sources | Selection, menu, keyboard interaction |
| Labels and reusable Elements | `field-labels.js`, `open-label.js`, `side-labels.js`, `studio-reusable-elements.js` | Reusable labels and extracted visual/structural Elements |
| Badges / tags | `badges.js`, `closeable-badges.js`, `editable-closeable-badges.js`, spectrum tag sources | Semantic status and metadata labels |
| Progress | `studio-fillbar.js`, slider/number controls | Progress, numeric feedback and user-adjustable values |
| Task completion | `interactive-checklist.js` | Checkbox-based task completion and completion feedback |
| Board composition | `kanban-composition.js`, `divided-cell-buttons.js`, `stat-grid.js`, `initials-rail.js` | Board/column/card building blocks, metrics and ownership markers |
| Thumbnail/media | `studio-thumbnail-container.js`, thumbnail artwork and image display sources | Media identity, image aspect ratio and preview surface |
| Vault assets | `vault-asset-grid.js`, `vault-split-grid.js` | Asset listing, selection, metadata and tags |
| Calendar/date-time | `publish-bar.js`, `calendar-thumbnail-event-chip.js` | Date/time selection and thumbnail event chip |
| AI | `ai-components.js` | Existing AI-related control/module primitives |
| Toolbox/modules | `toolbox-modules.js`, module control sources | Tool grouping and module shell |
| Overlays/feedback | `overlays-feedback.js` | Tooltip, popover, modal, drawer, alert and toast foundations |

## Proposed dependency graph

```mermaid
flowchart TD
  TOK[Global tokens: Pair A/B + 8 tiers] --> SHELL[Shared control shell]
  SHELL --> RAIL[Canonical rails and icon Elements]
  SHELL --> FIELD[Text inputs / textareas]
  SHELL --> SELECT[Dropdowns / segmented controls]
  SHELL --> BADGE[Badges / status Elements]
  SHELL --> PROGRESS[FillBar / numeric controls]
  THUMB[Thumbnail Container / image display] --> PI[Project Inspector]
  FIELD --> PI
  BADGE --> PI
  SELECT --> PI
  RAIL --> PI
  CHECK[Interactive Checklist] --> TASK[Project Task Unit]
  KANBAN[Kanban / stat grid / ownership rail] --> TASK
  BADGE --> TASK
  AI[AI components] --> SUG[AI Suggestion Review]
  FIELD --> SUG
  BADGE --> SUG
  OVERLAY[Overlay / feedback primitives] --> SUG
  PUBLISH[Publisher Bar / date-time controls] --> CAL[Project Calendar Surface]
  EVENT[Calendar Thumbnail Event Chip] --> AGENDA[Agenda / Event Item]
  BADGE --> AGENDA
  THUMB --> AGENDA
  CAL --> AGENDA
  BADGE --> LIFE[ContentBuild Lifecycle Step]
  RAIL --> LIFE
  PROGRESS --> READY[Publishing Readiness Summary]
  CHECK --> READY
  BADGE --> READY
  SELECT --> VAR[Asset Variant Decision]
  VAULT[Vault Asset Grid / Thumbnail] --> VAR
  TOOL[Toolbox / Subtoolbox modules] --> LAUNCH[Specialist Tool Launcher + Handoff]
  OVERLAY --> LAUNCH
  BADGE --> LAUNCH
```

## Component-level dependency contracts

| Proposed component | Existing dependencies | New responsibility owned by proposal | Do not duplicate |
|---|---|---|---|
| Project Inspector | Thumbnail Container, TextInput/TextArea, dropdowns, badges, rails, overlay/drawer | Project selection/inspection context, editable project metadata grouping, save/close and responsive inspector behavior | Fields, buttons, thumbnail, modal/drawer base |
| Project Task Unit | Interactive Checklist, Kanban building blocks, badges, initials rail, date controls, buttons | Task identity + status + priority + due/owner context and task-level actions | Checkbox, badge, date picker, generic card shell |
| AI Suggestion Review | AI components, TextArea/TextInput, labels, badges, buttons, overlays | Proposed-vs-accepted boundary, rationale/evidence inspection, accept/dismiss/review state transitions | AI generation engine, generic fields, buttons, evidence data store |
| Project Calendar Surface | Publisher Bar, event chip, dropdowns, buttons, overlays, task/project identity | Month/week/agenda navigation, event stream presentation, event selection and responsive density | Independent calendar event engine, new date picker |
| Agenda/Event Item | Event chip, badges, thumbnail, rails/buttons, labels | Project/event identity, time/date, status, selection and reschedule affordance | Event chip geometry, date/time primitive |
| ContentBuild Lifecycle Step | Badges, labels, rails, progress Elements, module/header primitives | Lifecycle state semantics, progression/blocked state and next-step context | Generic badge, progress bar, button |
| Publishing Readiness Summary | Checklist, FillBar, stat grid, badges, Publisher Bar | Aggregate required/optional gates, blockers, schedule and publish-ready decision | Checklist engine, progress engine, generic status badge |
| Asset Variant Decision | Vault grid, Thumbnail Container, segmented controls/dropdowns, badges | Compare/select canonical variants and expose selected/revision state | Asset store, thumbnail renderer, generic selector |
| Specialist Tool Launcher + Handoff | Toolbox/Subtoolbox, buttons, badges, labels, overlays | Individual tool discoverability, capability/requirements, dependency explanation and project-context payload handoff | Tool registry, tool implementation, backend handoff service |

## Data relationships that the UI must preserve

```text
Project
  └── ContentBuild (one canonical content build)
        ├── Video Package (same ContentBuild identity)
        ├── Asset Engine assets / variants
        ├── Vault references (Vault remains asset owner)
        ├── Editor / storyboard work
        └── Publishing Package / YouTube binding
```

The visual gallery may display these relationships, but must not implement or imply a second persistence model. A project handoff carries the project identifier and the appropriate canonical context; it does not copy specialist tool state into a generic launcher.

## Composition ownership

| Composition | Owns | Children retain ownership of |
|---|---|---|
| Project Inspector | Inspector layout, responsive side-panel/full-screen mode, section grouping, save/close orchestration | Field geometry, labels, badges, thumbnail and button behavior |
| Project Calendar Surface | Calendar/agenda arrangement, navigation layout, responsive density and event selection | Event item semantics, date/time controls, badge/thumbnail geometry |
| Publishing Readiness Summary | Gate aggregation, layout, summary/blocked decision and relation to publishing state | Checklist, progress, badges, action controls |
| Specialist Tool Launcher | Discovery arrangement, capability grouping and handoff orchestration | Each specialist tool identity, its own control family and its own availability contract |

## Risk and integration boundaries

- Calendar composition consumes the shared event engine; no new parallel event model.
- Project identity and ContentBuild identity must not diverge visually or semantically.
- Asset variants remain Vault/Asset Engine-owned records.
- Handoff payloads must preserve project context and target tool identity.
- Embedded Toolbox behavior must be explicit; do not use descendant CSS to strip child borders or shells as a permanent integration strategy.
- Mobile layout must switch to semantic agenda/one-lane/full-screen-inspector patterns rather than forcing desktop canvases into horizontal overflow.
