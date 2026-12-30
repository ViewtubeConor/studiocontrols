import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("split-rail icon grid is registered as a single composition specimen", async () => {
  const app = await read("../app.js");
  const groups = await read("../library-groups.js");
  assert.match(app, /const StudioSplitRailIconGrid =/);
  assert.match(app, /"StudioSplitRailIconGrid"/);
  assert.match(app, /\["StudioSplitRailIconGrid", "Split rail icon grid"/);
  assert.match(groups, /\[data-primitive="StudioSplitRailIconGrid"\]/);
  assert.match(groups, /id: "modules"[\s\S]*?\[data-primitive="StudioSplitRailIconGrid"\]/);
});

test("grid has a shared split-rail icon cell and four content-sized column headings", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");
  assert.match(app, /rail\("layout-grid",\s*"start"/);
  for (const label of ["THUMBNAIL", "TITLE", "TAGS", "PROJECTS"]) assert.ok(app.includes(label));
  assert.match(css, /\.sc-split-rail-icon-grid/);
  assert.match(css, /grid-template-columns:\s*var\(--sc-split-rail-track\)\s+repeat\(4,max-content\)/);
  assert.match(css, /background:\s*var\(--sc-primary\)/);
  assert.match(css, /background:\s*var\(--sc-secondary\)/);
  assert.match(css, /background:\s*#fff/);
});

test("grid sizing and typography resolve from the selected global Studio tier", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");
  assert.match(app, /data-size-tier-scope="composition"/);
  assert.match(app, /data-size="standard"/);
  assert.match(css, /height:\s*var\(--sc-rail-size\)/);
  assert.match(css, /font-size:\s*var\(--sc-font-size\)/);
  assert.match(css, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(css, /border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
});

test("grid cells are empty and row and column boundaries follow shared split geometry", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");
  assert.match(app, /data-grid-empty-cell/);
  assert.match(css, /\.sc-split-rail-icon-grid__cell/);
  assert.match(css, /border-bottom:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
  assert.match(css, /border-right:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
});


test("grid header row equals module header face plus one seam stroke", async () => {
  const css = await read("../module-controls.css");
  assert.match(css, /grid-template-rows:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)\s+repeat\(3,var\(--sc-height\)\)/);
  assert.match(css, /__heading\s*\{[^}]*height:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
  assert.match(css, /__icon\s*\{[^}]*height:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
});
