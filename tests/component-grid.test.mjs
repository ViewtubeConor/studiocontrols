import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["micro", "mini", "compact", "standard", "supreme"];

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

test("grid and cell pickers inherit the canonical five-tier token map", async () => {
  const css = await read("../studio-component-grid.css");
  const tokens = await read("../tokens.css");
  for (const tier of TIERS) {
    assert.ok(tokens.includes(`[data-size="${tier}"]`), `missing scoped tier: ${tier}`);
    assert.ok(tokens.includes(`--sc-height: var(--sc-${tier}-height)`), `missing height token: ${tier}`);
    assert.ok(tokens.includes(`--sc-chevron-size: var(--sc-chevron-${tier})`), `missing chevron token: ${tier}`);
  }
  assert.ok(tokens.includes("[data-size] {"));
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
  assert.ok(css.includes(".sc-scope"), "grid continues to inherit the parent size scope");
});

test("open dropdowns lift above neighbouring cells and the grid has no secondary focus ring", async () => {
  const css = await read("../studio-component-grid.css");
  assert.ok(css.includes('.sc-component-grid__cell:has(.sc-dropdown[data-open="true"])'));
  assert.match(css, /\.sc-component-grid \.sc-dropdown\[data-open="true"\] \.sc-menu\s*\{[^}]*z-index:\s*2000/s);
  assert.match(css, /outline:\s*0 !important/);
});

test("a full-width row cell spans both columns", async () => {
  const css = await read("../studio-component-grid.css");
  assert.match(css, /\.sc-component-grid__cell\[data-span="full"\]\s*\{[^}]*grid-column:\s*1 \/ -1/s);
});

test("the grid offers 2 or 3 rows and a per-row choice of two half cells or one full cell", async () => {
  const js = await read("../component-grid.js");
  assert.ok(js.includes('data-cols="2" data-rows="${state.rows}"'));
  assert.ok(js.includes('{ value: "2", label: "2 ROWS" }'));
  assert.ok(js.includes('{ value: "3", label: "3 ROWS" }'));
  assert.ok(js.includes("const MAX_ROWS = 3"));
  assert.ok(js.includes('{ value: "half", label: "TWO HALF CELLS" }'));
  assert.ok(js.includes('{ value: "full", label: "ONE FULL CELL" }'));
  assert.ok(js.includes('cell.dataset.span = full ? "full" : "half"'));
  assert.ok(js.includes('grid.style.setProperty("--scg-rows"'));
  assert.ok(js.includes('data-size="compact" data-fixed-size="compact"'));
});

test("cell pickers offer the direct primitives, sliders, word toggles, counters and the bar toggle", async () => {
  const js = await read("../component-grid.js");
  for (const generator of ["StudioSplitButton(option.split)", "inputField(id, \"simple\", option.split)", "StudioDropdown(option.split, id)"]) {
    assert.ok(js.includes(generator), `missing generator call: ${generator}`);
  }
  for (const kind of ["button", "input", "dropdown", "slider", "word", "counter", "bar"]) assert.ok(js.includes(`kind: "${kind}"`), `missing picker kind: ${kind}`);
  assert.ok(js.includes('{ value: "empty", label: "EMPTY" }'));
  for (const variant of ["left", "right", "left-reset"]) assert.ok(js.includes(`kind: "slider", variant: "${variant}"`), `missing slider variant ${variant}`);
  for (const kind of ["word", "counter"]) {
    for (const variant of ["left", "right", "arrow", "double", "labeled"]) assert.ok(js.includes(`kind: "${kind}", variant: "${variant}"`), `missing ${kind} variant ${variant}`);
  }
  for (const api of ["window.StudioSlider", "window.StudioWordToggles", "window.StudioNumberControls", "barToggle("]) assert.ok(js.includes(api), `missing factory use: ${api}`);
});

test("word toggle, counter and slider factories are exported for the grid", async () => {
  const words = await read("../word-toggles.js");
  const numbers = await read("../number-controls.js");
  const sliders = await read("../slider-controls.js");
  assert.match(words, /window\.StudioWordToggles = Object\.freeze\(\{[^}]*createWordControl[^}]*doubleSideToggle[^}]*labeledDoubleSideToggle[^}]*barToggle[^}]*\}\)/);
  assert.match(numbers, /window\.StudioNumberControls = Object\.freeze\(\{[^}]*createNumberControl[^}]*doubleSideNumberCounter[^}]*labeledDoubleSideNumberCounter[^}]*\}\)/);
  assert.match(sliders, /window\.StudioSlider = Object\.freeze\(\{ create: createStudioSlider \}\)/);
  assert.ok(words.indexOf("window.StudioWordToggles") < words.indexOf('document.querySelector("#direct-primitives")'), "export must run before the specimen early return");
  assert.ok(numbers.indexOf("window.StudioNumberControls") < numbers.indexOf('document.querySelector("#direct-primitives")'), "export must run before the specimen early return");
});

test("component grid script uses shared outside dismissal, supports keyboard selection and parses", async () => {
  const js = await read("../component-grid.js");
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "Enter", "StudioDropdownLayer", "studio-dropdown-dismiss", "aria-expanded", "aria-selected"]) {
    assert.ok(js.includes(key), `missing dropdown behavior ${key}`);
  }
  const path = fileURLToPath(new URL("../component-grid.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("library page loads the grid stylesheet, mount point and script after the control scripts", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('href="./studio-component-grid.css"'));
  assert.ok(html.includes('<section id="component-grid"'));
  const grid = html.indexOf('src="./component-grid.js"');
  for (const script of ["app.js", "word-toggles.js", "number-controls.js", "slider-controls.js"]) {
    const at = html.indexOf(`src="./${script}"`);
    assert.ok(at >= 0 && grid > at, `component-grid.js must load after ${script}`);
  }
  assert.doesNotMatch(html, /type="module"/);
});
