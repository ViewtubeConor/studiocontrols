import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("module header geometry loads after every stylesheet that sizes module headers", async () => {
  const html = await read("../index.html");
  const at = (name) => html.indexOf(`href="./${name}"`);
  assert.ok(at("module-header-geometry.css") > 0, "module-header-geometry.css is linked");
  for (const name of ["studio-controls.css", "module-controls.css", "module-body-typography.css"]) {
    assert.ok(at(name) > 0 && at("module-header-geometry.css") > at(name), `module-header-geometry.css loads after ${name}`);
  }
});

test("collapsed collapsing module is exactly one tier tall: header row is the inner rail size and the body adds no padding", async () => {
  const geometry = await read("../module-header-geometry.css");
  assert.match(geometry, /\.sc-collapsing:not\(\[open\]\)\s*\{[^}]*grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/s);
  assert.match(geometry, /\.sc-collapsing:not\(\[open\]\)\s*>\s*\.sc-module-body\s*\{[^}]*padding-block:\s*0/s);
  assert.match(geometry, /\.sc-collapsing\s*>\s*\.sc-module-head\.sc-split-control\s*\{[^}]*height:\s*var\(--sc-rail-size\)[^}]*max-height:\s*var\(--sc-rail-size\)/s);
});

test("multi-section header face equals its square icon rail height (inner rail size)", async () => {
  const geometry = await read("../module-header-geometry.css");
  const typography = await read("../module-body-typography.css");
  const inner = "calc\\(var\\(--sc-ms-height\\) - 2 \\* var\\(--sc-ms-stroke\\)\\)";
  assert.match(geometry, new RegExp(`\\.sc-multi-section \\.sc-ms-header\\s*\\{[^}]*height:\\s*${inner}[^}]*min-height:\\s*${inner}[^}]*max-height:\\s*${inner}`, "s"));
  assert.match(geometry, /\.sc-ms-header\s*>\s*\.sc-ms-rail\s*\{[^}]*align-self:\s*stretch[^}]*height:\s*100%/s);
  assert.match(typography, new RegExp(`height:${inner}`), "rail face stays the square inner size");
  assert.match(typography, /width:calc\(var\(--sc-ms-height\) - var\(--sc-ms-stroke\)\)/);
});


test("multi-section icon alignment uses global sizing and fixed header flex geometry", async () => {
  const geometry = await read("../module-header-geometry.css");
  const typography = await read("../module-body-typography.css");
  assert.match(geometry, /\.sc-multi-section \.sc-ms-header\s*\{[^}]*flex:\s*0 0 calc\(var\(--sc-ms-height\) - 2 \* var\(--sc-ms-stroke\)\)[^}]*flex-shrink:\s*0/s);
  assert.doesNotMatch(typography, /\.sc-ms-rail svg\s*\{[^}]*transform:/s);
});

test("double-split module headers use inner rail height and square end-track faces",async()=>{
  const geometry=await read("../module-header-geometry.css");
  const kanban=await read("../kanban-composition.css");
  const source=await read("../kanban-composition.js");
  assert.match(source,/sc-module-head sc-split-control/);
  assert.match(source,/sc-rail sc-kanban-count/);
  // Each end track includes one divider, so its visible face is track width minus stroke.
  // Keep the header face at --sc-rail-size; using --sc-split-rail-track makes it too tall.
  assert.match(geometry,/:root \.sc-module-head\.sc-split-control\s*\{[^}]*height:\s*var\(--sc-rail-size\)[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\) minmax\(0,1fr\) var\(--sc-split-rail-track\)/s);
  assert.match(geometry,/:root \.sc-module-head\.sc-split-control > \.sc-rail\s*\{[^}]*width:\s*var\(--sc-split-rail-track\)[^}]*height:\s*100%[^}]*aspect-ratio:\s*auto/s);
  assert.match(geometry,/:root \.sc-module-head\.sc-split-control > \.sc-rail\[data-rail="start"\]\s*\{[^}]*border-right:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(geometry,/:root \.sc-module-head\.sc-split-control > \.sc-rail\[data-rail="end"\]\s*\{[^}]*border-left:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.doesNotMatch(kanban,/\.sc-kanban-column \.sc-module-head\.sc-split-control\s*\{[^}]*grid-template-columns/s);
  assert.doesNotMatch(kanban,/\.sc-kanban-column \.sc-module-head\.sc-split-control > \.sc-rail\s*\{/s);
  assert.doesNotMatch(kanban,/\.sc-kanban-count\s*\{[^}]*width:\s*var\(--sc-split-rail-track\)/s);
});
