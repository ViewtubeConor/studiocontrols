import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["supreme", "standard", "compact", "mini", "micro"];

test("global size picker exposes only the five canonical tiers", async () => {
  const html = await read("../index.html");
  const options = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(options.slice(0, 5), TIERS);
});

test("global tier application preserves fixed local controls and scales compositions by their declared policy", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["supreme", "standard", "compact", "mini", "micro"\]\)/);
  assert.match(app, /function resolveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierPolicy === "dominant"/);
  assert.match(app, /node\.dataset\.fixedSize \|\| selected/);
  assert.match(app, /SIZE_METRICS\[selected\]\.height \/ SIZE_METRICS\[base\]\.height/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /DOMContentLoaded/);
});

test("all five tiers define complete global and scoped geometry tokens", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  for (const tier of TIERS) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.match(tokens, new RegExp("--sc-" + tier + "-" + property + ":"));
    }
    assert.match(tokens, new RegExp(':root\\[data-size="' + tier + '"\\]'));
    const rule = tokens.match(new RegExp(':is\\(\\.sc-tier-scope,\\.sc-scope\\)\\[data-size="' + tier + '"\\] \\{([^}]+)\\}'));
    assert.ok(rule, "missing scoped tier rule: " + tier);
    for (const metric of ["--sc-height:", "--sc-stroke:", "--sc-radius:", "--sc-font-size:", "--sc-text-stroke:", "--sc-icon-stroke:", "--sc-focus:", "--sc-icon-size:", "--sc-scale-ratio:"]) {
      assert.ok(rule[1].includes(metric), tier + " is missing " + metric);
    }
  }
  assert.ok(css.includes("var(--sc-icon-size, var(--sc-font-size))"));
  assert.ok(tokens.includes("--sc-textarea-font-size: clamp("));
  assert.ok(tokens.includes("--sc-textarea-min-height: calc(var(--sc-height)*"));
  assert.ok(css.includes("width:var(--sc-chevron-size); height:var(--sc-chevron-size);"));
  assert.ok(tokens.includes("[data-fixed-size] { --sc-composition-scale: 1;"));
});

test("tier ratios preserve the documented 60, 44, 28, 20 and 12 pixel height lattice", async () => {
  const tokens = await read("../tokens.css");
  assert.match(tokens, /--sc-supreme-height: 60px/);
  assert.match(tokens, /--sc-standard-height: 44px/);
  assert.match(tokens, /--sc-compact-height: 28px/);
  assert.match(tokens, /--sc-mini-height: 20px/);
  assert.match(tokens, /--sc-micro-height: 12px/);
  assert.match(tokens, /--sc-micro-stroke: 1px/);
  assert.match(tokens, /--sc-micro-radius: 2px/);
  assert.match(tokens, /--sc-micro-focus: \.65px/);
});

test("compositions participate in the global selector without changing intermodule structure", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  const grid = await read("../component-grid.js");
  const publish = await read("../publish-bar.js");
  const groups = await read("../library-groups.js");
  assert.match(html, /data-size-tier-scope="composition"/);
  assert.match(app, /data-size-tier-scope="specimen"/);
  assert.match(grid, /data-size-tier-policy="dominant"/);
  assert.match(publish, /dataset\.sizeTierScope = "composition"/);
  assert.match(groups, /additional-components/);
});

test("word toggles use the shared tier tokens instead of independent hardcoded scales", async () => {
  const css = await read("../word-toggle-controls.css");
  assert.ok(css.includes('.sc-vertical-word-toggle[data-size="compact"]{--vwt-font:var(--sc-compact-font);--vwt-stroke:var(--sc-compact-stroke);--vwt-radius:var(--sc-compact-radius);'));
  assert.ok(css.includes('.sc-vertical-word-toggle[data-size="micro"]{--vwt-font:var(--sc-micro-font);--vwt-stroke:var(--sc-micro-stroke);--vwt-radius:var(--sc-micro-radius);'));
  assert.ok(!css.includes('--vwt-font:29.333333px'));
});

test("retired experimental tiers are absent from active tier systems", async () => {
  const files = await Promise.all([
    read("../index.html"), read("../tokens.css"), read("../studio-component-grid.css"),
    read("../word-toggle-controls.js"), read("../word-toggle-controls.css"),
    read("../ai-components.js"), read("../publish-bar.css")
  ]);
  for (const source of files) assert.doesNotMatch(source, /titanic|macro|medium/);
});
