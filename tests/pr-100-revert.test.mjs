import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("dropdown split variants use the shared split shell and retain the end disclosure rail", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /const right = rail\("chevron", "end", 'data-chevron-rail="true"'\);/);
  assert.match(app, /data-end-rail="true" data-dropdown-trigger/);
  assert.match(app, /class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger"/);
  assert.match(css, /\.sc-split-shell\[data-split="none"\]\[data-end-rail="true"\]\s*\{[^}]*grid-template-columns:minmax\(0,1fr\) var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.sc-split-shell\[data-split="left"\]\[data-end-rail="true"\]\s*\{[^}]*grid-template-columns:var\(--sc-split-rail-track\) minmax\(0,1fr\) var\(--sc-split-rail-track\)/s);
});

test("Legend Multi uses the canonical shared dropdown trigger and chevron rail", async () => {
  const legend = await read("../legend-multi.js");
  assert.match(legend, /class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger"/);
  assert.match(legend, /data-split="none" data-end-rail="true" data-legend-trigger/);
  assert.match(legend, /const CHEVRON_RAIL = '<span class="sc-rail sc-split-rail"/);
  assert.match(legend, /globalThis\.StudioDropdownLayer\?\.attach\(trigger, menu\)/);
  assert.doesNotMatch(legend, /sc-dropdown-chevron-inline/);
});

test("top split and collapsing module specimens retain shared geometry and nested section markup", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTopSplitModule = \(split\) =>/);
  assert.match(app, /const StudioCollapsingTopSplitModule = \(split\) =>/);
  assert.match(app, /class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split"/);
  assert.match(app, /<details class="sc-inner-section" data-vt-studio-inner-section="true"/);
  assert.match(app, /data-end-rail="true" data-size="standard"/);
});

test("shared end-rail sizing has no Legend-specific geometry override", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-split-shell\[data-split="none"\]\[data-end-rail="true"\]\s*\{[^}]*grid-template-columns:minmax\(0,1fr\) var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.sc-split-shell\[data-split="left"\]\[data-end-rail="true"\]\s*\{[^}]*grid-template-columns:var\(--sc-split-rail-track\) minmax\(0,1fr\) var\(--sc-split-rail-track\)/s);
  assert.doesNotMatch(css, /\.sc-legend-trigger\s*>\s*\.sc-rail/);
});
