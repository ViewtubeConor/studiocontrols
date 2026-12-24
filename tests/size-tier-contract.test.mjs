import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"];

test("global picker exposes the complete eight-tier ladder in descending size order", async () => {
  const html = await read("../index.html");
  const values = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(values.slice(0, 8), TIERS);
});

test("global tier application preserves fixed controls and resolves composition base policy", async () => {
  const app = await read("../app.js");
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"\]\)/);
  assert.match(app, /function resolveCompositionBase\(scope\)/);
  assert.match(app, /scope\.dataset\.sizeTierPolicy === "dominant"/);
  assert.match(app, /scope\.dataset\.sizeTierBase = base/);
  assert.match(app, /SIZE_METRICS\[selected\]\.height \/ SIZE_METRICS\[base\]\.height/);
  assert.match(app, /node\.dataset\.fixedSize \|\| selected/);
  assert.match(app, /--sc-composition-scale/);
  assert.match(app, /DOMContentLoaded/);
});

test("all eight global and scoped token maps define complete geometry", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of TIERS) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.ok(tokens.includes("--sc-" + tier + "-" + property + ":"), tier + " missing " + property);
    }
    assert.ok(tokens.includes(':root[data-size="' + tier + '"]'));
    assert.ok(tokens.includes(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
    assert.ok(tokens.includes("--sc-chevron-" + tier + ":"));
  }
  assert.ok(tokens.includes("--sc-micro-stroke: 1px"));
  assert.ok(tokens.includes("--sc-micro-radius: 2px"));
  assert.ok(tokens.includes("--sc-micro-focus: .65px"));
  assert.ok(tokens.includes("--sc-chevron-size: var(--sc-chevron-standard); --sc-chevron-stroke:2.5px"));
  assert.ok(tokens.includes("--sc-chevron-size: var(--sc-chevron-compact); --sc-chevron-stroke:1.65px"));
});

test("the eight heights preserve the documented 4px grid and paired progression", async () => {
  const tokens = await read("../tokens.css");
  const expected = { micro:12, mini:20, compact:28, medium:36, standard:44, supreme:60, macro:76, titanic:92 };
  for (const [tier,height] of Object.entries(expected)) assert.ok(tokens.includes("--sc-" + tier + "-height: " + height + "px"));
  assert.ok(tokens.includes("--sc-space: 4px"));
  assert.ok(tokens.includes("--sc-micro-height: 12px"));
  assert.ok(tokens.includes("--sc-standard-height: 44px"));
  assert.ok(tokens.includes("--sc-titanic-height: 92px"));
});

test("split rails and composition dimensions use the shared ratio tokens", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  assert.equal((tokens.match(/--sc-rail-size\s*:/g) || []).length, 1);
  assert.equal((tokens.match(/--sc-split-rail-track\s*:/g) || []).length, 1);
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

test("nested modules and secondary primitive families scale geometry, type and icon strokes", async () => {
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
  assert.ok(rectSwitch.includes("padding-inline: calc(var(--sc-rail-size)*.263158)"));
  assert.ok(badges.includes("stroke-width: var(--sc-icon-stroke)"));
  for (const tier of TIERS) assert.ok(publish.includes('data-size="' + tier + '"'));
});

test("registered spectrum tag remains an explicit donor-size exception", async () => {
  const tags = await read("../spectrum-tags.css");
  const doc = await read("../docs/SIZE-TIER-SCALING.md");
  assert.ok(tags.includes("height: 16px"));
  assert.ok(tags.includes(".is-20px"));
  assert.ok(doc.includes("Named donor exceptions such as the Vault Spectrum Tag"));
});

test("existing intermodule size locks remain intact", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /section\.dataset\.fixedSize = "supreme"/);
  assert.match(groups, /subgroup\.dataset\.fixedSize = "standard"/);
});
