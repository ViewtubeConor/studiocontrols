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

test("global tier application propagates responsive nested scopes and preserves fixed overrides", async () => {
  const app = await read("../app.js");
  assert.match(app, /function applyTier\(tier\)/);
  assert.match(app, /document\.documentElement\.dataset\.size\s*=\s*selected/);
  assert.match(app, /querySelectorAll\("\[data-size-tier-scope\]"\)/);
  assert.match(app, /node\.dataset\.fixedSize\s*\|\|\s*owner\?\.dataset\.size\s*\|\|\s*selected/);
  assert.match(app, /function responsiveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierOffset/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /node\.closest\("\[data-size-tier-scope\]"\)/);
  assert.match(app, /window\.addEventListener\("resize"/);
  assert.match(app, /responsiveTierIsMobile/);
});
test("canonical tier token contract includes all geometry and typographic dimensions", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.match(tokens, new RegExp("--sc-" + tier + "-" + property + ":"));
    }
    assert.match(tokens, new RegExp(':root\\[data-size="' + tier + '"\\]'));
  }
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
  const groups = await read("../library-groups.js");
  assert.match(html, /data-size-tier-scope/);
  assert.match(app, /data-size-tier-scope/);
  assert.match(grid, /data-size-tier-scope/);
  assert.match(publish, /dataset\.sizeTierScope\s*=\s*"composition"/);
  assert.match(app, /dataset\.fixedSize/);
  assert.match(groups, /section\.dataset\.fixedSize = "supreme"/);
  assert.match(groups, /subgroup\.dataset\.fixedSize = "standard"/);
});

test("size-bearing nodes inherit all five complete tier metrics", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    const rootRule = tokens.split("\n").find((line) => line.startsWith(':root[data-size="' + tier + '"]'));
    const scopeRule = tokens.split("\n").find((line) => line.startsWith(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
    assert.ok(rootRule, "missing root tier rule: " + tier);
    assert.ok(scopeRule, "missing nested scope tier rule: " + tier);
    for (const rule of [rootRule, scopeRule]) {
      for (const metric of ["--sc-height:", "--sc-stroke:", "--sc-radius:", "--sc-font-size:", "--sc-text-stroke:", "--sc-icon-stroke:", "--sc-focus:", "--sc-icon-size:", "--sc-scale-ratio:"]) {
        assert.ok(rule.includes(metric), tier + " is missing " + metric);
      }
    }
  }
  assert.ok(tokens.includes("[data-size] {"));
  assert.ok(tokens.includes("--sc-rail-size: calc(var(--sc-height) - (var(--sc-stroke) * 2))"));
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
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

test("textarea remains outside the one-line height lattice but scales its own full writing-surface contract", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  for (const [tier, font, stroke] of [
    ["supreme", "25px", ".68px"],
    ["standard", "18px", ".5px"],
    ["compact", "14px", ".35px"],
    ["mini", "17.5px", ".4px"],
    ["micro", "10px", ".4px"],
  ]) {
    assert.ok(tokens.includes("--sc-textarea-" + tier + "-font-size: " + font));
    assert.ok(tokens.includes("--sc-textarea-" + tier + "-text-stroke: " + stroke));
    assert.ok(css.includes('[data-size="' + tier + '"] .sc-textarea'));
  }
  assert.match(tokens, /--sc-textarea-min-height: 92px/);
  assert.match(tokens, /--sc-textarea-line-height: \.85/);
  assert.match(css, /padding:calc\(var\(--sc-textarea-font-size\)\*\.666667\) calc\(var\(--sc-textarea-font-size\)\*\.555556\)/);
});

test("the size picker rejects unsupported values and falls back to Standard", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["supreme", "standard", "compact", "mini", "micro"\]\)/);
  assert.match(app, /const selected = SIZE_TIERS\.includes\(tier\) \? tier : "standard"/);
});
