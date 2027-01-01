# End Screen Editor — Audit & Design-First Project

**Status:** Planning baseline  
**Repository:** `ViewtubeConor/studiocontrols`  
**Working branch:** `feature/end-screen-editor-design-audit-2027-01-01`  
**Base:** `main`  
**Audit date:** 2027-01-01

## Mission

Create a polished, fully interactive End Screen Editor composition in Studio Controls, suitable for later integration into ViewTube Publisher's Video Elements stage.

The first deliverable is a remote, self-contained design demo using local fixture data. It must demonstrate the complete editing experience without authentication, YouTube API calls, live channel/catalog requests, playlist writes, publishing calls, or production Publisher changes.

The design must reuse the existing Studio Controls design system. Do not rebuild existing inputs, buttons, text areas, upload frames, multiple-select controls, playlist dropdowns, Publisher Bar, Video Catalog, Thumbnail Container, or slider controls merely because the editor needs them.

## Interactive HTML design demo

The first runnable composition specimen is [`reference-html/compositions/end-screen-editor-demo-2027-01-01.html`](../../reference-html/compositions/end-screen-editor-demo-2027-01-01.html). It is a local-data-only editor with draggable/resizable canvas elements, synchronized element selection, independent timeline ranges, playback/scrubbing, templates, grid/snap, undo/redo, preview mode, local video upload, local save/restore, and the eight global size tiers. It loads the canonical `tokens.css`, `studio-controls.css`, and `studio-button.js` from this repository rather than defining a parallel button primitive. The demo does not authenticate, call YouTube APIs, or publish changes. Browser-level visual and interaction verification remains a required next gate; the inline model checks cover normalized bounds and time mapping only.

## Audited repositories and scope

### Studio Controls

- Repository: `ViewtubeConor/studiocontrols`
- Default branch: `main`
- Source baseline inspected: current `main` at the time of this audit.
- Primary authority: `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`
- Composition authority: `docs/COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md`
- Primitive registry baseline: `docs/primitive-library-inventory.md`

Relevant existing source files inspected:

- `slider-controls.js`
- `publish-bar.js`
- `studio-thumbnail-container.js`
- `video-catalog.js`
- `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md`
- `docs/COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md`
- `docs/primitive-library-inventory.md`
- `reference-html/compositions/video-publisher-v1-2026-12-30.html`

The source of truth and composition architecture documents govern global tokens, geometry, typography, focus/interaction states, tier behavior, composition reference tiers, child-tier ownership and explicit scaling policies. This project must extend those authorities, not create competing defaults.

### ViewTube Publisher

- Repository: `themotionvisual/ViewTubeBUILD`
- Branch inspected: `main`
- Files inspected:
  - `src/components/EndScreenTool.tsx`
  - `src/views/VideoPublisher.tsx`

The existing `EndScreenTool.tsx` is an AI-assisted end-screen artwork/concept generator. It includes layout concepts and generated-image workflows. It is not the interactive YouTube-style end-screen placement editor specified here.

The existing Publisher has a substantial publishing workflow, but the inspected Publisher source does not contain the requested interactive end-screen canvas/timeline editor.

Preserve the artwork generator as a separate feature. It may later provide creative assets or layout inspiration, but it must not be mistaken for the end-screen placement editor.

## Verified design-system assets to reuse

| Existing asset | Reuse in editor |
|---|---|
| Global tokens and CSS source of truth | All colors, type, geometry, spacing, states and tier metrics |
| Existing Buttons | Toolbar, playback actions, element actions and save/review controls |
| Existing Text Fields and Text Areas | Properties and metadata inputs |
| Existing Upload Frames | Only where a local media upload is needed in the demo or future UI |
| Existing Multiple Select | Multi-value configuration where applicable |
| Existing playlist dropdown with create feature | Playlist destination selector |
| Existing Publisher Bar | Shared Publisher conventions and existing date/time interaction patterns only where relevant |
| Existing Video Catalog | Specific video and suggested-video selection |
| Existing Thumbnail Container | Video/playlist/channel thumbnail presentation |
| Existing Slider Family | Reuse the canonical slider behavior and geometry for suitable slider controls |
| Existing Modules, Toolbox and SubToolbox | Page/toolbox integration and module framing |

Do not assume that an existing slider is already a full timeline. A timeline has tracks, ruler, playhead, ranges, trim handles, zoom and synchronized selection; those are separate requirements.

## Reference baseline

Target reference: YouTube Studio desktop web End Screens editor.

The public YouTube Help documentation describes the end-screen editor's supported element types, templates, placement, timing and constraints. The reference date for this design effort is 2027-01-01. YouTube does not publish a stable numbered version for this web interface; do not invent a version number.

Public reference:
- https://support.google.com/youtube/answer/6388789

The exact authenticated live interface, current pixel dimensions, account-specific availability and responsive behavior have not been screenshot-verified in this audit. Before final visual sign-off, compare the remote demo against current YouTube Studio screenshots or a live session supplied by the user. Public documentation is the behavior baseline; it is not a substitute for screenshot-level visual inspection.

## Project boundary: design first, live integration later

### Workstream A — Design and remote demo (priority)

- Build missing spatial/canvas and timeline design elements.
- Build the editor-specific compounds and modules.
- Assemble the End Screen Editor composition.
- Use realistic local fixtures and a deterministic demo video.
- Make all editing interactions functional locally.
- Use local demo persistence only.
- Produce a remote demo for visual and interaction review.
- Keep all existing Studio Controls global design tokens and tier behavior.

### Workstream B — Integration preparation (parallel, no live wiring)

- Define canonical local document types.
- Define provider interfaces for future video, playlist, channel and eligibility data.
- Document persistence ownership and future Publisher handoff.
- Record YouTube capability limitations.
- Do not add authentication, API clients, live requests or production publishing behavior to the demo.

The demo must be useful and testable with network access disabled after it has loaded.

## Design-first acceptance gate

Do not connect live services or change production Publisher behavior until all of the following are approved:

1. Canvas and overlay interaction is complete.
2. Video playback and seek slider work with demo media.
3. Timeline tracks and independent timing work.
4. Element selection is synchronized between canvas, timeline and properties.
5. Video, playlist, subscribe, channel and eligible external-link demo states are represented.
6. Templates can be applied and edited.
7. Undo, redo, reset, save and discard work locally.
8. The composition is responsive and verified across all eight global size tiers.
9. The remote demo uses existing Studio Controls primitives and CSS rather than parallel clones.
10. The visual review against the current YouTube Studio reference is complete.

## Non-goals for the first design milestone

- YouTube authentication or OAuth changes.
- Live channel/video/playlist API requests.
- YouTube end-screen publishing writes.
- Production Publisher integration.
- Server persistence.
- Changes to existing EndScreenTool artwork generation.
- New global color, typography, geometry or size-tier systems.

## Implementation sequence

1. Complete the component gap inventory.
2. Produce canvas and timeline interaction specifications.
3. Build canvas primitives/elements and tests.
4. Build timeline primitives/elements and tests.
5. Build end-screen editor compounds and modules.
6. Assemble the composition.
7. Build and deploy the remote demo.
8. Perform visual, interaction, responsive and tier reviews.
9. Only after approval, plan the live integration phase.

## Architecture decision

The editor is a Studio Controls composition built on the existing system. It is not a separate design system, a new Publisher toolbox, or a live API integration project.

The two foundational design systems are:

- **Canvas system:** aspect-ratio-preserving video surface, normalized-coordinate overlays, selection, drag/resize, grid, snapping and guides.
- **Timeline system:** ruler, playhead, playback/seek, element tracks, range bars, timing handles and synchronized selection.

All other editor features should be assembled around these two systems using existing Studio Controls components wherever possible.
