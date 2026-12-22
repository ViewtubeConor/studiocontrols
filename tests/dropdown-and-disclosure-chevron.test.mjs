import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("none and left dropdown variants reserve the shared right chevron rail", async () => {
  const app = await read("../app.js");
  assert.match(app, /const right = rail\("chevron", "end", 'data-chevron-rail="true"'\)/);
  assert.match(app, /data-end-rail="true" data-dropdown-trigger/);
});

test("none and left collapsing modules show a right-side disclosure chevron", async () => {
  const app = await read("../app.js");
  assert.match(app, /const disclosure = split === "none" \|\| split === "left" \?[^;]*sc-disclosure/s);
  assert.match(app, /\$\{left\}\$\{splitLabel\(\)\}\$\{right\}\$\{disclosure\}/);
});

test("Legend Multi-Select uses the shared global dropdown chevron rail", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = app.indexOf("const StudioLegendMultiDropdown");
  const end = app.indexOf("const StudioTopSplitModule", start);
  const legend = app.slice(start, end);
  assert.match(legend, /sc-split-shell/);
  assert.match(legend, /data-end-rail="true"/);
  assert.match(legend, /rail\("chevron", "end", 'data-chevron-rail="true"'\)/);
  assert.doesNotMatch(legend, /sc-dropdown-chevron-inline/);
  assert.match(css, /\.sc-legend-trigger\s*>\s*\.sc-rail\[data-rail="end"\]/);
});
