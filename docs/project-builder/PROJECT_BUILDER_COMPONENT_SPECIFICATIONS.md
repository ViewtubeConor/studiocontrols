# PROJECT BUILDER COMPONENT SPECIFICATIONS

**Date:** 2027-01-01  
**Status:** Functional specifications for 14 design-exploration gaps. Visual construction is deliberately left to Design A/B/C.  
**Implementation boundary:** Proposed only; no production component is implemented by this document.

## Shared contract

All entries inherit the canonical Studio Controls source of truth and executable `tokens.css`. Use light mode, white surfaces, black structural outlines/type, Inter, global text formatting, Pair A/B roles, canonical focus and interaction states, shared rail geometry and all eight tiers. Reuse existing controls. No local palette, typography, focus system, rail formula or tier registry.

For every composition: declare immutable reference tier and explicit policy; preserve original child tiers; resolve to canonical tiers from immutable original metrics; separate composition-owned layout from child-owned geometry/type; declare fixed exceptions property-by-property.

## 1. Project / Content Identity Card — Compound

- **Purpose:** Identify a project or its canonical content package consistently in workspace, compact Toolbox, calendar and publishing contexts.
- **Problem:** Users must distinguish projects quickly without losing media or status context.
- **Primary:** Show project name, thumbnail and key project status.
- **Secondary:** Show linked ContentBuild/package identity, category, owner or progress where supported; expose project/media actions.
- **Information:** Identity scope (project or content), canonical ID, name, thumbnail, status, linked ContentBuild/Video Package references and optional owner/progress.
- **Interactions:** Select/open project; invoke supported thumbnail actions; keyboard focus.
- **States:** Default, hover, selected, disabled, loading thumbnail, missing media, archived.
- **I/O:** Project record in; selection/open/action intents out.
- **Accessibility/responsive:** Name and status exposed as text; action rails have distinct accessible names. Compact Toolbox form and richer workspace form.
- **Reuse/type/tier:** Thumbnail Container/image display, Field Labels, badges, canonical rails. Compound with explicit reference tier and immutable child origins.

## 2. Project Inspector — Composition

- **Purpose:** Inspect and edit one active project without losing project identity or related context.
- **Primary:** Open project details and edit supported fields.
- **Secondary:** Inspect media, planning, lifecycle, schedule, readiness and related destinations.
- **Information:** Project identity, thumbnail, editable metadata, ContentBuild/Video Package identity, deadline, readiness and actions.
- **Interactions:** Open from selector/board/calendar; edit; save/cancel; switch project; navigate to specialist tools.
- **States:** Empty, loading, populated, dirty, saving, saved, validation error, unavailable.
- **I/O:** Project reference + authorized editable values in; selection/edit intents out. Persistence is outside this design prototype.
- **Accessibility/responsive:** Named region/dialog; labelled fields; keyboard close/save; focus restoration. Desktop side inspector, mobile full-screen sheet with bounded scrolling.
- **Reuse/type/tier:** Thumbnail, fields, badges, dropdowns, buttons, rails and overlay/drawer foundations. Composition owns responsive layout; children retain canonical geometry.

## 3. Project Selector — Component / Variant

- **Purpose:** Switch active project without ambiguity.
- **Primary:** Search/navigate/select a project.
- **Secondary:** Preview identity/status before committing the switch.
- **Information:** Project name, thumbnail, status and optional recency.
- **Interactions:** Open, search, navigate, select, clear where permitted.
- **States:** Closed, expanded, searching, selected, empty, disabled.
- **I/O:** Project collection + current ID in; selected project ID out.
- **Accessibility/responsive:** Combobox/listbox keyboard behavior; compact Toolbox and full-width workspace contexts.
- **Reuse/type/tier:** Canonical dropdown/segmented controls plus compact Project Identity Card; component/variant, not a new selector primitive. Menu rows use canonical tier metrics.

## 4. Thumbnail Action Rail — Variant / Element Set

- **Purpose:** Expose actions for the currently displayed project media.
- **Primary:** Invoke supported inspect/open/replace/edit actions.
- **Secondary:** Communicate unavailable actions and reasons.
- **Information:** Action identity, media target and availability.
- **Interactions/states:** Activate; default, hover, focus, active and disabled.
- **I/O:** Media reference + action availability in; action intent out.
- **Accessibility/responsive:** Every icon-only action has a distinct accessible name; narrow layouts may move actions to overflow without hiding access.
- **Reuse/type/tier:** Canonical square rails and split geometry only. Variant/Element set; rail face, stroke, icon and divider metrics inherit from global tokens.

## 5. Project Context Indicator — Element / Badge Variant

- **Purpose:** Communicate lifecycle, readiness, category, binding or relationship context compactly.
- **Primary:** Expose one semantic context value.
- **Secondary:** Provide an explanation or navigation to its owning detail.
- **Information:** Label, state, source and optional count.
- **Interactions/states:** Informational by default; neutral, active, blocked, stale, success, unavailable.
- **I/O:** Typed context projection in; optional navigation intent out.
- **Accessibility/responsive:** Text and accessible state; color is never the only signal. Compact chip or expanded label/value.
- **Reuse/type/tier:** Badges, spectrum tags and Field Labels. Extend existing badge/label family before adding a new primitive.

## 6. Project Task Item — Component / Compound

- **Purpose:** Present one actionable task with its planning metadata.
- **Primary:** Change completion/status and open task details.
- **Secondary:** Show priority, due date, owner where supported, blocker and related goal.
- **Information:** Title, status, priority, deadline, owner, completion and blocker.
- **Interactions/states:** Complete/reopen, inspect, edit supported metadata; open, active, complete, blocked, overdue, selected, disabled.
- **I/O:** Task record in; task status/metadata intent out. Assignment is shown only when source data supports it.
- **Accessibility/responsive:** Native checkbox/button semantics and distinct action names; dense board summary expands into inspector details.
- **Reuse/type/tier:** Interactive Checklist, Kanban building blocks, badges, initials rail, date controls and buttons. Child origins remain immutable.

## 7. AI Suggestion Review — Compound

- **Purpose:** Make generated suggestions inspectable and explicitly distinct from accepted project data.
- **Primary:** Accept, dismiss or defer a suggestion after review.
- **Secondary:** Inspect rationale, evidence, category, confidence/limitations and generation context.
- **Information:** Proposed change, target entity/field, rationale, source evidence, generation context and review state.
- **Interactions/states:** Expand rationale/evidence; accept/dismiss/defer; compare before/after; generating, ready, accepted, dismissed, deferred, stale, evidence-missing, error.
- **I/O:** Suggestion + source references in; explicit review decision out. Rendering a suggestion must never imply acceptance.
- **Accessibility/responsive:** Live status announcement where appropriate; explicit action verbs; mobile review queue/detail sequence.
- **Reuse/type/tier:** Existing AI components, fields, badges, labels, buttons and overlays. Compound; review controls inherit tier and pair roles.

## 8. Generation Status — Element

- **Purpose:** Communicate an AI generation run as an operational state, not decoration.
- **Primary:** Show queued/running/completed/failed/cancelled.
- **Secondary:** Show progress, step, update time and retry/cancel availability where supplied.
- **Information:** Run state, progress, stage and error context.
- **Interactions/states:** Inspect, retry or cancel only when permitted; queued, generating, complete, failed, cancelled, stale.
- **I/O:** Generation-run projection in; retry/cancel intent out.
- **Accessibility/responsive:** Progress semantics and textual state; compact status strip or expanded progress detail.
- **Reuse/type/tier:** FillBar, badges, status Elements and action rails. No independent progress geometry.

## 9. Calendar Day — Component

- **Purpose:** Represent one date in a calendar surface with selection and event summary.
- **Primary:** Select day and inspect its events.
- **Secondary:** Communicate today, event density and empty/disabled state.
- **Information:** Date, weekday context when needed, event count and accessible summary.
- **Interactions/states:** Select date; open event list; default, today, selected, has events, empty, disabled, outside month.
- **I/O:** Date + canonical events in; selected date out.
- **Accessibility/responsive:** Gridcell semantics and keyboard navigation in month view; day/date announced. Month cell on desktop, agenda/day representation on mobile.
- **Reuse/type/tier:** Event chip, badges, typography and shared geometry. Component child metrics remain canonical.

## 10. Agenda / Event Item — Component / Compound

- **Purpose:** Represent one event in agenda, selected-day, compact Toolbox and inspector contexts.
- **Primary:** Identify and open an event.
- **Secondary:** Show time, event type, linked project, status and supported reschedule action.
- **Information:** Event label, date/time, event kind, project identity and state.
- **Interactions/states:** Select/open, inspect, reschedule where permitted; scheduled, unscheduled, selected, completed, overdue, blocked, disabled.
- **I/O:** Canonical event reference in; event selection/reschedule intent out.
- **Accessibility/responsive:** Full event description available to assistive technology; month-cell, agenda and inspector density variants.
- **Reuse/type/tier:** Calendar Event Chip, badges, thumbnail, labels, buttons/rails. Parent composition declares scaling policy.

## 11. Project Calendar Surface — Composition

- **Purpose:** Present project deadlines, milestones, reviews, manual events and publish events through one calendar surface.
- **Primary:** Navigate periods and inspect/select events.
- **Secondary:** Switch month/week/agenda; show unscheduled work; reschedule only where supported; open Project Inspector.
- **Information:** Date, event type, project identity, status, time/window, scheduling state and conflict cues.
- **Interactions/states:** Navigate, switch view, select date/event, inspect; default, selected date/event, empty day, unscheduled, loading, stale, error.
- **I/O:** Shared canonical event stream in; selection/reschedule intent out. Do not create a second event engine.
- **Accessibility/responsive:** Calendar grid keyboard semantics; agenda list semantics; event state announced in text. Desktop month/week/agenda; mobile agenda/day-first.
- **Reuse/type/tier:** Publisher Bar, date/time controls, CalendarDay, AgendaItem, event chip, identity and badges. Explicit composition reference tier and policy.

## 12. ContentBuild Lifecycle Step — Element / Step Component

- **Purpose:** Explain one lifecycle stage and whether it can advance.
- **Primary:** Communicate stage identity and state.
- **Secondary:** Expose prerequisite, blocker, output artifact and next action.
- **Information:** Stage, state, progress, dependencies, output and next stage.
- **Interactions/states:** Inspect; open owning tool; continue/retry where supported; not started, active, complete, blocked, skipped, stale, error.
- **I/O:** ContentBuild lifecycle projection in; navigation/continue intent out.
- **Accessibility/responsive:** Stage name/state in text; order conveyed semantically. Horizontal or vertical sequence preserves stage order.
- **Reuse/type/tier:** Badges, labels, rails, progress Elements and modules. Element/component; global tier-owned geometry and typography.

## 13. Publishing Readiness — Compound

- **Purpose:** Tell the user whether a Video Package is ready to publish and what prevents readiness.
- **Primary:** Summarize required/optional gates and readiness outcome.
- **Secondary:** Reveal blockers, missing metadata/assets, schedule and binding status; link to owning tool.
- **Information:** Readiness, gate completion, recommendations, blockers, schedule and YouTube binding.
- **Interactions/states:** Inspect gate, open owning tool, resolve requirement, refresh where supported; ready, needs attention, blocked, scheduled, publishing, published, stale, error.
- **I/O:** Video Package + requirement projection in; navigation/resolution intent out.
- **Accessibility/responsive:** Summary and individual gates labelled; progress not color-only. Concise summary expands to sequential gates.
- **Reuse/type/tier:** Interactive Checklist, FillBar, stat grid, badges, Publisher Bar and buttons. Composition policy explicit; child origins preserved.

## 14. Specialist Tool Launcher — Component / Compound

- **Purpose:** Keep each specialist tool independently discoverable and launchable with project context.
- **Primary:** Launch one named specialist tool.
- **Secondary:** Explain capability, prerequisites, dependency, availability and handoff payload.
- **Information:** Tool identity, description, capability, status, dependencies, project context and destination.
- **Interactions/states:** Inspect, launch, hand off active project/context, resolve prerequisite; available, active, blocked, unavailable, launching, handed off, error.
- **I/O:** Tool registry entry + active project context in; destination tool ID and context handoff intent out.
- **Accessibility/responsive:** Unique accessible name and capability description; disabled reason exposed; keyboard launch. Tools remain individually discoverable in compact contexts.
- **Reuse/type/tier:** Toolbox/Subtoolbox, buttons, badges, labels and overlays. Tool registry and specialist implementations remain independently owned.

## Explicit reuse / non-gap: Goals and Asset Variant Selection

Goals reuse FillBar, stat grid and Interactive Checklist with goal-specific labels/metadata; do not introduce a second generic progress primitive. Asset variants reuse Vault Asset Grid, Thumbnail Container, segmented controls and dropdowns. Project Builder references and selects Vault-owned asset variants; it must not duplicate the asset store or introduce another generic selector. Add a new variant only if restored prototype inspection demonstrates an uncovered interaction.

## Prototype parity gate

The previously generated `project-builder-workspace.html` artifact was not retrievable in the current execution environment or Library search. These specifications are grounded in the user's functional brief and recovered Project architecture references; direct parity with every prototype action remains pending artifact recovery.
