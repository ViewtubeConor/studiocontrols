# PROJECT BUILDER THREE-DIRECTION DESIGN CATALOG

**Date:** 2027-01-01  
**Rule:** Every genuine gap receives three meaningfully different solutions that all obey Studio Controls global defaults, 8 tiers, Pair A/B, typography, and geometry. Differences are in information arrangement, interaction model, density strategy, and visual hierarchy — not mere color or stroke swaps.

## Design directions (shared vocabulary)

- **Design A — Direct / Functional**  
  Maximum legibility and efficiency. Clear hierarchy, dense-friendly, immediate recognition, minimal ornament.

- **Design B — Expressive / Distinctive**  
  Stronger character within the neo-brutalist language. More pronounced geometry, creative but disciplined use of Pair A/B and spectrum, memorable feedback, still fully usable.

- **Design C — Alternative / Experimental**  
  Challenges the assumptions of A and B. Different arrangement, interaction model, or density approach while remaining practical and system-native.

---

## 1. ProjectIdentityCard

**A — Direct**  
Horizontal strip: fixed-ratio thumbnail left, title + single status chip right, optional thin action rail on far right. Full-row width. Strong left-to-right scan. Compact Toolbox version collapses title to one line and hides secondary status.

**B — Expressive**  
Thumbnail as dominant square or 16:9 block with overlaid or adjacent bold status bar using Pair A fill. Title sits below or in a heavy header band. Action rail integrated as split faces on the media perimeter. Higher visual weight for identity recognition in large workspaces.

**C — Alternative**  
Vertical stack or card-with-rail: media on top, identity metadata as a module header, actions as a bottom split bar. Or a “spine” layout using side-label conventions for status while media and title occupy the main face. Challenges the horizontal-strip assumption.

**Differences:** A prioritizes scan speed and density; B prioritizes visual ownership of the project; C prioritizes modular composition and possible vertical contexts.

---

## 2. TaskItem

**A — Direct**  
Single dense row: completion control | title | priority chip | deadline | owner initials. Hover reveals expand affordance. Ideal for long lists.

**B — Expressive**  
Two-line or split-face task: primary face holds title + completion; secondary face or rail holds priority/deadline/owner with stronger color blocking from Pair A/B or ranked spectrum. Completion state changes the entire face treatment.

**C — Alternative**  
Kanban-style mini-card or checklist-derived block that can stand alone or sit in a column. Or a progressive-disclosure row that starts ultra-compact and expands in place to full metadata. Challenges the permanent dense-row assumption.

---

## 3. SuggestionItem + Review

**A — Direct**  
Clear visual “suggested” framing (outline + status element), content block, accept/dismiss pair on the right or bottom. Source line small and secondary.

**B — Expressive**  
Distinct generation status banner or left spine using Pair B or a reserved AI treatment that still inherits global tokens. Accept is primary (Pair A), dismiss is secondary or closeable. Rationale and evidence appear in an expanded module body with stronger hierarchy.

**C — Alternative**  
Side-by-side “suggestion vs current” comparison surface, or a review drawer that treats the suggestion as a temporary overlay rather than a list item. Or a single “review queue” composition where individual suggestions are more compact and the review actions are global to the queue. Challenges list-item assumption.

---

## 4. CalendarDay

**A — Direct**  
Classic grid cell: day number top-left or centered, event dots or mini chips below. Selected and today use outline + fill from Pair A. Outside-month muted.

**B — Expressive**  
Stronger geometric cell with thicker perimeter on today/selected, event presence as a bold bottom or side bar, number large and high-contrast. Event chips can sit inside at higher tiers.

**C — Alternative**  
Agenda-hybrid day that expands in place or uses a different density model (e.g. vertical stack of micro-events inside the day, or a “heat” treatment based on event count while remaining discrete and token-driven). Challenges pure grid-cell assumption.

---

## 5. ToolLauncher / ToolIdentity

**A — Direct**  
Module or split header with tool name, one-line capability, status chip, and a clear launch button or rail. Dense list of tools.

**B — Expressive**  
Tool “card” with distinctive header tone (Pair A/B), capability as a short readable block, dependency indicators as side or footer elements, launch as a prominent split action.

**C — Alternative**  
Launcher as a segmented or icon-rail first experience that expands to identity detail, or a handoff-centric surface that always shows project context alongside the tool. Challenges the static card/list assumption.

---

## Evaluation criteria (applied to every concept)

| Criterion | Question |
|-----------|----------|
| Functional clarity | Purpose immediate? |
| Interaction quality | Actions and states clear? |
| Studio Controls consistency | Feels native? |
| Visual distinction | Genuinely different from the other two? |
| Size-tier integrity | Works across all eight tiers without fake scaling? |
| Color inheritance | Pair A/B correct? |
| Typography | Canonical formatting? |
| Reusability | Useful outside Project Builder? |
| Responsiveness | Toolbox + workspace? |
| Accessibility | Keyboard + semantics? |
| Implementation quality | No duplicate systems or overrides? |

Preferred direction is recorded only after side-by-side review in the HTML exploration and design-review document. No automatic winner.

---

Full rendered concepts, state matrices, and tier examples live in `reference-html/project-builder/project-builder-component-design-exploration.html`.
