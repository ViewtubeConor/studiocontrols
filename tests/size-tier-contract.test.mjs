import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("global size picker exposes all eight canonical size tiers", async () => {
  const html = await read("../index.html");
  const picker = html.match(/<select id="size-tier">([\s\S]*?)<\/select>/)?.[1] ?? "";\n  const options = [...picker.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(options.slice(0, 8), ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]);
  assert.equal(options.length, 8);
});

test("global tier application propagates responsive nested scopes and preserves fixed overrides", async () => {
  const app = await read("../app.js");
  assert.match(app, /function applyTier\(tier\)/);
  assert.match(app, /document\.documentElement\.dataset\.size\s*=\s*selected/);
  assert.match(app, /querySelectorAll\("\[data-size-tier-scope\]"\)/);
  assert.match(app, /node\.dataset\.fixedSize \|\| \(node\.dataset\.sizeTierOffset !== undefined \? resolveElementTier\(inheritedTier, node\.dataset\.sizeTierOffset\) : inheritedTier\)/);
  assert.match(app, /function responsiveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierOffset/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /node\.closest\("\[data-size-tier-scope\]"\)/);
  assert.match(app, /window\.addEventListener\("resize"/);
  assert.match(app, /responsiveTierIsMobile/);
});
test("canonical tier token contract includes all geometry and typographic dimensions", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.match(tokens, new RegExp("--sc-" + tier + "-" + property + ":"));
    }
    assert.match(tokens, new RegExp(':root\\[data-size="' + tier + '"\\]'));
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

test("size-bearing nodes inherit all eight complete tier metrics", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    const rootRule = tokens.split("\n").find((line) => line.startsWith(':root[data-size="' + tier + '"]'));
    const scopeRule = tokens.split("\n").find((line) => line.startsWith(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
    assert.ok(rootRule && scopeRule, "missing root or nested tier rule: " + tier);
    for (const rule of [rootRule, scopeRule]) {
      for (const metric of ["--sc-height:", "--sc-stroke:", "--sc-radius:", "--sc-font-size:", "--sc-text-stroke:", "--sc-icon-stroke:", "--sc-focus:", "--sc-icon-size:", "--sc-scale-ratio:"]) {
        assert.ok(rule.includes(metric), tier + " is missing " + metric);
      }
    }
  }
  assert.ok(tokens.includes("[data-size] {"));
  assert.ok(tokens.includes("--sc-rail-size: calc(var(--sc-height) - (var(--sc-stroke) * 2))"));
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
  assert.ok(css.includes("font-size:max(10px,calc(var(--sc-font-size)*.368421))"));
  assert.match(css, /-webkit-text-stroke:\s*calc\(var\(--sc-text-stroke\)/);
});
test("horizontal and vertical word toggles inherit the complete global tier geometry without a five-tier override table", async () => {
  const css = await read("../word-toggle-controls.css");
  assert.match(css, /\.sc-word-toggle,\.vt-word-toggle\{--wt-height:var\(--sc-height\);--wt-font-size:var\(--sc-font-size\);--wt-stroke:var\(--sc-stroke\);--wt-radius:var\(--sc-radius\)/);
  assert.match(css, /\.sc-vertical-word-toggle\{--vwt-font:var\(--sc-font-size\);--vwt-stroke:var\(--sc-stroke\);--vwt-radius:var\(--sc-radius\)/);
  assert.doesNotMatch(css, /\.sc-word-toggle\[data-size=/);
  assert.doesNotMatch(css, /\.sc-vertical-word-toggle\[data-size=/);
});

test("textarea typography and stroke scale from the active composition tier ratio", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  assert.match(tokens, /--sc-textarea-font-size: clamp\(7px,calc\(var\(--sc-font-size\)\*\.473684\),24\.6px\)/);
  assert.match(tokens, /--sc-textarea-text-stroke: calc\(var\(--sc-text-stroke\)\*\.5\)/);
  assert.match(css, /font-size:var\(--sc-textarea-font-size\)/);
  assert.match(css, /-webkit-text-stroke:var\(--sc-textarea-text-stroke\)/);
  assert.match(tokens, /--sc-textarea-line-height: \.85/);
  assert.match(tokens, /--sc-textarea-min-height: calc\(var\(--sc-height\)\*2\.090909\)/);
});

test("the size picker rejects unsupported values and falls back to Standard", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"\]\)/);
  assert.match(app, /const selected = SIZE_TIERS\.includes\(tier\) \? tier : "standard"/);
});
