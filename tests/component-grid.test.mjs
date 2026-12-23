import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"];

test("component grid is the sole border layer: black frame, stroke-sized gaps, white cells", async () => {
  const css = await read("../studio-component-grid.css");
  assert.match(css, /\.sc-component-grid\s*\{[^}]*grid-template-columns:\s*repeat\(var\(--scg-cols\),\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /\.sc-component-grid\s*\{[^}]*grid-template-rows:\s*repeat\(var\(--scg-rows\),\s*var\(--sc-height\)\)/s);
  assert.match(css, /\.sc-component-grid\s*\{[^}]*--scg-gap:\s*var\(--sc-stroke\)/s);
  assert.match(css, /\.sc-component-grid\s*\{[^}]*gap:\s*var\(--scg-gap\)/s);
  assert.match(css, /\.sc-component-grid\s*\{[^}]*background:\s*#000/s);
  assert.match(css, /\.sc-component-grid\s*\{[^}]*border:\s*var\(--sc-stroke\) solid #000/s);
  assert.match(css, /\.sc-component-grid__cell\s*\{[^}]*background:\s*#fff/s);
  assert.match(css, /\.sc-component-grid__cell > \*\s*\{[^}]*border:\s*0 !important/s);
});

test("grid and cell pickers can be scoped to any of the eight size tiers", async () => {
  const css = await read("../studio-component-grid.css");
  for (const tier of TIERS) {
    assert.ok(css.includes(`.sc-scope[data-size="${tier}"]`), `missing scoped tier: ${tier}`);
    assert.ok(css.includes(`--sc-height: var(--sc-${tier}-height)`), `missing height token: ${tier}`);
    assert.ok(css.includes(`--sc-chevron-size: var(--sc-chevron-${tier})`), `missing chevron token: ${tier}`);
  }
  assert.match(css, /\.sc-scope\s*\{[^}]*--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/s);
});

test("open dropdowns lift above neighbouring cells and the grid has no secondary focus ring", async () => {
  const css = await read("../studio-component-grid.css");
  assert.ok(css.includes('.sc-component-grid__cell:has(.sc-dropdown[data-open="true"])'));
  assert.match(css, /\.sc-component-grid \.sc-dropdown\[data-open="true"\] \.sc-menu\s*\{[^}]*z-index:\s*2000/s);
  assert.match(css, /outline:\s*0 !important/);
});

test("component grid is a 2 x 2 matrix with four compact cell pickers", async () => {
  const js = await read("../component-grid.js");
  assert.ok(js.includes('data-cols="2" data-rows="2"'));
  assert.ok(js.includes("const CELLS = 4"));
  assert.ok(js.includes('data-size="compact" data-fixed-size="compact"'));
  assert.ok(js.includes("data-grid-picker"));
  assert.match(js, /aria-haspopup="listbox"/);
});

test("cell pickers offer only direct primitives built by the library generators", async () => {
  const js = await read("../component-grid.js");
  for (const generator of ["StudioSplitButton(split)", "inputField(id, \"simple\", split)", "StudioDropdown(split, id)"]) {
    assert.ok(js.includes(generator), `missing generator call: ${generator}`);
  }
  for (const kind of ["button", "input", "dropdown"]) assert.ok(js.includes(`kind: "${kind}"`), `missing picker kind: ${kind}`);
  assert.ok(js.includes('{ value: "empty", label: "EMPTY" }'));
  assert.doesNotMatch(js, /StudioSlider|StudioCheckbox|StudioSwitch/);
});

test("component grid script supports keyboard selection and parses", async () => {
  const js = await read("../component-grid.js");
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "Enter", "pointerdown", "aria-expanded", "aria-selected"]) {
    assert.ok(js.includes(key), `missing dropdown behavior ${key}`);
  }
  const path = fileURLToPath(new URL("../component-grid.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("library page loads the grid stylesheet, mount point and script after app.js", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('href="./studio-component-grid.css"'));
  assert.ok(html.includes('<section id="component-grid"'));
  const app = html.indexOf('src="./app.js"');
  const grid = html.indexOf('src="./component-grid.js"');
  assert.ok(app >= 0 && grid > app, "component-grid.js must load after app.js");
  assert.doesNotMatch(html, /type="module"/);
});
