# Editable and Ranked Closeable Badges

## Purpose

This feature adds two variants to the existing Closeable Badges family without changing the original closeable badge specimen or its removal behavior.

- **Editable Closeable Badge:** label, pencil action, X action.
- **Ranked Editable Closeable Badge:** label, pencil action, X action, rank indicator.

Both variants inherit the existing badge's global size-tier geometry, typography, palette roles, focus treatment and spacing tokens. The edit and remove controls reuse the original circular close affordance anatomy and its 0.8 × badge-rail diameter, 0.3 × gap and 0.1 × trailing inset ratios. No independent circle geometry is introduced.

## Anatomy and semantics

### Editable variant

The label is followed by two equal circular action buttons:

1. Pencil — enters inline label editing.
2. X — removes only its own badge.

The pencil and X are real buttons with independent accessible names and keyboard focus. The input commits on Enter or blur, cancels on Escape, and rejects empty/whitespace-only values. The badge emits `sc-badge-edit` and calls `onLabelChange(nextLabel, previousLabel)` after a successful change.

### Ranked editable variant

The ranked variant adds a third circle after the two action buttons. This circle is informational, not interactive. It displays the actual integer tag rank (1–100), with an accessible name and title containing the rank. The rank indicator is never used as a list index or relative position.

The API accepts `rank` and optional `rankColor`. ViewTube should pass both values from its authoritative tag-analysis result. When no color is supplied in the standalone library, the local adapter resolves the synchronized ViewTube palette. Invalid ranks are rejected.

## Rank color source contract

The source currently used by ViewTube is:

- `src/components/metadata/TagRankTag.tsx`
- `getTagRankColor(rank)`

The existing function implements five bands, not ten: 1–10 cyan `#36E0F6`; 11–20 green `#3FEE56`; 21–30 yellow `#FFDA47`; 31–40 orange `#FFA85C`; 41–100 pink `#FA618A`.

This Studio Controls adapter intentionally mirrors the current source and does not invent percentile bands. If ViewTube changes to ten bands or a different ranking model, update the adapter and its boundary tests from the new ViewTube source. The application integration should prefer passing ViewTube's resolved `rankColor`, avoiding a runtime dependency from Studio Controls to ViewTube.

Source: https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/metadata/TagRankTag.tsx

## Public API

```js
const editable = StudioCloseableBadges.createEditableBadge({
  label: "Napoleonic History",
  onLabelChange: (nextLabel, previousLabel) => {},
  onRemove: (label) => {}
});

const ranked = StudioCloseableBadges.createRankedEditableBadge({
  label: "Military Strategy",
  rank: 8,
  rankColor: "#36E0F6", // pass ViewTube's resolved color when integrating
  onLabelChange: (nextLabel, previousLabel) => {},
  onRemove: (label) => {},
  onRankChange: (rank, color) => {}
});

container.append(editable.element, ranked.element);
```

Returned instances expose `element`, `setLabel`, `edit`, `remove`, and read-only `label`. Ranked instances additionally expose `setRank` and read-only `rank`.

## Ownership boundaries

- Studio Controls owns badge layout, global sizing, typography, action-circle geometry, focus/disabled presentation and inline-edit presentation.
- ViewTube owns tag analysis, the authoritative rank, and the rank-to-color decision.
- Studio Controls accepts `rank` and `rankColor` as presentation inputs. Its local palette adapter exists only for standalone examples and parity tests.
- The rank indicator is a semantic display element, never a button.
- The original `StudioCloseableBadge` remains intact.

## Showcase and verification

The library mounts a two-variant showcase in the existing Direct Primitives area. Tests cover all current rank-band boundaries, invalid ranks, load order, variant APIs, shared geometry tokens and preservation of the original badge contract.

Visual QA should inspect all eight global size tiers, long labels, keyboard focus, editing/commit/cancel states, disabled actions, rank values at 1/10/11/20/21/30/31/40/41/100, and reduced-motion removal.
