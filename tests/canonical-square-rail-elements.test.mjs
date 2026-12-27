import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("component grid inherits canonical tier rail geometry instead of redefining it", async () => {
  const grid = await read("studio-component-grid.css");
  assert.match(grid, /--sc-rail-size:\s*var\(--sc-height\)/, "borderless grid cells use the full cell height as the square face");
  assert.match(grid, /--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/, "grid track adds one divider stroke to the square face");
});

test("all square rail element factories have one canonical source loaded before consumers", async () => {
  const html = await read("index.html");
  const source = await read("studio-rail-elements.js");
  const chevrons = await read("chevron-buttons.js");
  assert.match(source, /createChevronRail/);
  assert.match(source, /createDisclosureButton/);
  assert.match(source, /createResetButton/);
  assert.match(source, /createIconButton/);
  assert.match(html, /studio-rail-elements\.js/);
  assert.ok(html.indexOf("studio-rail-elements.js") < html.indexOf("chevron-buttons.js"));
  assert.match(chevrons, /StudioRailElements\.createChevronRail/);
});

test("word controls and counters delegate directional rail creation to the canonical element source", async () => {
  const words = await read("word-toggles.js");
  const numbers = await read("number-controls.js");
  assert.match(words, /StudioChevronButtons\.createRail/);
  assert.match(numbers, /StudioChevronButtons\.createRail/);
  const chevrons = await read("chevron-buttons.js");
  const app = await read("app.js");
  const slider = await read("slider-controls.js");
  assert.match(chevrons, /StudioRailElements\.createChevronRail/);
  assert.match(app, /StudioRailElements\.iconRailMarkup/);
  assert.match(app, /createDisclosureButton/);
  assert.match(app, /createIconButton/);
  assert.match(slider, /StudioRailElements\.createResetButton/);
});

test("slider reset, adjustment and numeric sections use the same square track token", async () => {
  const css = await read("slider-geometry.css");
  const base = await read("studio-controls.css");
  assert.match(css, /grid-template-columns:var\\(--sc-split-rail-track\\) var\\(--sc-split-rail-track\\) minmax\\(0,1fr\\) var\\(--sc-split-rail-track\\)/);
  assert.match(css, /\.sc-slider-control\s*>\s*:is\([^)]*sc-slider-reset-rail[^)]*\)[\s\S]*?width:\s*var\(--sc-split-rail-track\)/);
  assert.doesNotMatch(base, /\.sc-slider-control\[data-layout="left-reset"\]\s*\{\s*grid-template-columns:\s*var\(--sc-height\)/);
  assert.doesNotMatch(base, /\.sc-slider-control\s*>\s*\.sc-word-rail\s*\{[^}]*width:\s*var\(--sc-height\)/s);
});

test("disclosure and reset elements inherit global icon color and disabled-state contract", async () => {
  const css = await read("studio-rail-elements.css");
  assert.match(css, /\.sc-rail-element\s*\{[^}]*aspect-ratio:\s*1\s*\/\s*1/s);
  assert.match(css, /\.sc-rail-element:disabled[^}]*color:\s*var\(--sc-rail-disabled-foreground\)/s);
  assert.match(css, /--sc-rail-disabled-foreground:\s*color-mix\(in srgb,\s*#fff 50%,\s*var\(--sc-secondary\) 50%\)/);
});
