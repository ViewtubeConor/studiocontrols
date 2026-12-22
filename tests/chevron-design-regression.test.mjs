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
  const start = app.indexOf("const StudioLegendMultiDropdown");
  const end = app.indexOf("const StudioTopSplitModule", start);
  const legend = app.slice(start, end);
  assert.match(legend, /const right = rail\("chevron", "end", 'data-chevron-rail="true"'\)/);
  assert.match(legend, /sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger/);
  assert.match(legend, /data-end-rail="true"/);
  assert.match(legend, /class="sc-legend-label"/);
  assert.match(legend, /class="sc-legend-count-badge"/);
  assert.doesNotMatch(legend, /sc-dropdown-chevron-inline/);
});

test("none and left collapsing modules use the reserved disclosure rail", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /const disclosure = split === "none" \|\| split === "left" \?[^;]*sc-disclosure/s);
  assert.match(app, /\$\{left\}\$\{splitLabel\(\)\}\$\{right\}\$\{disclosure\}/);
  assert.match(css, /\.sc-collapsing \.sc-module-head\[data-split="none"\][^\n]*grid-template-columns/);
  assert.match(css, /\.sc-collapsing \.sc-module-head\[data-split="left"\][^\n]*grid-template-columns/);
  assert.match(css, /\.sc-disclosure\s*\{/);
});
