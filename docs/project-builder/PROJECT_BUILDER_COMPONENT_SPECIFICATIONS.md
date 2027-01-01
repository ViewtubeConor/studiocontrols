# Project Builder Component Specifications

**Status:** Proposed design contracts for the nine verified design-exploration gaps.  
**Implementation:** Not started; production implementation requires design approval.  
**Global inheritance:** All components inherit the canonical Studio Controls source of truth and executable tokens.

## Shared contract for every specification

- White surfaces, black structural outlines/type, Inter, canonical uppercase/weight/text-format behavior.
- Pair A / Primary and Pair B / Secondary are inherited by role. No component-specific palette.
- All eight tiers are considered: Micro, Mini, Compact, Medium, Standard, Supreme, Macro, Titanic.
- Shared rails, split shells, focus treatment, labels, icons and badges are consumed from their canonical owners.
- Relevant states use the existing global interaction model.
- Keyboard access, visible focus, semantic names, reduced motion and responsive behavior are required.
- Any composition declares an immutable reference tier, explicit scaling policy and immutable child-origin tiers. Fixed exceptions are property-scoped.
- The design exploration is not a production component implementation.

## 1. Project Inspector

**Type:** Composition gap  
**Purpose / user problem:** Let the user inspect and edit one active project without losing project identity or context.  
**Primary function:** Select/open a project, display its identity and associated planning/build/package context, and expose project-level actions.  
**Secondary functions:** Edit supported metadata; inspect thumbnail/media; expose lifecycle, schedule and readiness; close/save; adapt between desktop inspector and mobile full-screen sheet.  
**Information:** Project title, thumbnail, project status, planning summary, linked ContentBuild/Video Package identity, next deadline, readiness and available actions.  
**Interactions:** Open from project selector, board card or calendar event; change project; edit supported fields; save/cancel; open related specialist destinations.  
**States:** Empty selection, loading, populated, dirty, saving, saved, validation error, unavailable project.  
**Inputs / outputs:** Input = project reference + authorized editable fields. Output = selected project reference and edit intent; persistence remains outside the prototype.  
**Accessibility:** Named complementary/dialog region as appropriate; labelled controls; focus trap only for modal/full-screen modal mode; focus restoration; keyboard close and save.  
**Responsive:** Desktop side inspector; mobile full-screen sheet; preserve sticky actions and bounded internal scrolling.  
**Relations / reuse:** Thumbnail Container, fields, badges, labels, dropdowns, buttons, rails, overlays.  
**Tier behavior:** Inspector composition has an explicit Standard reference blueprint; child tiers remain declared in the blueprint and resolve from original metrics. At smaller tiers content density changes semantically before text becomes illegible.

## 2. Project Task Unit

**Type:** Compound gap (conditional on prototype requiring unified task metadata; checklist and Kanban primitives already exist)  
**Purpose:** Present one actionable project task with its planning metadata in any project context.  
**Primary function:** Change completion/status and open task details.  
**Secondary functions:** Show priority, due date, owner where supported, blocker and related goal.  
**Information:** Task title, status, priority, deadline, owner, completion and blocker context.  
**Interactions:** Complete/reopen, edit, change priority/status, inspect, open related item.  
**States:** Open, in progress, completed, blocked, overdue, selected, disabled.  
**Inputs / outputs:** Task record in; task status/metadata intent out. Assignment is only shown when the source data supports it.  
**Accessibility:** Native checkbox/button semantics, separate accessible names for actions, no color-only status.  
**Responsive:** Compact task summary in dense board; expanded details in inspector; stack metadata rather than clip.  
**Reuse:** Interactive Checklist, Kanban building blocks, badges, initials rail, date controls, buttons.  
**Tier behavior:** Task's child primitives retain original tiers; composition layout uses declared scaling policy and canonical tier resolution.

## 3. AI Suggestion Review

**Type:** Compound gap  
**Purpose:** Make generated suggestions inspectable and explicitly distinct from accepted project data.  
**Primary function:** Accept, dismiss or defer a suggestion after review.  
**Secondary functions:** Inspect rationale, source/evidence, category, confidence/limitations and generation context.  
**Information:** Suggested change, target field/entity, rationale, source evidence, generated timestamp/context, confidence boundary and review state.  
**Interactions:** Expand evidence/rationale; accept; dismiss with optional reason; defer; compare before/after; open source.  
**States:** Generating, ready for review, accepted, dismissed, deferred, stale, evidence missing, generation error.  
**Inputs / outputs:** Suggestion record + source references in; explicit review decision and accepted payload intent out. Accepted data must be a separate state transition, never implied by rendering.  
**Accessibility:** State announced via live region where appropriate; buttons have explicit verbs; rationale/evidence is keyboard reachable.  
**Responsive:** Review queue and detail view may collapse into sequential mobile inspection.  
**Reuse:** AI components, fields, badges, labels, buttons, overlays.  
**Tier behavior:** Controls scale with the selected tier; dense evidence is progressively disclosed rather than reduced below legibility.

## 4. Project Calendar Surface

**Type:** Composition gap  
**Purpose:** Present project deadlines, milestones, reviews, manual events and publish events through one calendar surface.  
**Primary function:** Navigate calendar periods and inspect/select events.  
**Secondary functions:** Switch month/week/agenda; show unscheduled work; move/reschedule events where supported; open Project Inspector.  
**Information:** Date, event type, project identity, status, time/window, scheduling state and conflict/blocker cues.  
**Interactions:** Navigate period, switch view, select event/day, open inspector, schedule/reschedule when supported.  
**States:** Default, selected date, selected event, empty day, unscheduled, loading, stale, error.  
**Inputs / outputs:** Canonical event stream in; event selection/reschedule intent out. Do not create a second event engine.  
**Accessibility:** Calendar grid semantics and keyboard navigation for month view; agenda list semantics for agenda view; event type/status announced in text.  
**Responsive:** Desktop month/week/agenda; mobile agenda/day-first default; avoid fixed-width calendar canvas.  
**Reuse:** Publisher Bar/date-time controls, event chip, project identity, badges, buttons and overlays.  
**Tier behavior:** Calendar composition reference tier is explicit; event child tiers remain immutable origins; responsive density is a composition-owned property.

## 5. Agenda / Event Item

**Type:** Compound gap  
**Purpose:** Represent one calendar event consistently in agenda, selected-day, compact Toolbox and inspector contexts.  
**Primary function:** Identify and open an event.  
**Secondary functions:** Show schedule, type, linked project, readiness/status and supported reschedule affordance.  
**Information:** Event label, date/time, event kind, project identity, status.  
**Interactions:** Select/open; reschedule where permitted; open linked project.  
**States:** Scheduled, unscheduled, selected, completed, overdue, blocked, disabled.  
**Inputs / outputs:** Canonical event reference in; event selection/reschedule intent out.  
**Accessibility:** Button/list-item semantics; full event description available to assistive technology.  
**Responsive:** Density variants for month cell, agenda and inspector; never hide essential event identity.  
**Reuse:** Calendar event chip, badges, thumbnail, labels, buttons/rails.  
**Tier behavior:** Child event-chip metrics remain canonical; parent composition declares any preserve-ratio policy.

## 6. ContentBuild Lifecycle Step

**Type:** Missing component  
**Purpose:** Explain one lifecycle stage of the project's canonical ContentBuild and whether it can advance.  
**Primary function:** Communicate current stage and state.  
**Secondary functions:** Expose prerequisite, blocker, output artifact and next action.  
**Information:** Stage identity, state, progress, dependencies, output and next stage.  
**Interactions:** Inspect stage; open owning tool; retry/continue where supported.  
**States:** Not started, active, complete, blocked, skipped, stale, error.  
**Inputs / outputs:** ContentBuild lifecycle projection in; navigation/continue intent out.  
**Accessibility:** Stage name and state in text; relationship order conveyed semantically, not by color alone.  
**Responsive:** Horizontal or vertical progression can vary by available space; preserve stage sequence.  
**Reuse:** Badges, labels, rails, progress Elements and module primitives.  
**Tier behavior:** A component, not a composition; all tier-owned typography, icon and stroke dimensions inherit from global tokens.

## 7. Publishing Readiness Summary

**Type:** Compound gap  
**Purpose:** Tell the user whether a Video Package is ready to publish and what prevents readiness.  
**Primary function:** Summarize required/optional gates and current publish readiness.  
**Secondary functions:** Reveal blockers, missing metadata/assets, schedule and binding status; link to the owning tool.  
**Information:** Readiness outcome, required gate completion, optional recommendations, blockers, schedule and YouTube binding.  
**Interactions:** Inspect gate; open owning tool; resolve requirement; refresh status where supported.  
**States:** Ready, needs attention, blocked, scheduled, publishing, published, stale, error.  
**Inputs / outputs:** Video Package + requirement projection in; navigation/resolution intent out.  
**Accessibility:** Summary text and individual gate labels; progress not conveyed by color alone.  
**Responsive:** Summary remains concise; details can expand into a sequential gate list.  
**Reuse:** Interactive Checklist, FillBar, stat grid, badges, Publisher Bar and buttons.  
**Tier behavior:** Composition declares reference tier and policy; each child retains origin tier; only composition-owned spacing/layout scales.

## 8. Asset Variant Decision

**Type:** Compound / variant gap  
**Purpose:** Compare and select the canonical asset variant for a project or package slot.  
**Primary function:** Select one variant and expose which is currently canonical/selected.  
**Secondary functions:** Preview, inspect dimensions/type/revision/readiness, open in Vault and compare alternatives.  
**Information:** Asset identity, variant label, preview, type/format, revision, readiness and selected state.  
**Interactions:** Select, compare, inspect, open in Vault; do not mutate asset ownership.  
**States:** Available, selected, candidate, superseded, processing, failed, missing.  
**Inputs / outputs:** Vault-owned asset/variant references in; selected variant reference out.  
**Accessibility:** Each variant has a named selection control and preview alternative; selection announced.  
**Responsive:** Side-by-side comparison on wide screens; sequential variant inspection on narrow screens.  
**Reuse:** Vault Asset Grid, Thumbnail Container, segmented controls/dropdowns and badges.  
**Tier behavior:** The selection controls and thumbnail child geometry use their own canonical tier metrics; composition reference/policy is explicit.

## 9. Specialist Tool Launcher & Handoff

**Type:** Compound gap  
**Purpose:** Keep each specialist tool independently discoverable and launchable with relevant project context.  
**Primary function:** Launch one named specialist tool.  
**Secondary functions:** Explain capability, prerequisites, dependency, availability and handoff payload.  
**Information:** Tool identity, description, capability, status, dependencies, project context and destination.  
**Interactions:** Inspect tool; launch; hand off active project/context; resolve missing prerequisite or show disabled reason.  
**States:** Available, active, blocked, unavailable, launching, handed off, error.  
**Inputs / outputs:** Tool registry entry + active project context in; destination tool ID and project-context handoff intent out.  
**Accessibility:** Each tool has a unique accessible name and capability description; disabled reason is exposed; keyboard launch.  
**Responsive:** Specialist entries remain individually discoverable; compact Toolbox mode may reduce detail but not collapse tools into generic master categories.  
**Reuse:** Toolbox/Subtoolbox modules, buttons, badges, labels, overlays.  
**Tier behavior:** Tool entry's child controls follow global tiers; any compound declares reference tier and scaling policy.