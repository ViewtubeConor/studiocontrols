import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("single-direction chevron rails have no divider and use the standalone square-button treatment", async () => {
  const chevrons = await read("chevron-buttons.js");
  const css = await read("studio-controls.css");
  assert.match(chevrons, /directions\.length\s*===\s*1[\s\S]*?["']single["']/);
  assert.match(chevrons, /orientation\s*===\s*["']vertical["']\s*\|\|\s*orientation\s*===\s*["']single["']/);
  assert.match(css, /\.sc-chevron-button-rail\[data-orientation=["']vertical["']\]::after/);
  assert.match(css, /\.sc-chevron-button-rail\[data-orientation=["']single["']\][^{]*\{[^}]*display:\s*grid/s);
  assert.match(css, /\.sc-chevron-button-rail\[data-orientation=["']single["']\]::after\s*\{[^}]*display:\s*none/s);
});

test("Elements tooltip specimen renders the real panel rail and its visible production tooltip", async () => {
  const app = await read("app.js");
  const moduleCss = await read("module-controls.css");
  assert.match(app, /sc-panel-module sc-panel-tooltip-demo/);
  assert.match(app, /sc-panel-rails/);
  assert.match(app, /data-tooltip-demo=["']visible["']/);
  assert.match(app, /class=["']sc-panel-tooltip["']/);
  assert.match(moduleCss, /\.sc-panel-rail\[data-tooltip-demo=["']visible["']\]\s+\.sc-panel-tooltip\s*\{[^}]*visibility:\s*visible[^}]*opacity:\s*1/s);
});
