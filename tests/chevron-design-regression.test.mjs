import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the top split module renderer remains defined and registered", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTopSplitModule = \(split\) =>/);
  assert.match(app, /\["StudioTopSplitModule", "Top split module", \(split\) => StudioTopSplitModule\(split\)/);
});

test("all dropdown split variants use the shared trailing chevron rail", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioDropdown =");
  const end = app.indexOf("const LEGEND_MULTI_OPTIONS", start);
  const dropdown = app.slice(start, end);
  assert.match(dropdown, /const right = rail\("chevron", "end", 'data-chevron-rail="true"'\)/);
  assert.match(dropdown, /data-end-rail="true" data-dropdown-trigger/);
  assert.match(dropdown, /\$\{left\}\$\{splitLabel\('data-vt-studio-dropdown-value'\)\}\$\{right\}/);
});

test("Legend Multi-Select uses the shared chevron rail without losing its label or count badge", async () => {
  const app = await read("../app.js");
  const runtime = await read("../legend-multi.js");
  assert.match(runtime, /const CHEVRON_RAIL = '<span class="sc-rail sc-split-rail"[^']*data-rail="end"[^']*data-chevron-rail="true"/);
  assert.match(runtime, /sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger/);
  assert.match(runtime, /data-end-rail="true"/);
  assert.match(runtime, /class="sc-legend-label"/);
  assert.match(runtime, /class="sc-legend-count-badge"/);
  assert.doesNotMatch(runtime, /sc-dropdown-chevron-inline/);
  assert.match(app, /StudioLegendMulti\.create\(\{/);
});

test("none and left collapsing modules keep the shared trailing chevron rail", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = app.indexOf("const StudioCollapsingTopSplitModule");
  const end = app.indexOf("const StudioTopSplitInputModule", start);
  const collapsing = app.slice(start, end);
  assert.match(collapsing, /const right = rail\("chevron", "end", 'data-chevron-rail="true"'\)/);
  assert.match(collapsing, /data-end-rail="true"/);
  assert.doesNotMatch(collapsing, /sc-disclosure/);
  assert.match(css, /\.sc-split-shell\[data-split="none"\]\[data-end-rail="true"\][^}]*grid-template-columns/);
  assert.match(css, /\.sc-split-shell\[data-split="left"\]\[data-end-rail="true"\][^}]*grid-template-columns/);
});
