import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../interactive-checklist-sizing.js";

const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const checklistSource = readFileSync(new URL("../interactive-checklist.js", import.meta.url), "utf8");
const checklistCss = readFileSync(new URL("../interactive-checklist.css", import.meta.url), "utf8");
const indexSource = readFileSync(new URL("../index.html", import.meta.url), "utf8");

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

test("Medium subtitle preserves its original ratio across all eight composition tiers", () => {
  const expected = {
    titanic: "macro",
    macro: "supreme",
    supreme: "standard",
    standard: "medium",
    medium: "compact",
    compact: "mini",
    mini: "mini",
    micro: "micro"
  };
  for (const [compositionTier, childTier] of Object.entries(expected)) {
    assert.equal(resolveChecklistChildTier("medium", compositionTier), childTier);
  }
});

test("Standard-origin checkbox matches the composition tier at all eight sizes", () => {
  const expected = Object.fromEntries(Object.keys(CHECKLIST_SIZE_METRICS).map((tier) => [tier, tier]));
  for (const [compositionTier, childTier] of Object.entries(expected)) {
    assert.equal(resolveChecklistChildTier("standard", compositionTier), childTier);
  }
});

test("returning to Standard restores the original Medium subtitle and Standard checkbox tiers", () => {
  assert.equal(resolveChecklistChildTier("medium", "standard"), "medium");
  assert.equal(resolveChecklistChildTier("standard", "standard"), "standard");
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
  const direct = resolveChecklistChildTier("medium", "titanic");
  resolveChecklistChildTier("medium", "micro");
  resolveChecklistChildTier("medium", "standard");
  assert.equal(resolveChecklistChildTier("medium", "titanic"), direct);
});

test("invalid tiers safely fall back to Standard", () => {
  assert.equal(resolveChecklistChildTier("not-a-tier", "supreme"), "supreme");
  assert.equal(resolveChecklistChildTier("medium", "not-a-tier"), "medium");
});

test("the global tier engine opts into ratio resolution only for explicitly configured scopes", () => {
  assert.ok(appSource.includes('scope.dataset.sizeTierPolicy === "preserve-ratios"'));
  assert.ok(appSource.includes("resolveChildTier(originTier"));
  assert.ok(appSource.includes("window.StudioSizeMetrics = SIZE_METRICS"));
  assert.ok(appSource.includes("node.dataset.sizeTierScaling"));
});

test("Interactive Checklist declares Standard as its composition reference", () => {
  assert.ok(checklistSource.includes('composition.dataset.sizeTierBase = "standard"'));
  assert.ok(checklistSource.includes('composition.dataset.sizeTierPolicy = "preserve-ratios"'));
  assert.ok(checklistSource.includes('composition.className = "sc-section sc-tier-scope sc-interactive-checklist-composition"'));
});

test("the checkbox starts at Standard and every new row follows the selected composition tier", () => {
  assert.ok(checklistSource.includes('size: "standard"'));
  assert.ok(checklistSource.includes('row.dataset.sizeTierOrigin = "standard"'));
  assert.ok(checklistSource.includes('checkbox.dataset.sizeTierScaling = "follow-base"'));
  assert.ok(!checklistSource.includes('size: "supreme"'));
});

test("the subtitle starts Medium and is resolved proportionally instead of being fixed", () => {
  assert.ok(checklistSource.includes('subtitlePrimitive.root.dataset.size = "medium"'));
  assert.ok(checklistSource.includes('subtitlePrimitive.field.dataset.sizeTierScaling = "preserve-ratio"'));
  assert.ok(!checklistSource.includes('data-fixed-size="medium"'));
  assert.ok(!checklistSource.includes('data-size="compact" data-size-tier-origin="compact"'));
});

test("composition-owned row geometry and typography scale from the Standard composition ratio", () => {
  assert.ok(checklistCss.includes("var(--sc-checklist-scale, 1)"));
  assert.ok(checklistCss.includes("grid-template-columns: var(--sc-height) minmax(0, 1fr) auto"));
  assert.ok(!checklistCss.includes("--sc-standard-height"));
  assert.ok(!checklistCss.includes("--sc-compact-height"));
});

test("the shared metric source loads before the checklist can resolve its tiers", () => {
  assert.ok(indexSource.indexOf('src="./app.js"') < indexSource.indexOf('src="./interactive-checklist-sizing.js"'));
  assert.ok(indexSource.indexOf('src="./interactive-checklist-sizing.js"') < indexSource.indexOf('src="./interactive-checklist.js"'));
});
