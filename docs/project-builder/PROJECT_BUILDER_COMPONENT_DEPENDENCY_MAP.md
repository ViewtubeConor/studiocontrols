# PROJECT BUILDER COMPONENT DEPENDENCY MAP

**Date:** 2027-01-01  
**Status:** Design exploration

## Legend

- **P** = Primitive / Element already in library  
- **C** = Existing compound / composition  
- **N** = New design required (three directions)  
- **V** = New variant of existing  

## Core dependency graph

```
ProjectIdentityCard (N)
├── studio-image-display (P)
├── Field labels / Fixed Field Label (P)
├── Closeable / ranked badges or ContextIndicator (P / N)
├── ThumbnailActionRail (V / N)
└── Split / rail geometry (P)

ProjectSelector (N)
├── Dropdown or Segmented (P)
├── ProjectIdentityCard (N) or compact identity preview
└── Spectrum / status badges (P)

TaskItem (N)
├── Binary / checklist completion (P)
├── Ranked / spectrum badge → Priority (P / V)
├── Date / deadline element (N or Publisher fragments)
├── Initials / ownership rail (P)
├── Progress readout (P FillBar)
└── Side labels or category chips (P)

SuggestionItem + SuggestionReview (N)
├── GenerationStatus (N)
├── Accept / Dismiss buttons or closeable actions (P)
├── Source / evidence indicators (N)
├── Rationale text surface (text field / module body)
└── AI component fragments (existing CSS/JS, refine)

CalendarDay (N)
├── Calendar event chip (P) as child
├── Day number typography (P)
└── Selection / today / has-events states

AgendaItem (N)
├── Event chip or denser event row
├── Time + status
└── Navigation rails (P)

LifecycleStep / ContentBuildStep (N)
├── Segmented or step indicator geometry
├── Status color from Pair A/B or spectrum
└── Progress relationship to FillBar

PublishingReadiness (N)
├── Status badges + checklist pattern
├── Requirement list
└── Publisher Bar relationship (C)

ToolLauncher + ToolIdentity (N)
├── Module / top-split shell (P)
├── Tool capability / status chips (N)
├── Handoff action (button / rail)
└── Dependency indicators (N)

ThumbnailActionRail (V)
├── Square icon / action rails (P)
├── Split geometry (P)
└── Project-context actions (edit, replace, open, etc.)
```

## Reuse priority order

1. Prefer exact existing primitive.
2. Prefer documented variant of existing.
3. Compose multiple existing primitives under a new composition contract.
4. Only then introduce a new element / component with three design directions.

## Forbidden

- Duplicating image-display, FillBar, closeable badge, rail factories, Publisher Bar, Vault grids, or the 8-tier / Pair A/B systems.
- Hard-coding geometry or colors that belong to global tokens.


## Additional composition dependencies

```text
ProjectInspector (N)
├── studio-image-display / Thumbnail Container (P)
├── TextInput / TextArea / labels (P)
├── badges / context indicators (P / V)
├── Dropdown / segmented selector (P)
├── canonical rails and buttons (P)
└── drawer / overlay foundations (P)

ProjectCalendarSurface (N)
├── CalendarDay (N)
├── AgendaItem (N)
├── calendar-thumbnail-event-chip (P)
├── Publisher Bar date/time controls (P)
├── project identity and context indicators (N)
└── shared canonical project event stream (external data owner)
```

The Project Inspector owns responsive inspection layout and orchestration only. ProjectCalendarSurface owns calendar/agenda arrangement and navigation only. Neither may duplicate child primitives or the shared event engine.
