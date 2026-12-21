import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("split button, dropdown trigger and collapsing header use one shared split shell", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /sc-split-shell sc-button/);
  assert.match(app, /sc-dropdown-trigger/);
  assert.match(app, /sc-module-head/);
  assert.match(css, /\.sc-split-shell\s*\{/);
  assert.match(css, /grid-template-columns:var\(--sc-split-rail-track\)\s+minmax\(0,1fr\)/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\[data-rail="start"\]/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\[data-rail="end"\]/);
});

test("split-left text inputs retain the shared shell and left-align editable text", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /class="[^"]*sc-split-shell[^"]*sc-input-shell" data-geometry="shared-split"/);
  assert.match(app, /rail\("search", "start"\)/);
  assert.match(css, /\.sc-input-shell\[data-input-split="left"\]\s+\.sc-input\s*\{[^}]*text-align:left/s);
});

test("module frame owns one perimeter and the header owns the single body divider", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-module\s*\{[^}]*border:var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css, /\.sc-module-head\.sc-split-control::after\s*\{[^}]*height:var\(--sc-stroke\)/s);
  assert.match(css, /\.sc-module > \.sc-module-body\s*\{[^}]*border-top:0/s);
  assert.match(css, /\.sc-collapsing:not\(\[open\]\)\s*>\s*\.sc-module-head\s*\{\s*border-bottom:0/);
});

test("dropdown options use centered typography without obsolete split rails or emoji", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /sc-option-label/);
  assert.match(app, /class="sc-option"/);
  assert.doesNotMatch(app, /sc-option-split|optionLeft|optionRight/);
  assert.match(css, /\.sc-option-label\s*\{[^}]*justify-content:center/s);
  assert.match(css, /\.sc-option > \.sc-rail\s*\{\s*display:none!important;\s*\}/);
  assert.doesNotMatch(app, /[\u{1F300}-\u{1FAFF}]/u);
});

test("chevron uses a 15px Standard-tier drop/rise and 450ms rotation", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /translate:0 calc\(var\(--sc-height\)\*\.340909\)/);
  assert.match(css, /translate:0 0/);
  assert.match(css, /transition:rotate 450ms ease/);
});
