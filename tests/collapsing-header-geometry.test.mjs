import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("collapsing module grid row matches the inner header face height", async () => {
  const geometry = await read("../module-header-geometry.css");
  const css = await read("../studio-controls.css");
  assert.match(geometry, /\.sc-collapsing\s*\{[^}]*grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/s);
  assert.match(geometry, /\.sc-collapsing\[open\]\s*\{\s*grid-template-rows:\s*var\(--sc-rail-size\)\s+1fr\s*;/s);
  assert.match(css, /\.sc-module-head\.sc-split-control\s*\{[^}]*height:\s*var\(--sc-rail-size\)/s);
});

test("collapsed and expanded headers retain the same fixed inner height", async () => {
  const geometry = await read("../module-header-geometry.css");
  const closed = geometry.match(/\.sc-collapsing:not\(\[open\]\)\s*\{([^}]*)\}/s)?.[1] ?? "";
  const open = geometry.match(/\.sc-collapsing\[open\]\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(closed, /grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/);
  assert.match(open, /grid-template-rows:\s*var\(--sc-rail-size\)\s+1fr/);
});

test("collapsing module headers define explicit rail tracks for every split mode", async () => {
  const geometry = await read("../module-header-geometry.css");
  const head = ':root .sc-collapsing > .sc-module-head.sc-split-control[data-geometry="shared-split"]';
  const track = "var(--sc-split-rail-track)";
  assert.ok(geometry.includes(`${head}[data-split="none"] { grid-template-columns:minmax(0,1fr) ${track}; }`));
  assert.ok(geometry.includes(`${head}[data-split="left"] { grid-template-columns:${track} minmax(0,1fr) ${track}; }`));
  assert.ok(geometry.includes(`${head}[data-split="right"] { grid-template-columns:minmax(0,1fr) ${track} ${track}; }`));
  assert.ok(geometry.includes(`${head}[data-split="double"] { grid-template-columns:${track} minmax(0,1fr) ${track} ${track}; }`));
});

test("collapsing header rails are placed by role so two end rails never share a cell", async () => {
  const geometry = await read("../module-header-geometry.css");
  const head = ':root .sc-collapsing > .sc-module-head.sc-split-control[data-geometry="shared-split"]';
  assert.ok(geometry.includes(`${head} > [data-rail="start"] { grid-column:1; grid-row:1; }`));
  assert.ok(geometry.includes(`${head} > [data-vt-split-right="true"] { grid-column:-3 / -2; grid-row:1; }`));
  assert.ok(geometry.includes(`${head} > [data-chevron-rail="true"] { grid-column:-2 / -1; grid-row:1; }`));
  const app = await read("../app.js");
  assert.match(app, /data-vt-split-right="true"/);
  assert.match(app, /data-chevron-rail="true"/);
});

test("collapsing header face stays in the free middle track between the rails", async () => {
  const geometry = await read("../module-header-geometry.css");
  const head = ':root .sc-collapsing > .sc-module-head.sc-split-control[data-geometry="shared-split"]';
  assert.ok(geometry.includes(`${head}[data-split="none"] > .sc-face { grid-column:1; grid-row:1; }`));
  assert.ok(geometry.includes(`${head}[data-split="left"] > .sc-face { grid-column:2; grid-row:1; }`));
  assert.ok(geometry.includes(`${head}[data-split="right"] > .sc-face { grid-column:1; grid-row:1; }`));
  assert.ok(geometry.includes(`${head}[data-split="double"] > .sc-face { grid-column:2; grid-row:1; }`));
});
