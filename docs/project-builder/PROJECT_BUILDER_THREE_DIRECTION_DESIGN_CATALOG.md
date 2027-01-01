# Project Builder — Three-Direction Design Catalog

**Status:** Exploratory concepts; none are approved production designs.  
**Gallery:** `reference-html/projects/project-builder-component-design-exploration.html`  
**Designs per gap:** Three. Each concept fulfils the same functional contract and uses the same global Studio Controls source.

## Direction language

- **A — Direct / Functional:** fast recognition, predictable action, high information clarity.
- **B — Expressive / Distinctive:** stronger visual storytelling and more characterful hierarchy using canonical pair roles.
- **C — Alternative / Experimental:** challenges the default information model or interaction sequence while remaining implementable and accessible.

A/B/C are not rankings. No direction is selected by default.

## Concept matrix

| Gap | A — Direct / Functional | B — Expressive / Distinctive | C — Alternative / Experimental |
|---|---|---|---|
| Project Inspector | Operational record inspector with explicit identity, fields and status | Media-led project dossier where the thumbnail and lifecycle establish identity before editable details | Command-oriented project navigator with a compact index and progressive inspection of one focused property group |
| Project Task Unit | Dense actionable task row with clear metadata and completion | Progress-forward task treatment with priority/deadline expressed as strong visual signals | Chronological task stream that emphasizes the next action and blocker transition |
| AI Suggestion Review | Review panel with suggestion, rationale and explicit accept/dismiss actions | Evidence-led comparison that foregrounds source provenance and proposed change | Triage queue where review is a sequential decision workflow; accepted data is separated from pending suggestions |
| Project Calendar Surface | Familiar month grid with event labels and direct date navigation | Workload map with more expressive density and clear project/event groupings | Agenda-first timeline with date navigation and unscheduled work as a first-class stream |
| Agenda / Event Item | Compact time + project + event + state record | Event marker with strong time hierarchy and contextual identity | Event as a selectable timeline stop with next/previous temporal relationships |
| ContentBuild Lifecycle Step | Clear stage/state step with output and next action | Strong stage identity with paired state and progress emphasis | Dependency-aware stage ledger that explains why a stage can or cannot advance |
| Publishing Readiness Summary | Checklist-led readiness summary with clear blockers | Readiness score/gate composition that makes progress and missing items prominent | Blocker-first decision surface: publish allowed/held with evidence for each gate |
| Asset Variant Decision | Segmented variant selector with a clear selected preview | Comparative media gallery with richer visual differentiation | Variant matrix organized around revision/format dimensions rather than a simple tab strip |
| Specialist Tool Launcher + Handoff | Individually named tool entries with clear launch actions | Capability-forward specialist directory with expressive identity and dependency cues | Workflow handoff graph/sequence that keeps individual tools independently selectable |

## Required common behaviors

Every concept has the same underlying data and actions. Visual variation does not alter semantics or data ownership.

- Project Inspector: open, edit, save, cancel, switch project.
- Project Task Unit: complete/reopen, inspect, update supported metadata.
- AI Suggestion Review: inspect rationale/evidence, accept, dismiss, defer; accepted project data remains distinct from pending suggestions.
- Project Calendar Surface: navigate, switch month/week/agenda, select date/event, inspect event, schedule/reschedule only where supported.
- Agenda/Event Item: select/open, inspect, reschedule only where supported.
- ContentBuild Lifecycle Step: inspect stage, explain blocker/dependency, continue/open owning tool where supported.
- Publishing Readiness Summary: inspect gates, reveal blockers, open owner tool; readiness is computed from canonical requirement state.
- Asset Variant Decision: compare, select, inspect and open Vault reference.
- Specialist Tool Launcher: inspect capability/prerequisites, launch one specialist, hand off project context.

## Concept-specific strengths and weaknesses

### Project Inspector
- A: strongest scan efficiency; may feel conventional in a large workspace.
- B: strongest project identity; media can dominate at compact tiers if hierarchy is not carefully managed.
- C: highest density and keyboard potential; requires strong progressive disclosure so users do not lose context.

### Project Task Unit
- A: easy to learn and efficient; dense metadata can become crowded.
- B: priority and progress are memorable; risks overemphasizing urgency.
- C: naturally communicates sequence and next action; less suitable for unordered task collections.

### AI Suggestion Review
- A: explicit and safe; can consume vertical space for long rationale.
- B: excellent provenance visibility; comparison layout needs mobile adaptation.
- C: strong triage throughput; sequential review may slow users who need to inspect many suggestions at once.

### Project Calendar Surface
- A: familiar and easy to orient; month cells become dense.
- B: makes workload patterns visible; requires careful event grouping.
- C: excellent mobile and task-flow behavior; users who rely on month-at-a-glance need a deliberate alternate view.

### Agenda / Event Item
- A: compact and predictable; less distinctive.
- B: time and event identity are immediately memorable; visual hierarchy must not imply unsupported urgency.
- C: communicates temporal sequence; can be less efficient for unrelated events.

### ContentBuild Lifecycle Step
- A: easy to scan; can resemble generic progress UI if stage outputs are omitted.
- B: makes stage identity memorable; can overstate progress if the underlying state is not authoritative.
- C: best for dependencies and blockers; has greater information complexity.

### Publishing Readiness Summary
- A: transparent gate list; can feel checklist-heavy.
- B: strongest overview; avoid reducing readiness to a misleading single score.
- C: best at explaining why publishing is held; less compact when many blockers exist.

### Asset Variant Decision
- A: fast selection; weaker for detailed comparison.
- B: best visual comparison; higher space cost.
- C: best for many variants/revisions; less intuitive for a small number of simple alternatives.

### Specialist Tool Launcher + Handoff
- A: quickest discovery and launch; can feel like a plain directory.
- B: best communicates distinct capabilities; must not become a decorative catalogue.
- C: best reveals dependencies and handoff paths; graph-like relationships need a clear accessible list alternative.

## Size-tier coverage

The standalone gallery's global selector changes the actual control metrics used by all specimens: height, stroke, radius, typography, icon dimensions, rail dimensions and derived internal spacing. It is not a container-only zoom.

The gallery includes a tier specimen strip for all eight canonical sizes. This is an exploratory implementation of the source values, not a new token authority. Production must continue to consume `tokens.css` and the canonical tier resolver.

For compositions, each proposed component has a declared reference-tier policy in its specification. The gallery is a visual exploration, not proof that all future production compositions have implemented the full immutable-origin resolver contract.

## Review selection

Use the gallery's per-component preference controls to record A, B, C or no decision. Selection is a design-review record only; it does not modify production code or automatically select A.

## Future exploration

A fourth direction may be valuable for AI Suggestion Review: a provenance-first "evidence ledger" that treats evidence as the primary navigation surface and suggestion acceptance as a downstream action. Keep this as a future experiment; it does not replace any of the three required concepts.
