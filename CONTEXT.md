# Studio Controls — Domain Glossary

This file defines product and design-system language only. It intentionally contains no implementation details.

## Badge

A compact label that communicates a category, selection, filter, status, or other short piece of metadata. A badge is not inherently an action.

## Closeable Badge

A badge with a dedicated close affordance that lets a user remove that badge from its current context. The close action is distinct from activating the badge's label or any optional leading icon.

## Integrated Close

A close icon placed within the badge's content area, without a separately divided trailing cell. This is the default closeable-badge presentation.

## Split-Close Badge

A closeable badge whose trailing close affordance occupies a visually separated cell. The badge retains one shared outer perimeter.

## Badge Variant

A named visual treatment of the badge, such as default, outlined, filled, tinted, or split-close. A variant changes presentation, not the meaning of removal.

## Badge Group

A collection of badges displayed together. A badge group may represent selected filters, tags, or statuses and may demonstrate independent removal.

## Removal

The state transition in which a closeable badge is removed from its current group or context. Removal may be animated and may optionally support undo.

## Status Indicator

An optional visual marker accompanying badge text to communicate a state. It is distinct from the optional leading icon and the close affordance.

## Global Geometry

The shared Studio Controls sizing, typography, spacing, stroke, and shape rules. Badge settings may choose among supported treatments but should not silently override global geometry.
