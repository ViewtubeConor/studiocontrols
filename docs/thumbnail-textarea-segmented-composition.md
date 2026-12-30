# Thumbnail + Text Area + Segmented Composition

## Purpose
A reusable three-section composition built from the canonical Standard StudioMultiSectionModule. It combines the detailed thumbnail, the top-split text-area module body type, and the thumbnail module's INFO / TAGS / NOTES segmented controls.

## Anatomy
- Outer disclosure: canonical Standard StudioCollapsingTopSplitModule with a double-split icon header and disclosure chevron.
- Title: a canonical Studio input layered over the title face. It is disguised at rest and revealed on hover or explicit title activation; the native summary remains the separate disclosure control.
- Interior: one canonical Standard StudioMultiSectionModule with three independently expandable sections:
  1. Thumbnail: detailed 16:9 artwork, full-bleed inside the panel.
  2. Text Area: the canonical Standard StudioTopSplitTextAreaModule rendered as the section body, including its own double-split header and native writing surface.
  3. Segmented: the canonical thumbnail module's INFO / TAGS / NOTES segmented selection and matching detail panels.

## Size ownership
- Composition reference tier: Standard.
- Outer disclosure/header/body: Standard-origin children.
- Multi-section root, section headers, rails, labels, panels and panel bodies: Standard-origin children.
- Thumbnail, segmented controls and nested text-area module building blocks: Standard-origin children.
- All children follow the Standard composition reference tier; there are no Medium-origin child primitives in this specimen.
- The thumbnail's 16:9 aspect ratio is a property-scoped media exception, not a size-tier exception.
- Composition owns arrangement and disclosure orchestration. Canonical child primitives continue to own their geometry, typography, focus and interaction contracts.

## Interaction and accessibility
- Native details/summary owns the outer disclosure.
- The title editor is a sibling of the details element inside the composition shell, so it remains available while the outer module is collapsed and does not become an interactive descendant of the summary.
- StudioMultiSectionModule owns the three section headers and their aria-expanded / aria-controls relationships.
- The existing host delegate owns section toggling; the composition does not add a second toggle handler.
- Segmented options retain their aria-pressed state and matching detail panels.
- Reduced-motion preferences disable the title and panel transitions.

## Registration
The specimen is mounted once in the direct-primitives host and linked into the Modules and Compositions inventory groups as one specimen, with Compositions as its primary placement.
