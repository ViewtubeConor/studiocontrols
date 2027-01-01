# End Screen Editor — Composition Specification

**Status:** Design specification for remote demo  
**Primary composition:** `EndScreenEditorComposition`  
**Host:** Existing Publisher > Video Elements stage  
**Design authority:** Studio Controls Global Source of Truth and Composition Design & Scaling System

## 1. Design intent

Create a faithful, usable end-screen placement editor modeled on YouTube Studio's desktop workflow, expressed through the VueTube/Studio Controls visual language.

The first release is a self-contained interactive design demo. It must not depend on live APIs or account authorization.

The editor is a composition, not a new primitive library or a new Publisher toolbox.

## 2. Layout regions

### A. Editor toolbar

Contains:
- Add element.
- Apply template.
- Import layout, represented in demo as a local fixture selection.
- Grid visibility.
- Snap-to-grid.
- Snap-to-elements.
- Undo.
- Redo.
- Preview/edit mode.

Use existing Studio Controls buttons, dropdowns and split controls.

### B. Video canvas

- Centered video preview with preserved source aspect ratio.
- Canvas frame should be sized responsively within the available workspace.
- Display a deterministic demo video or local video fixture.
- Overlays use normalized coordinates.
- Selected overlay has visible outline and handles.
- Unselected overlays show a subtle editor affordance only in edit mode.
- Preview mode removes editor-only borders, handles, guides and labels.
- Grid and alignment guides are editor-only.
- Rectangle overlays represent video, playlist and external-link destinations.
- Circle overlays represent subscribe and channel promotion where the chosen presentation calls for circular geometry.
- Geometry, selection and preview representation are distinct concerns.

### C. Playback row — directly beneath canvas

- Play/pause.
- Current time.
- Existing Studio Controls seek slider, or a narrowly scoped extension if necessary.
- Total duration.
- Optional frame/time stepping.
- Scrubbing updates the video frame and timeline playhead.
- Playback state and seek state must be deterministic in the demo.

### D. Timeline — beneath playback row

- Time ruler with readable ticks.
- Playhead aligned to current video time.
- One track per end-screen element.
- Element label and type.
- Range bar with independent start and end.
- Start/end handles.
- Track selection.
- Zoom in/out or fit.
- Scroll behavior for dense tracks.
- Timeline range editing does not alter canvas geometry.
- Canvas geometry editing does not alter timing.

### E. Properties workspace

Use the existing module and field patterns. It may be a right-side panel at desktop widths and a stacked/collapsible region at narrow widths.

Properties depend on selected element:
- Element type.
- Destination type and identity.
- Video/playlist/channel selection.
- External URL and eligibility state, where applicable.
- Position X/Y.
- Width/height or diameter.
- Start/end time.
- Duplicate, replace and delete.

Do not show irrelevant settings for the current element type.

### F. Template gallery

- Layout thumbnails.
- Template name and element count.
- Apply action.
- Applied template remains fully editable.
- Applying a template to a non-empty composition requires a clear replace/merge decision.
- Template fixtures are local.

## 3. Canvas interaction model

### Coordinate system

Persist normalized coordinates relative to the video content rectangle:

- `x`, `y`, `width`, `height` each normalized to 0–1.
- Origin at top-left of the actual video content area.
- Geometry is independent of CSS pixels, device-pixel ratio and current viewport size.

For circles, preserve circular geometry when converting between normalized and rendered dimensions. Define whether the canonical model stores a normalized diameter or separate width/height constrained to a circle; document and test the chosen rule.

### Dragging

- Pointer down selects the element and captures the drag.
- Pointer movement updates normalized geometry.
- Pointer up commits the interaction as one undoable action.
- Do not write history entries for every pointer-move event.
- Respect canvas boundaries.
- Snap only when the relevant setting is enabled.
- Provide keyboard arrow movement and larger modifier movement.

### Resizing

- Rectangle: edge and corner handles.
- Circle: diameter-preserving resize handles.
- Enforce minimum visual size and canvas boundaries.
- Avoid accidental distortion.
- Resize interaction is one undoable action.

### Selection and focus

- Single selection is required.
- Multi-selection is optional and must not compromise clarity.
- Selected element is synchronized with its timeline track and properties panel.
- Keyboard focus must be visible.
- Escape cancels an active drag/resize or exits the current selection interaction where appropriate.

### Overlap and constraints

- Overlap may be allowed where YouTube allows element layouts, but should be surfaced with useful guides/warnings rather than silently preventing all overlap.
- Snap and alignment behavior must be predictable.
- Elements must remain within the video canvas.
- Preview mode must represent the actual element arrangement without editor affordances.

## 4. Timeline interaction model

- Time values are seconds from the beginning of the video.
- Store `startTime` and `endTime` as numeric seconds.
- Display time labels in a consistent human-readable format.
- Timeline pixel positions are derived from time, zoom and viewport width.
- Timeline zoom must not change stored time values.
- Playhead drag updates preview time.
- Clicking the ruler seeks.
- Dragging a range body moves the entire range without changing its duration.
- Dragging start/end handles changes only the corresponding boundary.
- Enforce `startTime < endTime`.
- Enforce the allowed end-screen interval and element-specific timing constraints.
- Keep timing operations undoable and keyboard accessible.

## 5. Demo element types

Use a discriminated element model for:
- `video`: specific video, most recent, best for viewer.
- `playlist`: selected playlist.
- `subscribe`: current channel subscription element.
- `channel`: selected channel promotion.
- `link`: eligible external link.

The demo must show eligibility and unsupported states honestly. A local fixture can simulate account eligibility, but the UI must label it as demo data.

## 6. Demo templates

Provide local editable examples:
- One video + subscribe.
- Two videos + subscribe.
- Playlist + subscribe.
- Channel promotion + video.
- Mixed layout.

Template application must be reversible and must not silently destroy existing work.

## 7. Responsive behavior

- Preserve canvas aspect ratio at all widths.
- Desktop: canvas and properties may share a two-column workspace; timeline spans the full editor width below.
- Tablet: reduce side panel width and allow properties to collapse.
- Mobile: stack canvas, playback, timeline and properties; preserve usability of drag handles and timeline hit targets.
- Avoid changing actual normalized positions when responsive layout changes.

## 8. Eight-tier integration

- Use the canonical Studio Controls eight-tier system.
- Declare composition reference tier and scaling policy explicitly.
- Child controls retain immutable original tiers.
- Composition layout owns canvas/timeline arrangement.
- Child primitives own their canonical control geometry and typography.
- Do not derive child scaling from previously resolved dimensions.
- Do not add ad hoc local tier maps.
- Verify that the editor's canvas, timeline density, handles, labels and existing controls behave appropriately at all eight tiers.

## 9. Accessibility and usability

- Keyboard-operable element selection, movement and timing edits.
- Visible focus states from the shared system.
- Accessible names for toolbar controls and element types.
- Do not communicate selection or warnings through color alone.
- Provide textual values for timing and position.
- Respect reduced-motion preferences if animation is used.
- Provide sufficiently large touch targets at compact sizes.

## 10. Visual review

The remote demo must be compared against:
1. Studio Controls global source of truth.
2. Composition design/scaling specification.
3. Existing Publisher reference HTML.
4. Current YouTube Studio End Screens interface, using a current authenticated screenshot or user-provided capture for exact visual comparison.

Public YouTube documentation defines supported behavior but does not guarantee current pixel-perfect layout. Do not claim pixel parity until screenshot comparison is complete.

## 11. Definition of done for the design milestone

A reviewer can:
- Load a sample video.
- Add a video rectangle and subscribe/channel circle.
- Move and resize each element.
- Toggle grid and snapping.
- Play and scrub the video.
- Edit individual element timing on the timeline.
- Select the same element from canvas or timeline and see selection synchronize.
- Change element destination in the properties panel.
- Apply, edit and undo a template.
- Undo and redo edits.
- Save and restore local demo state.
- Preview the final composition without editor overlays.
- Resize the viewport without losing element placement.
- Switch through all eight Studio Controls tiers and see actual intended tier behavior.
- Complete the demo without authentication or live service access.
