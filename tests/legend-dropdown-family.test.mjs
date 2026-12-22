import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Legend Multi-Select is one regular entry in the 03 Dropdown family", async () => {
  const app = await read("../app.js");
  assert.ok(app.includes('host.querySelector(\'[data-primitive="StudioDropdown"]\')'));
  assert.ok(app.includes('dropdownExamples.append(StudioLegendMultiDropdown("legend-standard"))'));
  assert.doesNotMatch(app, /renderLegendDropdownFamily|sc-legend-family|sc-legend-specimen|sc-legend-intro/);
  assert.doesNotMatch(app, /data-fixed-size=/);
  assert.match(app, /\["StudioDropdown",\s*"Dropdown"/);
});

test("Legend dropdown uses the shared global tier sizing and chevron defaults", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('class="sc-dropdown-chevron-inline"'));
  assert.ok(app.includes('${icon("chevron")}'));
  assert.doesNotMatch(css, /\.sc-legend-multi\[data-size=/);
  assert.doesNotMatch(css, /\.sc-legend[^,{]*chevron[^,{]*\s*\{/i);
  assert.doesNotMatch(css, /\.sc-legend[^,{]*\s+\.sc-chevron\s*\{/i);
});

test("Legend trigger text stays vertically centered independently of the fixed menu", async () => {
  const css = await read("../studio-controls.css");
  const rule = css.match(/\\.sc-legend-trigger\\s+\\.sc-dropdown-label\\s*\\{([^}]*)\\}/s);
  assert.ok(rule, "missing Legend trigger label alignment rule");
  assert.match(rule[1], /align-items:\\s*center/);
  assert.match(rule[1], /justify-content:\\s*center/);
  assert.match(rule[1], /align-self:\\s*stretch/);
  assert.match(rule[1], /line-height:\\s*1/);
  assert.match(rule[1], /transform:\\s*none\\s*!important/);
  assert.match(css, /\\.sc-legend-label\\s*\\{[^}]*position:\\s*absolute/s);
});

test("Legend selected-count badge is black with white text and a black tier border", async () => {
  const css = await read("../studio-controls.css");
  const rule = css.match(/\.sc-legend-count-badge\s*\{([^}]*)\}/);
  assert.ok(rule, "missing selected-count badge rule");
  assert.match(rule[1], /background:\s*#000/i);
  assert.match(rule[1], /color:\s*#fff/i);
  assert.match(rule[1], /border:\s*var\(--sc-stroke\)\s+solid\s+#000/i);
});
