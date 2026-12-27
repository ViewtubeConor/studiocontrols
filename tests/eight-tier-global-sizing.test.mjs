import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"];
const HEIGHTS = { titanic:92, macro:76, supreme:60, standard:44, medium:36, compact:28, mini:20, micro:12 };
const RATIOS = { titanic:2.090909, macro:1.727273, supreme:1.363636, standard:1, medium:.818182, compact:.636364, mini:.454545, micro:.272727 };

test("top-level global size control exposes all eight tiers in descending size order", async () => {
  const html = await read("../index.html");
  const options = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(options.slice(0, 8), TIERS);
  assert.match(html, /eight global size tiers/i);
});

test("application tier registry and height metrics include all eight selectable tiers", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"\]\)/);
  for (const [tier, height] of Object.entries(HEIGHTS)) {
    assert.match(app, new RegExp(tier + ":\\{height:" + height + "\\}"));
  }
  assert.match(app, /const selectedIndex = SIZE_TIERS\.indexOf\(selected\)/);
  assert.match(app, /selectedIndex \+ offset/);
});

test("all eight tiers define complete root, element and nested composition token maps", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of TIERS) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.ok(tokens.includes("--sc-" + tier + "-" + property + ":"), tier + " missing " + property);
    }
    assert.ok(tokens.includes("--sc-chevron-" + tier + ":"));
    assert.ok(tokens.includes(':root[data-size="' + tier + '"]'));
    assert.ok(tokens.includes('[data-size="' + tier + '"]'));
    assert.ok(tokens.includes(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
  }
});

test("eight-tier ratios are normalized to Standard 44px and composition scaling uses selected/base height", async () => {
  const tokens = await read("../tokens.css");
  const app = await read("../app.js");
  for (const [tier, ratio] of Object.entries(RATIOS)) {
    const match = tokens.match(new RegExp(':root\\[data-size="' + tier + '"\\] \\{[^}]*--sc-scale-ratio:\\s*([0-9.]+)'));
    assert.ok(match, tier + " is missing its root scale ratio");
    assert.ok(Math.abs(Number(match[1]) - ratio) < 0.000001, tier + " has incorrect standard-relative ratio");
  }
  assert.match(app, /SIZE_METRICS\[scopedTier\]\.height \/ SIZE_METRICS\[base\]\.height/);
  assert.match(tokens, /--sc-composition-space:\s*calc\(4px \* var\(--sc-composition-scale, 1\)\)/);
});

test("global changes propagate to every eligible design while preserving fixed and local tier overrides", async () => {
  const app = await read("../app.js");
  assert.match(app, /document\.documentElement\.dataset\.size\s*=\s*selected/);
  assert.match(app, /querySelectorAll\("\[data-size-tier-scope\]"\)/);
  assert.match(app, /node\.dataset\.fixedSize \|\| \(node\.dataset\.sizeTierOffset !== undefined \? resolveElementTier\(inheritedTier, node\.dataset\.sizeTierOffset\) : inheritedTier\)/);
  assert.match(app, /responsiveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierOffset/);
  assert.match(app, /window\.addEventListener\("resize"/);
});

test("all eight tier tokens retain derived split-rail geometry and complete typography/icon/focus metrics", async () => {
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes("--sc-rail-size: calc(var(--sc-height) - (var(--sc-stroke) * 2))"));
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
  for (const tier of TIERS) {
    const root = tokens.split("\n").find((line) => line.startsWith(':root[data-size="' + tier + '"]'));
    const scope = tokens.split("\n").find((line) => line.startsWith(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
    assert.ok(root && scope, "missing tier rule: " + tier);
    for (const rule of [root, scope]) {
      for (const metric of ["--sc-height:", "--sc-stroke:", "--sc-radius:", "--sc-font-size:", "--sc-text-stroke:", "--sc-icon-stroke:", "--sc-focus:", "--sc-chevron-size:", "--sc-icon-size:", "--sc-scale-ratio:"]) {
        assert.ok(rule.includes(metric), tier + " missing " + metric);
      }
    }
  }
});

test("the upload-frame badge is an explicit Compact exception using the shared local tier geometry", async () => {
  const app = await read("../app.js");
  const css = await read("../upload-frame.css");
  assert.match(app, /sc-upload-badge" data-size="compact" data-fixed-size="compact"/);
  assert.match(css, /grid-template-columns:var\(--sc-rail-size\) minmax\(0,1fr\) var\(--sc-rail-size\)/);
  assert.match(css, /border:var\(--sc-stroke\) solid/);
  assert.doesNotMatch(css, /--sc-compact-(height|stroke|radius|font)/);
});

test("Publisher Bar responsive stacking covers every one of the eight global tiers", async () => {
  const css = await read("../publish-bar.css");
  for (const tier of TIERS) assert.match(css, new RegExp('@container \\(max-width:[0-9]+px\\) \\{ :is\\(\\.sc-tier-scope,\\.sc-scope\\)\\[data-size="' + tier + '"\\] \\.pb \\.pb-bar'));
});

test("AI state chips retain their intended Compact size as explicit fixed subcontrols", async () => {
  const js = await read("../ai-components.js");
  const css = await read("../ai-components.css");
  assert.match(js, /data-size="compact" data-fixed-size="compact" data-ac-state/);
  assert.match(css, /height:var\(--sc-height\).*border:var\(--sc-stroke\).*border-radius:var\(--sc-radius\)/);
  assert.doesNotMatch(css, /--sc-compact-(height|stroke|radius)/);
});

test("mixed-tier composition elements support explicit relative offsets and clamp to the eight-tier endpoints", async () => {
  const app = await read("../app.js");
  assert.match(app, /function resolveElementTier\(ownerTier, offsetValue = 0\)/);
  assert.match(app, /node\.dataset\.sizeTierOffset !== undefined \? resolveElementTier\(inheritedTier, node\.dataset\.sizeTierOffset\)/);
  assert.match(app, /Math\.max\(0, Math\.min\(SIZE_TIERS\.length - 1, baseIndex \+ offset\)\)/);
  assert.match(app, /node\.dataset\.fixedSize \|\|/);
});

test("newly mounted tier-bearing designs inherit the current top-level global selection", async () => {
  const app = await read("../app.js");
  assert.match(app, /const globalSizeTierObserver = new MutationObserver/);
  assert.match(app, /globalSizeTierObserver\.observe\(document\.body, \{ childList:true, subtree:true \}\)/);
  assert.match(app, /if \(addedTierContent\) applyTier\(document\.querySelector\("#size-tier"\)\.value\)/);
});
