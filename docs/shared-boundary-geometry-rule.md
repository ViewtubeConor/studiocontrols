# Shared Boundary Geometry Rule

**Status:** Normative authoring rule; applies to new and revised Studio Controls designs.
**Authority:** Implements the global geometry contract in `STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`, Section 3.

## Rule

Adjacent sections in a shared container must account for their common border or divider exactly once. The container owns its external perimeter. A shared boundary belongs to the boundary between neighboring sections; it must not be added independently to both neighboring footprints.

This rule applies to vertical stacks, horizontal segmented rows, multi-section modules, component grids, grid rows/cells, and nested compositions whenever adjacent regions share a visible stroke.

## Geometry contract

1. The outer container owns the outside perimeter.
2. The first row or section begins inside that perimeter; its content footprint excludes the outer stroke.
3. Each following row/section includes the shared divider stroke in its measured footprint exactly once.
4. Apply the same accounting on both axes: horizontal dividers between stacked rows and vertical dividers between adjacent columns/cells.
5. A nested container owns its own perimeter only when the design actually calls for a distinct nested border. Do not accidentally count both parent and child strokes as the same boundary.
6. Focus outlines and other non-layout indicators must not increase the measured footprint.
7. Derive all dimensions from canonical tier and stroke tokens. Do not hardcode per-tier values or create a second geometry formula in a family.
8. Layout ownership and control geometry ownership remain separate: a grid/module may arrange children, but does not silently rewrite their internal geometry.

## Reference implementation

Segmented button groups are the reference pattern for stacked rows:

- First row: `--sc-rail-size`.
- Each subsequent row: `calc(var(--sc-rail-size) + var(--sc-stroke))`, with the shared top divider included in that row's footprint.
- The group shell owns the outer perimeter and establishes an explicit vertical layout (`display: flex; flex-direction: column; align-items: stretch`) for its rows; do not leave full-width row controls in inline formatting where line-box/baseline space can accumulate.
- Each row is a border-box flex item with a non-growing, non-shrinking footprint. The row's internal content is laid out independently from the shared boundary accounting.

At Standard, the reference dimensions are a 44px outer height, 3px stroke, 38px rail face and 41px subsequent row footprint including its shared 3px divider.

The exact implementation for a different anatomy may use grid tracks, borders, pseudo-elements or another layout primitive. It must preserve the same one-time boundary accounting. Do not mechanically copy the segmented-row CSS into a grid if the grid's track model provides a clearer single-owner solution.

## Required authoring checks

When creating or changing a multi-row, multi-section or grid-based design:

- Identify the owner of each outer edge and each shared divider.
- Verify that each shared stroke contributes to the total measured footprint once, not zero times or twice.
- Check total container dimensions against the intended outer footprint at all eight supported tiers.
- Check both row and column boundaries for grids.
- Check nested compositions for perimeter duplication.
- Reuse the segmented button group geometry as the reference for stacked rows.
- Add a focused regression test when the geometry is implemented or changed.
- Document any deliberate exception with its exact owner, property, scope and reason.

This is a design rule for future work. It does not by itself authorize a broad rewrite of existing components; audit and reconcile existing implementations as separate, scoped changes.
