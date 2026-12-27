import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"];

test("global size picker exposes all eight selectable tiers", async () => {
  const html = await read("../index.html");
  const values = [...html.matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(values.slice(0, 8), TIERS);
  assert.match(html, /eight global size tiers/i);
});

test("global tier registry propagates through responsive composition scopes", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"\]\)/);
  assert.match(app, /const SIZE_METRICS = Object\.freeze\(\{ titanic:\{height:92\}, macro:\{height:76\}, supreme:\{height:60\}, standard:\{height:44\}, medium:\{height:36\}, compact:\{height:28\}, mini:\{height:20\}, micro:\{height:12\} \}\)/);
  assert.match(app, /function responsiveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierOffset/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /node\.dataset\.fixedSize \|\| owner\?\.dataset\.size \|\| selected/);
});

test("all eight tiers have complete root and nested geometry token maps", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of TIERS) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.ok(tokens.includes("--sc-" + tier + "-" + property + ":"), tier + " missing " + property);
    }
    assert.ok(tokens.includes("--sc-chevron-" + tier + ":"));
    assert.ok(tokens.includes(':root[data-size="' + tier + '"]'));
    assert.ok(tokens.includes(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
  }
});

test("eight tier ratios are normalized to Standard 44px", async () => {
  const tokens = await read("../tokens.css");
  const ratios = { titanic:"2.090909", macro:"1.727273", supreme:"1.363636", standard:"1", medium:".818182", compact:".636364", mini:".454545", micro:".272727" };
  for (const [tier, ratio] of Object.entries(ratios)) assert.ok(tokens.includes("--sc-scale-ratio: " + ratio), tier + " ratio mismatch");
});

test("composition ratio, fixed-size and split-rail contracts remain intact", async () => {
  const tokens = await read("../tokens.css");
  const app = await read("../app.js");
  assert.match(app, /SIZE_METRICS\[scopedTier\]\.height \/ COMPOSITION_BASE_METRICS\[base\]\.height/);
  assert.ok(tokens.includes("--sc-rail-size: calc(var(--sc-height) - (var(--sc-stroke) * 2))"));
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
  assert.match(tokens, /--sc-composition-space:\s*calc\(4px \* var\(--sc-composition-scale, 1\)\)/);
});

test("all size-bearing nodes inherit complete tier metrics while fixed overrides remain explicit", async () => {
  const tokens = await read("../tokens.css");
  const app = await read("../app.js");
  for (const tier of TIERS) {
    const root = tokens.split("\n").find((line) => line.startsWith(':root[data-size="' + tier + '"]'));
    const scope = tokens.split("\n").find((line) => line.startsWith(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
    assert.ok(root && scope, "missing root/scope mapping for " + tier);
    for (const rule of [root, scope]) {
      for (const metric of ["--sc-height:", "--sc-stroke:", "--sc-radius:", "--sc-font-size:", "--sc-text-stroke:", "--sc-icon-stroke:", "--sc-focus:", "--sc-chevron-size:", "--sc-icon-size:", "--sc-scale-ratio:"]) assert.ok(rule.includes(metric), tier + " missing " + metric);
    }
  }
  assert.match(app, /node\.dataset\.fixedSize/);
});
