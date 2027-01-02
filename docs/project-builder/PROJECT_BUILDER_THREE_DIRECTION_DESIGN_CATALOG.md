# PROJECT BUILDER THREE-DIRECTION DESIGN CATALOG

**Date:** 2027-01-01  
**Gallery:** `reference-html/project-builder/project-builder-component-design-exploration.html`  
**Status:** Exploratory; no design is approved.

## Shared direction definitions

- **A — Direct / Functional:** immediate recognition, high legibility, efficient interaction and dense-interface utility.
- **B — Expressive / Distinctive:** stronger visual character and memorable hierarchy while remaining native to Studio Controls.
- **C — Alternative / Experimental:** a substantially different information model or interaction approach that remains practical and accessible.

The same functional contract, data semantics, states and outputs apply to all three directions. They are not palette swaps or minor rearrangements.

## Three-direction matrix

| Gap | A — Direct / Functional | B — Expressive / Distinctive | C — Alternative / Experimental |
|---|---|---|---|
| Project Identity Card | Operational strip: media, title and status scan | Media-led dossier with identity as the hero | Project spine/index emphasizing linked context |
| Project Inspector | Operational record inspector with explicit fields/actions | Media-led project dossier with lifecycle identity | Command-oriented progressive inspector, one context group at a time |
| Project Selector | Searchable identity dropdown | Visual project switcher with preview | Command-style indexed project switcher |
| Thumbnail Action Rail | Inline split action rail | Media-edge action stack | Contextual sequence that reveals actions by selected media |
| Project Context Indicator | Compact semantic indicators | Layered context ribbon with grouped state | Key/value context markers that explain relationships |
| Project Task Item | Dense actionable row | Priority-forward task unit with stronger progress hierarchy | Next-action timeline emphasizing blockers and sequence |
| AI Suggestion Review | Review panel with explicit accept/dismiss | Evidence-led comparison with provenance foregrounded | Sequential triage queue with a hard boundary between pending and accepted data |
| Generation Status | Compact state line and progress value | Progress-forward meter with stage identity | Stepwise generation trace |
| Calendar Day | Familiar day cell with date and event summary | Event-rich date tile with stronger workload cues | Micro-agenda day that previews scheduled items |
| Agenda / Event Item | Compact time/project/status row | Time-led event marker with contextual identity | Temporal sequence item with next/previous relationships |
| Project Calendar Surface | Month-first grid with navigation | Workload map with project/event groupings | Agenda-first timeline with unscheduled work visible |
| ContentBuild Lifecycle Step | Clear stage/state step and next action | Distinctive stage identity with progress emphasis | Dependency ledger explaining blockers and advancement rules |
| Publishing Readiness | Gate checklist summary | Readiness overview with visible gate evidence | Blocker-first decision surface explaining why publish is held |
| Specialist Tool Launcher | Direct, individually named launch directory | Capability-led specialist entries | Dependency-aware handoff flow with every tool independently selectable |

## Strengths and weaknesses

| Component | A strengths / tradeoffs | B strengths / tradeoffs | C strengths / tradeoffs |
|---|---|---|---|
| Project Identity Card | Fast scan; can feel conventional | Memorable identity; media may dominate | Flexible contexts; requires clear navigation |
| Project Inspector | Efficient editing; conventional | Strong context; higher space cost | Dense and keyboard-friendly; progressive disclosure must remain discoverable |
| Project Selector | Familiar; limited preview space | Reduces wrong-project selection; larger footprint | Fast for power users; less familiar |
| Thumbnail Action Rail | Discoverable; consumes inline width | Actions remain close to media; can obscure preview | Context-aware; action discoverability needs care |
| Project Context Indicator | Compact; may need explanation | Strong hierarchy; can become visually busy | Precise relationships; less instantly familiar |
| Project Task Item | Efficient; metadata density risk | Urgency is visible; may overstate priority | Great next-action flow; weaker for unordered lists |
| AI Suggestion Review | Safe and explicit; rationale can be long | Provenance visibility; mobile comparison complexity | High triage throughput; sequential review can slow bulk review |
| Generation Status | Compact; low visual character | Progress is salient; can overemphasize percentage | Explains process; more information density |
| Calendar Day | Familiar; month-cell density | Workload is visible; grouping complexity | Event detail in place; less month-at-a-glance |
| Agenda / Event Item | Fast scan; conventional | Time hierarchy; must not imply false urgency | Temporal context; less useful for unrelated events |
| Project Calendar Surface | Familiar navigation; dense month cells | Workload patterns; needs careful grouping | Mobile-friendly; month overview must remain available |
| ContentBuild Lifecycle Step | Clear sequence; risks generic progress UI | Memorable stages; progress must be authoritative | Strong blocker explanation; more complex |
| Publishing Readiness | Transparent gates; checklist-heavy | Good overview; avoid misleading single score | Clear blockers; expands with many gates |
| Specialist Tool Launcher | Fast discovery; plain-directory feel | Capability clarity; avoid decorative catalogue | Shows dependencies; needs accessible list alternative |

## Common interaction and state requirements

- Identity/selector/inspector: selected project, open/expanded, missing media, dirty/saving/saved/error.
- Task: open, in progress, complete, blocked, overdue, selected, disabled.
- Thumbnail rail: hover, focus, active, disabled.
- Context indicator: neutral, active, blocked, stale, success.
- AI review: generating, ready, accepted, dismissed, deferred, stale, evidence missing, error.
- Generation: queued, generating, complete, failed, cancelled.
- Calendar day/surface: today, selected, has events, empty, disabled, loading, stale, error.
- Agenda: scheduled, unscheduled, selected, completed, overdue, blocked.
- Lifecycle: not started, active, complete, blocked, skipped, stale, error.
- Readiness: ready, needs attention, blocked, scheduled, publishing, published, stale, error.
- Tool launcher: available, active, blocked, unavailable, launching, handed off, error.

## Size tiers and global inheritance

The gallery includes all eight canonical tiers and uses the source-defined tier values for height, stroke, radius, typography, icon sizing and derived split rails. Pair A/B, text format, focus mode and stroke settings are globally adjustable. This standalone transcription is for review only; `tokens.css` remains the sole executable token authority.

Every production composition must declare an immutable reference tier, explicit scaling policy, immutable original child tiers, canonical target resolution, property ownership and property-scoped fixed exceptions. Never scale a previously resolved result.

## Reuse boundary

Existing buttons, inputs, textareas, dropdowns, segmented controls, rails, labels, badges, progress bars, checklists, thumbnails, Vault grids, Publisher Bar, AI primitives, overlays and Toolbox modules remain the canonical sources. Asset variant selection is a reuse/refinement question, not a new gap absent prototype evidence.

No component is approved by this catalog. The preferred direction is selected only after side-by-side review and explicit rationale.
