import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("global size picker exposes only the five canonical ViewTube tiers", async () => {
  const html = await read("../index.html");
  const options = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(options.slice(0, 5), ["supreme", "standard", "compact", "mini", "micro"]);
  assert.equal(options.filter((value) => ["titanic", "macro", "medium"].includes(value)).length, 0);
});

test("global tier application updates every responsive size surface but preserves explicit local overrides", async () => {
  const app = await read("../app.js");
  assert.match(app, /function applyTier\(tier\)/);
  assert.match(app, /document\.documentElement\.dataset\.size\s*=\s*selected/);
  assert.match(app, /querySelectorAll\("\[data-size-tier-scope\]"\)/);
  assert.match(app, /querySelectorAll\("\[data-size\]"\)/);
  assert.match(app, /querySelectorAll\("\[data-size\]"\)/);
  assert.match(app, /node\.dataset\.fixedSize\s*\|\|\s*selected/);
  assert.match(app, /function resolveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierPolicy === "dominant"/);
  assert.match(app, /SIZE_METRICS\[selected\]\.height \/ SIZE_METRICS\[base\]\.height/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /data-size-tier-scope/);
});

test("canonical tier token contract includes all geometry and typographic dimensions", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.match(tokens, new RegExp("--sc-" + tier + "-" + property + ":"));
    }
    assert.match(tokens, new RegExp(':root\\[data-size="' + tier + '"\\]'));
  }
  assert.match(tokens, /:is\(\.sc-tier-scope,\.sc-scope\)\[data-size="supreme"\]/);
  assert.match(tokens, /:is\(\.sc-tier-scope,\.sc-scope\)\[data-size="micro"\]/);
  assert.match(css, /var\(--sc-icon-size, var\(--sc-font-size\)\)/);
  assert.match(css, /--sc-textarea-font-size:clamp\(/);
  assert.match(css, /--sc-textarea-min-height:calc\(var\(--sc-height\)\*/);
  for (const retired of ["titanic", "macro", "medium"]) {
    assert.doesNotMatch(tokens, new RegExp("--sc-" + retired + "-height:"));
    assert.doesNotMatch(tokens, new RegExp(':root\\[data-size="' + retired + '"\\]'));
  }
});

test("compositions declare an inheritable tier scope while their internal fixed-size controls remain local", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  const grid = await read("../component-grid.js");
  const publish = await read("../publish-bar.js");
  assert.match(html, /data-size-tier-scope/);
  assert.match(app, /data-size-tier-scope/);
  assert.match(grid, /data-size-tier-scope/);
  assert.match(grid, /data-size-tier-policy="dominant"/);
  assert.match(publish, /dataset\.sizeTierScope\s*=\s*"composition"/);
  assert.match(app, /dataset\.fixedSize/);
  const groups = await read("../library-groups.js");
  assert.match(groups, /section\.dataset\.fixedSize = "supreme"/);
  assert.match(groups, /subgroup\.dataset\.fixedSize = "standard"/);
});

test("scoped compositions inherit all five complete tier metrics", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    const rule = tokens.match(new RegExp(":is\\\\(\\\\.sc-tier-scope,\\\\.sc-scope\\\\)\\\\[data-size=\\\\\\"" + tier + "\\\\\\"] \\\\{([^}]+)\\\\}"));
    assert.ok(rule, "missing scoped tier rule: " + tier);
    for (const metric of ["--sc-height:", "--sc-stroke:", "--sc-radius:", "--sc-font-size:", "--sc-text-stroke:", "--sc-icon-stroke:", "--sc-focus:", "--sc-icon-size:", "--sc-scale-ratio:"]) {
      assert.ok(rule[1].includes(metric), tier + " is missing " + metric);
    }
  }
  assert.match(css, /font-size:max\(10px, calc\(var\(--sc-font-size\) \* \.368421\)\)/);
  assert.match(css, /-webkit-text-stroke:calc\(var\(--sc-text-stroke\) \* \.2\) currentColor/);
});

test("word-toggle compact and micro variants use the canonical stroke, radius, and typography tokens", async () => {
  const css = await read("../word-toggle-controls.css");
  assert.match(css, /data-size="compact"\]\{--vwt-font:var\(--sc-compact-font\);--vwt-stroke:var\(--sc-compact-stroke\);--vwt-radius:var\(--sc-compact-radius\)/);
  assert.match(css, /data-size="micro"\]\{--vwt-font:var\(--sc-micro-font\);--vwt-stroke:var\(--sc-micro-stroke\);--vwt-radius:var\(--sc-micro-radius\)/);
  assert.doesNotMatch(css, /data-size="compact"\]\{--vwt-font:29\.333333px/);
  assert.doesNotMatch(css, /data-size="micro"\]\{--vwt-stroke:1\.5px/);
  assert.match(css, /-webkit-text-stroke:var\(--sc-text-stroke\) currentColor/);
});

test("retired experimental tiers are absent from all active tier systems", async () => {
  const files = await Promise.all([
    read("../index.html"), read("../tokens.css"), read("../studio-component-grid.css"),
    read("../word-toggle-controls.js"), read("../word-toggle-controls.css"),
    read("../ai-components.js"), read("../publish-bar.css")
  ]);
  for (const source of files) {
    assert.doesNotMatch(source, /titanic|macro|medium/);
  }
});
