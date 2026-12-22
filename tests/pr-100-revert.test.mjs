import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("dropdown split variants return to their pre-PR-100 rail configuration", async () => {
  const app = await read("../app.js");
  assert.match(app, /const right = split === "right" \|\| split === "double" \? rail\("chevron", "end", 'data-chevron-rail="true"'\) : "";/);
  assert.match(app, /data-end-rail="\$\{split === "right" \|\| split === "double"\}"/);
});

test("Legend Multi-Select returns to its pre-PR-100 trigger and inline chevron", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioLegendMultiDropdown");
  const end = app.indexOf("const StudioTopSplitModule", start);
  const legend = app.slice(start, end);
  assert.match(legend, /class="sc-control sc-dropdown-trigger sc-legend-trigger"/);
  assert.match(legend, /sc-dropdown-chevron-inline/);
  assert.doesNotMatch(legend, /sc-split-shell/);
});

test("the original top split module specimen and collapsing module markup are restored", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTopSplitModule = \(split\) =>/);
  assert.doesNotMatch(app, /const disclosure = split === "none" \|\| split === "left"/);
  assert.match(app, /data-end-rail="\$\{split === "right" \|\| split === "double"\}" data-size="standard">\$\{left\}\$\{splitLabel\(\)\}\$\{right\}<\/summary>/);
});

test("the original end-rail hiding rule is restored without a Legend override", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-dropdown-trigger\[data-split="none"\] > \.sc-rail\[data-rail="end"\],[\s\S]*?\.sc-dropdown-trigger\[data-split="left"\] > \.sc-rail\[data-rail="end"\] \{ display:none; \}/);
  assert.doesNotMatch(css, /\.sc-legend-trigger > \.sc-rail\[data-rail="end"\]/);
});
