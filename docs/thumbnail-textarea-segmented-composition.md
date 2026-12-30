# Thumbnail + Text Area + Segmented Composition

## Purpose
A reusable three-section composition combining the canonical thumbnail module body, canonical module text-area field and thumbnail-module segmented navigation inside a Medium-reference multi-section module.

## Anatomy
- Outer disclosure: canonical Standard StudioCollapsingTopSplitModule double-split shell. It retains the established double icon rails and disclosure chevron.
- Title: a real canonical Studio input layered over the title face. It is visually absent at rest, appears on pointer hover/focus, and is activated by tapping/clicking the title face. The summary remains the disclosure control.
- Interior: three independently collapsible Medium sections, each with the canonical double icon rail treatment:
  1. Thumbnail: detailed 16:9 thumbnail artwork, full-bleed inside the section.
  2. Text Area: canonical module-body textarea field.
  3. Segmented: INFO / TAGS / NOTES segmented selection with corresponding content panels.

## Size ownership
- Composition reference tier: Medium.
- Outer disclosure/header: Standard-origin child, follow-base scaling.
- Interior section headers, thumbnail, textarea and segmented control: Medium-origin children, follow-base scaling.
- The 16:9 thumbnail ratio is a property-scoped media exception; it does not change the component tier.
- Composition owns section arrangement and disclosure behavior. Child primitives retain their geometry, typography, focus and interaction contracts.

## Interaction and accessibility
- Native details/summary owns outer disclosure.
- Title editing is separate from disclosure activation; the title input is a sibling overlay, not an interactive descendant of summary.
- Each interior section uses a button with aria-expanded and a labelled panel.
- Segmented options expose aria-pressed; the active option controls its matching panel.
- Reduced-motion preferences disable the composition transitions.

## Registration
The specimen is mounted once in the direct-primitives host and linked into the Modules and Compositions inventory groups as one specimen, with Compositions as its primary placement.