import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("dropdown split variants retain the shared trailing chevron rail across all layouts", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioDropdown =");
  const end = app.indexOf("const LEGEND_MULTI_OPTIONS", start);
  const dropdown = app.slice(start, end);
  assert.match(dropdown, /const right = rail\("chevron", "end", 'data-chevron-rail="true"'\)/);
  assert.match(dropdown, /data-end-rail="true" data-dropdown-trigger/);
  assert.doesNotMatch(dropdown, /const right = split === "right"/);
});

test("Legend Multi uses the shared dropdown trigger and trailing rail", async () => {
  const runtime = await read("../legend-multi.js");
  assert.match(runtime, /sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger/);
  assert.match(runtime, /const CHEVRON_RAIL = '<span class="sc-rail sc-split-rail"/);
  assert.match(runtime, /data-end-rail="true"/);
  assert.doesNotMatch(runtime, /sc-dropdown-chevron-inline/);
});

test("top split and collapsing module compositions remain registered and render as modules", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTopSplitModule = \(split\) =>/);
  assert.match(app, /const StudioCollapsingTopSplitModule = \(split\) =>/);
  assert.match(app, /"StudioTopSplitModule", "StudioTopSplitInputModule", "StudioTopSplitTextAreaModule", "StudioCollapsingTopSplitModule"/);
  assert.match(app, /splitCompositionNames\.has\(name\) \? make\("double"/);
});

test("only ordinary split buttons hide unused end rails; dropdown and collapsing modules keep theirs", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /data-end-rail="true" data-dropdown-trigger/);
  assert.match(css, /\.sc-split-shell\[data-split="none"\]\[data-end-rail="true"\]/);
  assert.match(css, /\.sc-split-shell\[data-split="left"\]\[data-end-rail="true"\]/);
  assert.doesNotMatch(css, /\.sc-dropdown-trigger\[data-split="none"\][\s\S]*?display:none/);
  assert.doesNotMatch(css, /\.sc-collapsing[^\n]*data-split="left"[^\n]*display:none/);
});
