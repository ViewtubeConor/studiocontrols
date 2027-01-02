# PROJECT BUILDER COMPONENT AUDIT

**Repository:** ViewtubeConor/studiocontrols  
**Branch target:** feature/project-builder-component-design-exploration  
**Date:** 2027-01-01  
**Status:** Design-exploration audit (no production implementation)  
**Source of truth:** Current main + `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` + functional requirements from Project Builder brief

## 1. Purpose

Map every Project Builder functional requirement to existing Studio Controls primitives, compounds, or compositions. Classify genuine gaps. Produce three distinct design directions only for verified gaps. Reuse existing material wherever possible.

## 2. Global defaults (mandatory for all designs)

- Light mode, white surfaces, black outlines & typography, neo-brutalist language, Inter, weight 1000, uppercase labels by default.
- Exact 8 tiers: Micro (12px) → Mini (20) → Compact (28) → Medium (36) → Standard (44) → Supreme (60) → Macro (76) → Titanic (92).
- Pair A / Pair B inheritance; no hardcoded palette colors for roles that should inherit.
- Shared split geometry, rail face = height − 2×stroke, track = face + stroke.
- States only where functionally required; focus from global tokens.
- Composition scaling follows declared immutable reference tier + explicit policy; children keep original tiers.

## 3. Existing capability summary (high-confidence reuse)

| Area | Existing assets | Classification |
|------|-----------------|---------------|
| Image / thumbnail frames | `studio-image-display` (16:9, 1:1, 9:16) | EXISTS |
| Calendar event chip | `calendar-thumbnail-event-chip` (all 8 tiers + 16:9 media exception) | EXISTS |
| Progress / fill | `StudioFillBar` + interactive checklist completion bar | EXISTS |
| Badges / tags / closeable | Closeable badges, editable/ranked, spectrum tags | EXISTS |
| Modules / headers | Top-split, collapsing, toolbox modules | EXISTS |
| AI surface fragments | `ai-components.css/js` | EXISTS — REFINEMENT NEEDED for Project Builder suggestion review |
| Publisher / scheduling surface | Publisher Bar (Dropdowns primary, Composition secondary) | EXISTS |
| Vault asset presentation | Vault Asset Grid + Vault Split Grid | EXISTS |
| Rails, chevrons, icon cells, binary switches, segmented, dropdowns, text fields | Full primitive library | EXISTS |
| Side labels, field labels | Present | EXISTS |

## 4. Domain-by-domain gap classification

### A. Project identity and media

| Requirement | Classification | Notes / reuse |
|-------------|----------------|---------------|
| Project identity (name + status + thumbnail) | MISSING COMPOUND | Compose image-display + field labels + badges + status |
| Project thumbnail preview | EXISTS (image-display) | Needs Project Builder action rail variant |
| Thumbnail action rail | MISSING VARIANT | Reuse square rail elements + split geometry |
| Project selector | MISSING COMPONENT | Dropdown / segmented + identity preview |
| Project media preview | EXISTS (with refinement) | Larger composition around image-display |
| Content identity | MISSING COMPOUND | Similar to project identity but content-scoped |
| Project context indicators | MISSING ELEMENT / BADGE VARIANT | Status, readiness, lifecycle chips |

### B. Project planning

| Requirement | Classification | Notes |
|-------------|----------------|-------|
| Task | MISSING COMPONENT | Checklist item exists; full task card with ownership/priority/deadline does not |
| Goal | EXISTS — REFINEMENT NEEDED | Compose FillBar, stat grid and checklist; no second generic goal/progress primitive. |
| Progress | EXISTS (FillBar + checklist) | May need planning-specific readout |
| Priority | MISSING ELEMENT / BADGE | Spectrum or ranked badge possible |
| Deadline | MISSING ELEMENT | Date + urgency treatment |
| Readiness | MISSING ELEMENT | |
| Lifecycle status | MISSING ELEMENT / BADGE | |
| Planning category | MISSING ELEMENT | |
| Task completion | EXISTS (checklist) | |
| Task assignment / ownership | MISSING ELEMENT | Initials rail exists; ownership compound does not |

### C. AI generation and review

| Requirement | Classification | Notes |
|-------------|----------------|-------|
| Generation action | EXISTS — REFINEMENT NEEDED | AI components present; needs clear Project Builder action |
| Generation status | MISSING ELEMENT | Loading / streaming / complete / failed |
| Suggestion item | MISSING COMPONENT | Distinct from accepted project data |
| Suggestion review | MISSING COMPOUND | Inspect + accept/dismiss |
| Accept / dismiss actions | EXISTS (buttons + closeable) | Needs suggestion-specific pairing |
| Generation context | MISSING ELEMENT | Source / evidence indicators |
| Source and evidence indicators | MISSING ELEMENT | |
| Rationale and categorization | MISSING ELEMENT | |

### D. Calendar and scheduling

| Requirement | Classification | Notes |
|-------------|----------------|-------|
| Calendar day | MISSING COMPONENT | Day cell for month view |
| Calendar event | EXISTS (event chip) | Needs denser and selected-event variants |
| Event status | MISSING VARIANT | |
| Calendar navigation | EXISTS (chevrons, rails) | Composition needed |
| Agenda item | MISSING COMPONENT | |
| Date selection | EXISTS (Publisher Bar fragments + location/date patterns) | |
| Scheduling controls | EXISTS (Publisher Bar) | |
| Unscheduled item | MISSING ELEMENT | |
| Event inspection | MISSING COMPOUND | |

### E. Content and publishing

| Requirement | Classification | Notes |
|-------------|----------------|-------|
| ContentBuild lifecycle step | MISSING ELEMENT / STEP INDICATOR | |
| Video Package status | MISSING ELEMENT | |
| Metadata field | EXISTS (text fields + labels) | |
| Asset item | EXISTS (Vault grids) | |
| Asset variant selector | EXISTS — REFINEMENT NEEDED | Reuse Vault asset identity + segmented controls/dropdowns; keep asset ownership in Vault. |
| Asset readiness | MISSING ELEMENT | |
| Publishing requirement | MISSING ELEMENT | |
| Publishing readiness | MISSING ELEMENT | |
| Revision context | MISSING ELEMENT | |
| YouTube binding context | MISSING ELEMENT | |

### F. Studio Hub tools and capabilities

| Requirement | Classification | Notes |
|-------------|----------------|-------|
| Tool identity | MISSING COMPONENT | Distinct from generic module header |
| Tool description | MISSING ELEMENT | |
| Tool capability | MISSING ELEMENT | |
| Tool status | MISSING ELEMENT | |
| Tool launcher | MISSING COMPONENT | |
| Tool detail inspector | MISSING COMPOUND | |
| Handoff action | MISSING ELEMENT | |
| Dependency indicator | MISSING ELEMENT | |
| Project-context handoff | MISSING COMPOUND | |

## 5. Genuine gaps selected for three-direction design

Priority gaps that require new design exploration (not pure composition of existing parts):

1. **ProjectIdentityCard** (compound)
2. **ProjectSelector** (component)
3. **TaskItem** (component)
4. **SuggestionItem** + **SuggestionReview** (compound)
5. **GenerationStatus** (element)
6. **CalendarDay** (component)
7. **AgendaItem** (component)
8. **LifecycleStep** / **ContentBuildStep** (element)
9. **PublishingReadiness** (element / compound)
10. **ToolLauncher** + **ToolIdentity** (component)
11. **ThumbnailActionRail** (variant / element set)
12. **ContextIndicator** / status chip family extensions

## 5A. Additional verified composition-level gaps

13. **ProjectInspector** (composition): the Project resource reference calls for a canonical side-panel/full-screen inspector; this is not present as a verified reusable composition in the current Studio Controls inventory.
14. **ProjectCalendarSurface** (composition): Publisher Bar and event-chip foundations exist, but no complete Project Builder calendar surface is verified in the current library. It must consume the shared event engine, not create a parallel calendar model.

The gallery therefore contains 14 design entries: the 12 item-level gaps above plus these two composition-level gaps. The Project Calendar Surface coordinates CalendarDay and AgendaItem; it does not replace either.

## 5B. Evidence boundary and prototype recovery

The earlier Project Builder workspace prototype was previously generated as `project-builder-workspace.html`. Its prior handoff summary describes eight workspace sections and local interactions for project/toolbox, project/task/goal creation, AI suggestions, calendar, lifecycle, package/assets and Studio Hub. The artifact bytes were not mounted in this execution environment and an exact filename search did not locate a Library copy. Therefore this audit uses the user's functional brief and recovered Project architecture references; it does not claim a direct line-by-line prototype inspection. Restore the exact prototype before parity sign-off.

## 6. Explicit non-gaps (do not redesign)

- Core image-display, fill bars, closeable badges, spectrum tags, rail elements, binary switches, segmented controls, text inputs, dropdowns, Publisher Bar, Vault grids, interactive checklist, field labels, modules.
- Global tokens, 8-tier system, Pair A/B, focus geometry, typography system.

## 7. Dependency map (summary)

See `PROJECT_BUILDER_COMPONENT_DEPENDENCY_MAP.md`.

## 8. Next deliverables

- Full dependency map
- Component specifications (functional only)
- Three-direction design catalog
- Interactive HTML exploration
- Compliance and design-review documents
- Feature branch + PR

**Guiding rule:** Function is specified; visual construction is explored in three directions. No wireframe prescription.
