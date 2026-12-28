import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Legend Multi-Select is one standard-sized Dropdowns subgroup specimen", async () => {
  const app = await read("../app.js");
  const runtime = await read("../legend-multi.js");
  const groups = await read("../library-groups.js");
  assert.match(runtime, /globalThis\.StudioLegendMulti = Object\.freeze\(\{ create: createLegendMulti \}\)/);
  assert.match(app, /StudioLegendMulti\.create\(\{\n\s+id: "legend-standard"/);
  assert.match(app, /dataset\.primitiveFamily = "legend-multi-dropdown"/);
  assert.match(groups, /\[data-primitive-family="legend-multi-dropdown"\]/);
  assert.doesNotMatch(app, /dropdownExamples\.append\(legendStage\)/);
  assert.doesNotMatch(app, /StudioLegendMultiDropdown|renderLegendDropdownFamily|sc-legend-family|sc-legend-intro/);
});

test("Legend dropdown and option checks derive sizing from the active global tier", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /data-size="standard"/);
  assert.doesNotMatch(css, /\.sc-legend-multi\[data-size=/);
  assert.match(css, /--sc-legend-label-height:\s*calc\(var\(--sc-height\)\*/);
  assert.match(css, /\.sc-legend-checkbox[\s\S]*?width:\s*calc\(var\(--sc-height\)\*/);
  assert.match(css, /\.sc-legend-checkbox[\s\S]*?height:\s*calc\(var\(--sc-height\)\*/);
});

test("Legend trigger label remains vertically and horizontally centered", async () => {
  const css = await read("../studio-controls.css");
  const match = css.match(/\.sc-legend-trigger\s+\.sc-dropdown-label\s*\{([^}]*)\}/s);
  assert.ok(match, "missing Legend trigger alignment rule");
  assert.match(match[1], /align-items:\s*center/);
  assert.match(match[1], /justify-content:\s*center/);
  assert.match(match[1], /align-self:\s*stretch/);
  assert.match(match[1], /line-height:\s*1/);
  assert.match(match[1], /transform:\s*none\s*!important/);
  assert.match(css, /\.sc-legend-label\s*\{[^}]*position:\s*absolute/s);
});

test("Legend selected-count badge uses the requested black and white treatment", async () => {
  const css = await read("../studio-controls.css");
  const match = css.match(/\.sc-legend-count-badge\s*\{([^}]*)\}/);
  assert.ok(match, "missing selected-count badge rule");
  assert.match(match[1], /background:\s*#000/i);
  assert.match(match[1], /color:\s*#fff/i);
  assert.match(match[1], /border:\s*var\(--sc-stroke\)\s+solid\s+#000/i);
});
