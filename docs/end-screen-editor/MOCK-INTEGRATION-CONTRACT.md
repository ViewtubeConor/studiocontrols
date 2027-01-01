# End Screen Editor — Mock-First Integration Contract

**Status:** Preparation only; no live service implementation in design milestone.

## 1. Purpose

Define a stable seam between the End Screen Editor design and future ViewTube data services.

The remote demo must be fully functional with local fixtures. It must not call YouTube, Google, ViewTube production endpoints, OAuth flows or connected accounts.

Future live integration should replace data providers, not rewrite canvas, timeline or properties UI.

## 2. Canonical editor document

The editor owns a local, serializable editing document. This document is a design-time model and is not itself proof that YouTube can accept or publish the configuration.

Illustrative TypeScript contract:

```ts
type EndScreenElementType =
  | "video"
  | "playlist"
  | "subscribe"
  | "channel"
  | "link";

type NormalizedRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type EndScreenElement = {
  id: string;
  type: EndScreenElementType;
  geometry: NormalizedRect;
  startTime: number;
  endTime: number;
  destination?: {
    kind: "video" | "playlist" | "channel" | "url" | "current-channel";
    id?: string;
    url?: string;
    title?: string;
  };
  source: "manual" | "template" | "suggestion" | "import";
  locked?: boolean;
};

type EndScreenDocument = {
  schemaVersion: 1;
  documentId: string;
  video: {
    id: string;
    durationSeconds: number;
    aspectRatio: string;
  };
  elements: EndScreenElement[];
  templateId?: string;
  updatedAt: string;
};
```

This is an illustrative contract for the demo. Before implementation, reconcile names and types with existing ViewTube Video Package and Publishing Package conventions. Do not create a competing canonical video identity or persistence system.

## 3. Provider interfaces

Define local provider interfaces so UI components do not depend directly on data sources.

Suggested boundaries:

- `VideoCatalogProvider`: search/list local demo videos.
- `PlaylistProvider`: list and select demo playlists.
- `ChannelProvider`: provide demo channel identity and channel choices.
- `EligibilityProvider`: return demo feature eligibility and restrictions.
- `VideoPreviewProvider`: provide local video preview source and duration.
- `EndScreenDocumentStore`: load/save local demo document.
- `TemplateProvider`: list and load local templates.

For the design milestone, implement only deterministic in-memory or browser-local demo providers, following existing repository conventions. Do not add secrets or tokens to local storage.

## 4. Future integration mapping

| UI concern | Future source | Design milestone |
|---|---|---|
| Current channel identity | Connected YouTube channel context | Fixture |
| Video catalog | Existing ViewTube channel/catalog connection | Fixture |
| Suggested/best-for-viewer video | ViewTube recommendation/AI service, subject to product rules | Fixture suggestions |
| Playlist list | Existing playlist connection | Fixture |
| Channel destinations | Channel search/catalog | Fixture |
| External-link eligibility | Verified account/YouTube eligibility context | Fixture state |
| Video preview | Existing video asset/package or authorized source | Local demo video |
| Document persistence | Existing Video Package / Publishing Package ownership | Local demo store |
| Publish/write operation | Only a verified supported integration path | Explicitly absent |

## 5. YouTube capability boundary

The editor may recreate the YouTube Studio editing experience, but that does not mean the standard YouTube Data API can write end-screen element layouts.

Do not:
- Invent a YouTube Data API endpoint for end-screen creation or update.
- Treat local document save as a YouTube publish.
- Claim that a layout was synchronized to YouTube when it was only saved locally.
- Use undocumented browser automation or account scraping as an assumed integration path.

Before the live integration phase, verify current official Google/YouTube documentation and available supported APIs. If no supported write interface exists, present a clear user-assisted handoff to YouTube Studio and preserve the local layout as a ViewTube-side design artifact.

## 6. Separation rules

- UI components consume typed document state and provider interfaces.
- UI components do not call external APIs directly.
- Mock provider implementations remain isolated from future live provider implementations.
- No authentication state is required to render or interact with the demo.
- Provider failure states can be simulated in fixtures.
- A future provider must not alter normalized geometry or timeline semantics.
- Keep source/provenance visible for manually selected, templated, imported and AI-suggested destinations.
- Save/restore of the demo is explicitly local and must be labeled as such.

## 7. Integration milestone entry criteria

Live integration may begin only after:
1. Design demo has been approved.
2. Existing ViewTube Video Package/Publishing Package ownership is confirmed.
3. Provider interfaces are reviewed against real repository services.
4. Each data source and permission is verified.
5. YouTube end-screen write capability has been rechecked against official documentation.
6. A user-facing plan distinguishes local ViewTube persistence from remote YouTube changes.
