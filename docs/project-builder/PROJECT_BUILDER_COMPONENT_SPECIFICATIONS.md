# PROJECT BUILDER COMPONENT SPECIFICATIONS

**Status:** Functional specifications only. Visual construction is explored in three directions in the design catalog and HTML exploration.  
**Date:** 2027-01-01

Each specification defines *what* the component must accomplish. Layout, internal arrangement, visual metaphor, and exact construction are left open for Design A / B / C.

---

## 1. ProjectIdentityCard (Compound)

- **Purpose:** Identify a project at a glance and provide entry points to its media and actions.
- **User problem:** Users need to distinguish projects quickly in lists, toolbox, and workspace contexts without losing status or media context.
- **Primary function:** Display project name, thumbnail, and key status.
- **Secondary functions:** Trigger thumbnail actions, open project, show compact vs expanded forms.
- **Information communicated:** Name, visual identity, lifecycle/readiness/status, optional owner or progress.
- **Interactions:** Select, open, hover preview, action rail activation, keyboard focus.
- **Relevant states:** Default, hover, selected, disabled, loading thumbnail, error media.
- **Required content:** Thumbnail (or placeholder), title, at least one status indicator.
- **Inputs / outputs:** Project data object → rendered identity; selection and action events out.
- **Accessibility:** Role appropriate to context (button or article), labelled by name, action rail keyboard operable.
- **Responsive:** Compact Toolbox form and larger workspace form; all 8 tiers.
- **Relationships:** Consumes image-display and rails; feeds ProjectSelector and media preview.
- **Type:** Compound.
- **Existing primitives to reuse:** studio-image-display, field labels, badges/chips, square rails.
- **Size-tier behavior:** All eight tiers; internal primitives keep their own tier contracts under composition policy.

---

## 2. ProjectSelector (Component)

- **Purpose:** Choose among projects while preserving identity recognition.
- **Primary function:** Open list or segmented set of projects and commit a selection.
- **Secondary:** Search/filter if list is long, show currently selected identity.
- **States:** Closed, open, selected, disabled, loading list.
- **Reuse:** Dropdown or segmented + compact ProjectIdentityCard or identity preview.
- **Type:** Component.

---

## 3. TaskItem (Component)

- **Purpose:** Represent a single planning task with enough context for prioritization and completion.
- **User problem:** Tasks need priority, deadline, ownership, and completion state visible without opening a full detail view.
- **Primary function:** Show task title + completion toggle + priority + deadline + owner.
- **Secondary:** Expand for notes, reassign, change priority.
- **States:** Incomplete, complete, overdue, selected, disabled, loading.
- **Reuse:** Checklist binary, ranked/spectrum badges, initials rail, date treatment, FillBar if progress is multi-step.
- **Type:** Component (or dense compound).

---

## 4. SuggestionItem + SuggestionReview (Compound)

- **Purpose:** Present an AI-generated suggestion distinctly from accepted project data and support accept / dismiss / inspect.
- **Primary function:** Display suggestion content + generation status + accept/dismiss.
- **Secondary:** Show source/evidence, rationale, categorization.
- **Critical:** Must never be visually confusable with confirmed project data.
- **States:** Pending, accepted, dismissed, loading, error, expanded review.
- **Reuse:** Buttons, closeable patterns, AI surface fragments, status elements.
- **Type:** Compound.

---

## 5. GenerationStatus (Element)

- **Purpose:** Communicate generation lifecycle clearly (idle, running, streaming, complete, failed).
- **Must not be decorative.** Functional state only.
- **States:** Idle, running/loading, success, error, cancelled.
- **Type:** Element.

---

## 6. CalendarDay (Component)

- **Purpose:** Represent one day in a month or dense calendar view, showing presence of events and selection.
- **Primary:** Day number + event presence indicators + selection/today treatment.
- **Secondary:** Host one or more event chips at higher tiers or on expand.
- **States:** Default, today, selected, has-events, disabled, outside-month.
- **Reuse:** Event chip as child; typography and selection geometry from system.
- **Type:** Component.

---

## 7. AgendaItem (Component)

- **Purpose:** Linear list representation of a scheduled event for agenda views.
- **Information:** Time, title, status, optional project link.
- **States:** Default, selected, past, upcoming, cancelled.
- **Type:** Component.

---

## 8. LifecycleStep / ContentBuildStep (Element)

- **Purpose:** Show position in a multi-step content or project lifecycle (e.g. Draft → Review → Package → Publish).
- **Primary:** Current step identity + completion of prior steps.
- **States:** Upcoming, current, complete, blocked, error.
- **Type:** Element (can be composed into a steppers compound).

---

## 9. PublishingReadiness (Element / Compound)

- **Purpose:** Answer “is this ready to publish?” with requirements checklist and overall status.
- **Primary:** Aggregate readiness + missing requirements.
- **Reuse:** Checklist pattern, status badges, Publisher Bar relationship.
- **Type:** Compound preferred.

---

## 10. ToolLauncher + ToolIdentity (Component)

- **Purpose:** Make specialist Studio Hub tools independently discoverable and launchable in project context.
- **Primary:** Tool name, short capability statement, status, launch action.
- **Secondary:** Dependency indicators, handoff to project.
- **Do not merge multiple specialist tools into generic master tools.**
- **Type:** Component.

---

## 11. ThumbnailActionRail (Variant / Element set)

- **Purpose:** Contextual actions on a project or media thumbnail (replace, open, edit, favorite, etc.).
- **Reuse:** Canonical square rails and split geometry exclusively.
- **Type:** Variant of rail elements.

---

## 12. ContextIndicator family extensions

- **Purpose:** Compact status, readiness, lifecycle, priority, and category indicators that inherit Pair A/B and spectrum rules.
- **Prefer extension of existing badge / spectrum / ranked systems over new unrelated chip languages.**

---

All specifications inherit global defaults, 8-tier support (or declared subset with reason), Pair A/B, accessibility, and keyboard operability. Visual form is not prescribed.


## 10. Project Identity Card

**Type:** Missing compound. **Purpose:** Identify a project consistently in workspace, compact Toolbox and calendar contexts. **Primary function:** Communicate project name, thumbnail and active lifecycle/status. **Secondary functions:** Show linked build/package identity and supported context indicators. **Information:** Project title, project reference, thumbnail, category, status and selected state. **Interactions:** Open/select project; open media actions when supported. **States:** Default, selected, missing media, archived/unavailable. **Inputs/outputs:** Project reference in; selection/open intent out. **Accessibility:** Project name and state are text; thumbnail has useful alternative text or is decorative when redundant. **Responsive:** Compact identity in Toolbox; richer identity in workspace. **Reuse:** Thumbnail Container, labels, badges and rails. **Tier behavior:** Child media ratio and child controls retain their own canonical geometry; parent composition has an explicit reference tier.

## 11. Project Selector

**Type:** Missing component/variant. **Purpose:** Switch active project without ambiguity. **Primary function:** Search/select project. **Secondary functions:** Preview project identity/status before switching. **Information:** Name, thumbnail, status and optional recent/active metadata. **Interactions:** Open, search, navigate, select, clear where allowed. **States:** Closed, expanded, searching, selected, empty, disabled. **Inputs/outputs:** Project collection + current ID in; selected project ID out. **Accessibility:** Combobox/listbox semantics, keyboard arrows, Enter/Escape, clear accessible name. **Responsive:** Full-width dropdown or compact Toolbox selector. **Reuse:** Canonical dropdown and segmented controls; identity preview is a compound. **Tier behavior:** Selector shell and rails inherit global tier; menu rows resolve using canonical family tokens.

## 12. Thumbnail Action Rail

**Type:** Missing variant / Element set. **Purpose:** Expose actions for the currently displayed project media. **Primary function:** Invoke supported media actions. **Secondary functions:** Show unavailable/disabled actions with reasons. **Information:** Action identity, media target and availability. **Interactions:** Inspect, replace, open or edit according to source capabilities. **States:** Default, hover, focus, active, disabled. **Inputs/outputs:** Media reference + action availability in; action intent out. **Accessibility:** Every icon-only action has a unique accessible name and keyboard target. **Responsive:** May collapse to fewer visible actions with an overflow mechanism; actions remain reachable. **Reuse:** Canonical square rails and split geometry. **Tier behavior:** Rail size, icon metrics, stroke and divider derive from shared tier tokens; no local rail measurements.

## 13. Project Context Indicator

**Type:** Missing Element / badge variant. **Purpose:** Communicate lifecycle, readiness, category, binding or relationship context compactly. **Primary function:** Expose one semantic context value. **Secondary functions:** Provide a concise explanation on inspection. **Information:** Context label, state, source and optional count. **Interactions:** Informational by default; clickable only when it navigates to a relevant detail. **States:** Neutral, active, blocked, stale, success, unavailable. **Inputs/outputs:** Typed context projection in; optional navigation intent out. **Accessibility:** Visible text and accessible state; color never sole signal. **Responsive:** Compact chip or expanded label/value form. **Reuse:** Badges, spectrum tags and Field Labels. **Tier behavior:** Use canonical badge/label family tier rules and Pair A/B roles.

## 14. Generation Status

**Type:** Missing Element. **Purpose:** Communicate an AI generation run as an operational state, not decoration. **Primary function:** Show queued/running/completed/failed/cancelled. **Secondary functions:** Show progress, step and retry availability where supplied. **Information:** Run state, progress, stage, last update and error/retry context. **Interactions:** Inspect, retry or cancel only when allowed. **States:** Queued, generating, complete, failed, cancelled, stale. **Inputs/outputs:** Generation run projection in; retry/cancel intent out. **Accessibility:** Progress uses progress semantics; state announced; error text linked to status. **Responsive:** Compact status strip or expanded progress detail. **Reuse:** FillBar, badges, status Elements and action rails. **Tier behavior:** Inherit global height/type/icon/stroke; no independent progress geometry.

## 15. Calendar Day

**Type:** Missing component. **Purpose:** Represent one day in a calendar surface with date, today/selected state and event summary. **Primary function:** Select day and inspect its events. **Secondary functions:** Communicate event density and empty/disabled state. **Information:** Date, weekday context when needed, event count and accessible event summary. **Interactions:** Select date; open event list. **States:** Default, today, selected, has events, empty, disabled. **Inputs/outputs:** Date + events in; selected date out. **Accessibility:** Gridcell semantics and keyboard navigation in month view; day name/date announced. **Responsive:** Month cell on desktop; agenda/day representation on mobile. **Reuse:** Calendar event chip, badges, typography and shared geometry. **Tier behavior:** Calendar composition owns layout; day-cell children use canonical tier metrics and explicit family sizing.

