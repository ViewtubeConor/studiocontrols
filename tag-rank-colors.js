/**
 * ViewTube tag-rank color contract adapter.
 * Source of truth:
 * https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/metadata/TagRankTag.tsx
 * Keep the five existing bands synchronized with ViewTube's getTagRankColor().
 */
(() => {
  "use strict";
  const getTagRankColor = (rank) => {
    if (rank === undefined) return "#36E0F6";
    if (!Number.isInteger(rank) || rank < 1 || rank > 100) return null;
    if (rank <= 10) return "#36E0F6";
    if (rank <= 20) return "#3FEE56";
    if (rank <= 30) return "#FFDA47";
    if (rank <= 40) return "#FFA85C";
    return "#FA618A";
  };
  globalThis.StudioTagRankColors = Object.freeze({ getTagRankColor });
})();
