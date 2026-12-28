/* Interactive Checklist's opt-in proportional tier resolver.
   Keep this manifest independent from DOM state so every selection is resolved
   from the original Standard reference, never from a previously scaled tier. */
(() => {
  "use strict";

  const TIERS = Object.freeze(["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]);
  const METRICS = Object.freeze({
    titanic: Object.freeze({ height: 92 }),
    macro: Object.freeze({ height: 76 }),
    supreme: Object.freeze({ height: 60 }),
    standard: Object.freeze({ height: 44 }),
    medium: Object.freeze({ height: 36 }),
    compact: Object.freeze({ height: 28 }),
    mini: Object.freeze({ height: 20 }),
    micro: Object.freeze({ height: 12 })
  });
  const REFERENCE_TIER = "standard";

  function normalizeTier(tier, fallback = REFERENCE_TIER) {
    return Object.prototype.hasOwnProperty.call(METRICS, tier) ? tier : fallback;
  }

  function resolveCompositionTier(selectedTier) {
    return normalizeTier(selectedTier);
  }

  function resolveChildTier(originTier, selectedCompositionTier) {
    const origin = normalizeTier(originTier);
    const selected = normalizeTier(selectedCompositionTier);
    const targetHeight = METRICS[origin].height * METRICS[selected].height / METRICS[REFERENCE_TIER].height;

    return TIERS.reduce((best, candidate) => {
      const candidateError = Math.abs(Math.log(METRICS[candidate].height / targetHeight));
      const bestError = Math.abs(Math.log(METRICS[best].height / targetHeight));
      return candidateError < bestError ? candidate : best;
    }, TIERS[0]);
  }

  globalThis.StudioChecklistSizing = Object.freeze({
    tiers: TIERS,
    metrics: METRICS,
    referenceTier: REFERENCE_TIER,
    normalizeTier,
    resolveCompositionTier,
    resolveChildTier
  });
})();
