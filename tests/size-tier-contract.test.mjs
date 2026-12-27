import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["supreme", "standard", "compact", "mini", "micro"];

test("global picker exposes only the five canonical tiers", async () => {
  const html = await read("../index.html");
  const values = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(values.slice(0, 5), TIERS);
});

test("global tier application preserves fixed controls and resolves composition base policy", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["supreme", "standard", "compact", "mini", "micro"\]\)/);
  assert.match(app, /function resolveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierPolicy === "dominant"/);
  assert.match(app, /scope\.dataset\.sizeTierBase = resolveCompositionBase\(scope\)/);
  assert.match(app, /SIZE_METRICS\[scopedTier\]\.height \/ COMPOSITION_BASE_METRICS\[base\]\.height/);
  assert.match(app, /node\.dataset\.fixedSize \|\| selected/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /DOMContentLoaded/);
});

test("all five global and scoped token maps define complete geometry", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of TIERS) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.ok(tokens.includes("--sc-" + tier + "-" + property + ":"), tier + " missing " + property);
    }
    assert.ok(tokens.includes(':root[data-size="' + tier + '"]'));
    assert.ok(tokens.includes(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
  }
  assert.ok(tokens.includes("--sc-micro-stroke: 1px"));
  assert.ok(tokens.includes("--sc-micro-radius: 2px"));
  assert.ok(tokens.includes("--sc-micro-focus: .65px"));
  assert.ok(tokens.includes("--sc-micro-icon-stroke: 1.6"));
  assert.ok(tokens.includes("--sc-chevron-size: var(--sc-chevron-standard); --sc-chevron-stroke:2.5px"));
  assert.ok(tokens.includes("--sc-chevron-size: var(--sc-chevron-compact); --sc-chevron-stroke:1.65px"));
  assert.ok(tokens.includes("--sc-space: 4px"));
});

test("split rail and composition dimensions are derived from the selected tier", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  assert.ok(tokens.includes("--sc-rail-size: calc(var(--sc-height) - (var(--sc-stroke) * 2))"));
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
  assert.ok(tokens.includes("--sc-composition-space: calc(4px * var(--sc-composition-scale, 1))"));
  assert.ok(css.includes("width:var(--sc-chevron-size); height:var(--sc-chevron-size);"));
  assert.ok(css.includes("var(--sc-icon-size, var(--sc-font-size))"));
  assert.ok(tokens.includes("--sc-textarea-font-size: clamp(7px,calc(var(--sc-font-size)*.473684),24.6px)"));
  assert.ok(tokens.includes("--sc-textarea-min-height: calc(var(--sc-height)*2.090909)"));
});

test("compositions are scoped and use dominant or largest classification", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  const grid = await read("../component-grid.js");
  const publish = await read("../publish-bar.js");
  assert.ok(html.includes('data-size-tier-scope="composition"'));
  assert.ok(app.includes('data-size-tier-scope="specimen"'));
  assert.ok(grid.includes('data-size-tier-policy="dominant"'));
  assert.ok(publish.includes('dataset.sizeTierPolicy = "largest"'));
});

test("word toggles, text boxes and module typography inherit the shared tier tokens", async () => {
  const word = await read("../word-toggle-controls.css");
  const textBox = await read("../text-box-controls.css");
  const moduleType = await read("../module-body-typography.css");
  assert.ok(word.includes("--wt-radius:var(--sc-radius)"));
  assert.ok(word.includes("--wt-font-size:var(--sc-font-size)"));
  assert.ok(word.includes("-webkit-text-stroke:var(--sc-text-stroke) currentColor"));
  assert.ok(textBox.includes("--sc-textbox-font-size:clamp(7px,calc(var(--sc-font-size)*.473684),24.6px)"));
  assert.ok(moduleType.includes("font-size:max(10px,calc(var(--sc-font-size)*.394737))"));
});

test("retired tiers are absent from active size systems", async () => {
  const files = await Promise.all([
    read("../index.html"), read("../tokens.css"), read("../studio-component-grid.css"),
    read("../word-toggle-controls.js"), read("../word-toggle-controls.css"),
    read("../ai-components.js"), read("../publish-bar.css"), read("../text-box-controls.css")
  ]);
  for (const source of files) assert.doesNotMatch(source, /titanic|macro|medium/);
});

test("intermodule organizer is not part of size-tier changes", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /section\.dataset\.fixedSize = "supreme"/);
  assert.match(groups, /subgroup\.dataset\.fixedSize = "standard"/);
});

test("nested modules and secondary primitive families scale all geometry, type and icon strokes", async () => {
  const modules = await read("../module-controls.css");
  const core = await read("../studio-controls.css");
  const tagEditor = await read("../tag-editor.css");
  const rectSwitch = await read("../rect-switch.css");
  const badges = await read("../closeable-badges.css");
  const publish = await read("../publish-bar.css");
  assert.ok(modules.includes("--sc-ms-height:var(--sc-height)"));
  assert.ok(modules.includes("gap:var(--sc-composition-space,var(--sc-space,4px))"));
  assert.ok(modules.includes("padding:calc(var(--sc-height)*.272727)"));
  assert.ok(core.includes("var(--sc-icon-size, var(--sc-font-size))"));
  assert.ok(core.includes("var(--sc-textarea-text-stroke)"));
  assert.ok(tagEditor.includes("padding:0 calc(var(--sc-height)*.272727)"));
  assert.ok(tagEditor.includes("stroke-width:var(--sc-icon-stroke)"));
  assert.ok(rectSwitch.includes("padding-inline: calc(var(--sc-height)*.227273)"));
  assert.ok(badges.includes("stroke-width: var(--sc-icon-stroke)"));
  for (const tier of TIERS) assert.ok(publish.includes('data-size="' + tier + '"'));
});

test("registered spectrum tag remains an explicit fixed-size donor exception", async () => {
  const tags = await read("../spectrum-tags.css");
  const doc = await read("../docs/SIZE-TIER-SCALING.md");
  assert.ok(tags.includes("height: 16px"));
  assert.ok(tags.includes(".is-20px"));
  assert.ok(doc.includes("Named donor exceptions such as the Vault Spectrum Tag"));
});

test("all composition base tiers are captured before global tier mutation", async () => {
  const app = await read("../app.js");
  const capture = app.indexOf("const scopes = [...document.querySelectorAll");
  const rootMutation = app.indexOf('document.documentElement.dataset.size = selected');
  const scopeMutation = app.indexOf("scope.dataset.size = scopedTier");
  assert.ok(capture >= 0 && capture < rootMutation && rootMutation < scopeMutation);
  assert.match(app, /node\.closest\("\[data-size-tier-scope\]"\) !== scope/);
  assert.match(app, /if \(scope\.dataset\.fixedSize\)/);
});
