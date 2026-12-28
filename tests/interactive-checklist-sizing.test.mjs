import test from "node:test";
import assert from "node:assert/strict";
import "../interactive-checklist-sizing.js";

const {
  referenceTier: CHECKLIST_REFERENCE_TIER,
  metrics: CHECKLIST_SIZE_METRICS,
  resolveChildTier: resolveChecklistChildTier,
  resolveCompositionTier: resolveChecklistCompositionTier
} = globalThis.StudioChecklistSizing;

test("Interactive Checklist keeps Standard as its fixed reference tier", () => {
  assert.equal(CHECKLIST_REFERENCE_TIER, "standard");
  assert.equal(resolveChecklistCompositionTier("supreme"), "supreme");
});

test("Standard-origin children follow the selected composition tier", () => {
  for (const tier of Object.keys(CHECKLIST_SIZE_METRICS)) {
    assert.equal(resolveChecklistChildTier("standard", tier), tier);
  }
});

test("Compact subtitle preserves its original ratio when the composition is Supreme", () => {
  assert.equal(resolveChecklistChildTier("compact", "supreme"), "medium");
});

test("Supreme checkbox preserves its original ratio when the composition is Supreme", () => {
  assert.equal(resolveChecklistChildTier("supreme", "supreme"), "macro");
});

test("returning to Standard restores the original Compact and Supreme child tiers", () => {
  assert.equal(resolveChecklistChildTier("compact", "standard"), "compact");
  assert.equal(resolveChecklistChildTier("supreme", "standard"), "supreme");
});

test("every resolved child tier is one of the eight canonical tiers", () => {
  const canonical = Object.keys(CHECKLIST_SIZE_METRICS);
  for (const origin of canonical) {
    for (const selected of canonical) {
      assert.ok(canonical.includes(resolveChecklistChildTier(origin, selected)));
    }
  }
});

test("tier resolution is deterministic and independent of previous selections", () => {
  const direct = resolveChecklistChildTier("compact", "titanic");
  resolveChecklistChildTier("compact", "micro");
  resolveChecklistChildTier("compact", "standard");
  assert.equal(resolveChecklistChildTier("compact", "titanic"), direct);
});

test("invalid tiers safely fall back to Standard", () => {
  assert.equal(resolveChecklistChildTier("not-a-tier", "supreme"), "supreme");
  assert.equal(resolveChecklistChildTier("compact", "not-a-tier"), "compact");
});
