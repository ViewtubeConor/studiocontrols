import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("single-direction chevron rails have no divider and use the standalone square-button treatment", async () => {
  const chevrons = await read("studio-rail-elements.js");
  const css = await read("studio-controls.css");
  const railCss = await read("studio-rail-elements.css");
  assert.match(chevrons, /directions\.length\s*===\s*1[\s\S]*?["']single["']/);
  assert.match(chevrons, /sc-rail-chevron--stacked/);
  assert.match(chevrons, /sc-rail-chevron--full/);
  assert.match(css + railCss, /\.sc-chevron-button-rail\[data-orientation=["']vertical["']\]::after/);
  assert.match(css + railCss, /\.sc-chevron-button-rail\[data-orientation=["']single["']\][^{]*\{[^}]*display:\s*grid/s);
  assert.match(css + railCss, /\.sc-chevron-button-rail\[data-orientation=["']single["']\]::after\s*\{[^}]*display:\s*none/s);
});

test("Elements tooltip specimens render only the standalone tooltip treatments", async () => {
  const app = await read("app.js");
  const tooltipDesign = app.slice(app.indexOf('["StudioTooltips"'), app.indexOf('["StudioSquareIconButtonEffects"'));
  assert.match(tooltipDesign, /sc-bar-tooltip/);
  assert.match(tooltipDesign, /sc-panel-tooltip/);
  assert.doesNotMatch(tooltipDesign, /StudioPanelModule\(/);
  assert.doesNotMatch(tooltipDesign, /sc-bar-cell/);
  assert.doesNotMatch(tooltipDesign, /sc-tooltip-demo-bar/);
  assert.doesNotMatch(tooltipDesign, /sc-panel-module/);
  assert.doesNotMatch(tooltipDesign, /data-tooltip-demo=["']visible["']/);
});

test("standalone tooltip specimens reuse the canonical visible tooltip treatments", async () => {
  const css = await read("studio-controls.css");
  const moduleCss = await read("module-controls.css");
  assert.match(css, /\.sc-bar-tooltip\s*\{/);
  assert.match(moduleCss, /\.sc-panel-tooltip\s*\{/);
  assert.match(css + moduleCss, /\.sc-tooltip-specimen[^{]*\.sc-bar-tooltip|\.sc-tooltip-specimen[^{]*\.sc-panel-tooltip/);
  assert.doesNotMatch(css, /\.sc-tooltip-specimen[^{]*\{[^}]*!important/s);
});
