# End Screen Editor — Component Gap Inventory

**Status:** Initial audit baseline; implementation paths require branch-level confirmation before coding.  
**Scope:** Studio Controls `main` and current ViewTube Publisher source inspection.

## Classification

- **REUSE:** Existing implementation is available and should be consumed as-is.
- **EXTEND:** Existing implementation is the foundation but needs a narrowly scoped capability or variant.
- **NEW:** A genuinely missing reusable design capability.
- **COMPOSITION:** A new arrangement of existing and new modules.
- **VERIFY:** The capability may exist in another file or branch; inspect before creating.

## 1. Existing assets — reuse

| Asset | Classification | Evidence/source | Editor use |
|---|---|---|---|
| Text input | REUSE | Primitive library inventory | Element property fields |
| Text area | REUSE | Primitive library inventory | Descriptions and custom messages |
| Buttons and split buttons | REUSE | Primitive library inventory | Toolbar and actions |
| Upload frames | REUSE | Existing library, confirmed by user | Optional media selection |
| Multiple select | REUSE | Existing library, confirmed by user | Multi-value settings |
| Playlist dropdown with create | REUSE | Existing library, confirmed by user | Playlist destination |
| Publisher Bar | REUSE | `publish-bar.js` | Reuse shared Publisher conventions; not a timeline |
| Slider family | REUSE / EXTEND | `slider-controls.js` | Playback seek and suitable numeric controls; timeline is separate |
| Video Catalog | REUSE | `video-catalog.js` | Select a specific video or suggested video |
| Thumbnail Container | REUSE | `studio-thumbnail-container.js` | Thumbnail and media preview cards |
| Toolbox/SubToolbox and module shells | REUSE | Primitive inventory and existing references | Host composition in Publisher |
| Global tokens and tier metrics | REUSE | Global source of truth | All design tokens, sizing and states |
| Existing end-screen artwork generator | REUSE separately | ViewTube `src/components/EndScreenTool.tsx` | Optional artwork/concept workflow, not placement editor |

Do not make replacement versions of the above without proving a missing capability and documenting the extension boundary.

## 2. Canvas system — new capabilities

| Item | Classification | Responsibility |
|---|---|---|
| Video canvas surface | NEW | Aspect-ratio-preserving video display and overlay coordinate root |
| Canvas viewport/frame | NEW or EXTEND | Fit-to-container, overflow and responsive scaling |
| End-screen rectangle overlay | NEW | Selectable, draggable and resizable rectangular destination element |
| End-screen circle overlay | NEW | Selectable, draggable and resizable circular channel/subscribe element |
| Selection outline | NEW Element | Selected element boundary and focus state |
| Drag handle behavior | NEW behavior | Pointer and keyboard placement |
| Resize handle behavior | NEW behavior | Edge/corner resizing with constraints |
| Alignment guides | NEW Element | Center, edge and relative alignment feedback |
| Grid overlay | NEW Element | Configurable placement grid |
| Snap indicator | NEW Element | Shows active snap target/guide |
| Canvas playhead-time preview | NEW behavior | Canvas reflects frame at current playback time |
| Canvas coordinate mapper | NEW utility | Convert pointer positions and geometry to normalized coordinates |
| Canvas selection manager | NEW behavior | Selection, focus, multi-select if supported and keyboard operation |

Canvas requirements:
- Store geometry as normalized values relative to the video frame, not viewport pixels.
- Preserve video aspect ratio.
- Keep overlay geometry independent of the browser's responsive canvas size.
- Clamp elements to valid canvas bounds.
- Distinguish editor selection outlines from the final published visual representation.
- Support rectangle and circle geometry without distorting aspect ratio.
- Keep all interactions operable by keyboard where practical.

## 3. Timeline system — new capabilities

| Item | Classification | Responsibility |
|---|---|---|
| Timeline ruler | NEW | Time scale and tick labels |
| Timeline playhead | NEW | Current video time |
| Timeline track row | NEW | One track per end-screen element |
| Element timing bar | NEW | Visual start/end range |
| Timing start/end handles | NEW | Drag to adjust range |
| Timeline zoom control | NEW or EXTEND | Zoom time scale without changing actual timing |
| Playback/seek assembly | EXTEND | Compose existing slider family with play/pause and time display |
| Timeline selection state | NEW behavior | Select track and corresponding canvas element |
| Timeline-to-canvas synchronization | NEW behavior | Shared selected element and current time |
| Time-to-pixel mapper | NEW utility | Convert timeline time to track position |
| Timing validation | NEW utility | Enforce video and end-screen constraints |

Timeline requirements:
- Each element has independent start and end times.
- Timeline geometry is derived from video duration and viewport width.
- Scrubbing updates preview time.
- Selecting a track selects the matching canvas element.
- Selecting a canvas element selects and scrolls/centers its timeline track as appropriate.
- Moving or resizing a timeline range must not modify canvas geometry.
- Canvas movement must not modify timing.
- Ruler and timing remain correct at every zoom level and responsive width.

## 4. Compounds — new

| Compound | Built from | Responsibility |
|---|---|---|
| End-screen element overlay | Canvas surface + rectangle/circle geometry + selection/handles | Full interactive overlay |
| Video preview and playback | Video frame + existing buttons + existing slider + time labels | Local video preview and seek |
| Element timeline track | Track label + range bar + timing handles | Per-element timing |
| End-screen timeline | Ruler + playhead + track collection + zoom | Full timing editor |
| Element insertion menu | Existing buttons/dropdowns + type icons | Add video, playlist, subscribe, channel or eligible link |
| Element properties editor | Existing inputs/dropdowns + contextual controls | Edit selected element |
| Destination selector | Existing Video Catalog / Playlist Dropdown + channel/link selection | Select destination |
| Template selector | Existing thumbnail/container + buttons | Browse and apply layouts |
| Preview mode controls | Existing buttons + canvas state | Toggle edit/preview mode |

## 5. Modules — new

1. **Video Canvas Module**
   - Video frame and playback preview.
   - Overlay collection.
   - Grid and alignment guides.
   - Selection and resize behavior.

2. **Playback Module**
   - Play/pause.
   - Current/total time.
   - Seek slider.
   - Time stepping and scrub preview.

3. **End Screen Timeline Module**
   - Ruler, playhead and element tracks.
   - Independent timing ranges.
   - Zoom and selection synchronization.

4. **Element Toolbar Module**
   - Add supported element types.
   - Templates/import actions.
   - Grid/snap, undo/redo and preview actions.

5. **Element Properties Module**
   - Contextual destination, size, position and timing settings.
   - Replace, duplicate and delete actions.

6. **Template Gallery Module**
   - Template thumbnails, layout descriptions and application.
   - Templates remain editable after applying.

7. **Local Demo Data Module**
   - Deterministic video, channel, video catalog, playlist and eligibility fixtures.
   - No live service dependency.

## 6. Primary composition

**EndScreenEditorComposition** — COMPOSITION

Suggested structure:

```text
EndScreenEditorComposition
├── EditorToolbarModule
│   ├── AddElementMenu
│   ├── TemplateSelector
│   ├── GridAndSnapControls
│   └── UndoRedoAndPreviewActions
├── EditorWorkspace
│   ├── VideoCanvasModule
│   │   ├── VideoPreview
│   │   ├── CanvasGrid
│   │   ├── RectangleOverlays
│   │   ├── CircleOverlays
│   │   ├── SelectionAndResizeHandles
│   │   └── AlignmentGuides
│   └── ElementPropertiesModule
├── PlaybackModule
└── EndScreenTimelineModule
    ├── TimelineRuler
    ├── TimelinePlayhead
    └── ElementTracks
```

The layout may adapt to the established Toolbox/SubToolbox and module conventions. Do not introduce a new navigation shell.

## 7. Verify before creating

Before coding, search all branches and source files for:
- Canvas/drag/resize primitives.
- Existing video preview or player.
- Timeline/ruler/track/range components.
- Selection/resize handles.
- Grid and snap behavior.
- Undo/redo history utilities.
- Composition registration and preview patterns.
- Existing local demo persistence helpers.

If an existing implementation is found, change its classification to REUSE or EXTEND and cite its exact path in this inventory.

## 8. Explicitly out of scope for this component milestone

- New text inputs, text areas, buttons, upload frames, multi-selects, playlist dropdowns or Publisher Bar.
- Live YouTube or Google API connections.
- OAuth, authentication or channel synchronization.
- Writing end-screen layouts to YouTube.
- Server persistence.
- Production Publisher integration.
- Changes to the existing artwork-generation feature.
