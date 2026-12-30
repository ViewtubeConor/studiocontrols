import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("component grid inherits canonical tier rail geometry instead of redefining it", async () => {
  const grid = await read("studio-component-grid.css");
  assert.match(grid, /--sc-rail-size:\s*var\(--sc-height\)/, "borderless grid cells use the full cell height as the square face");
  assert.match(grid, /--sc-split-rail-track:\s*calc\(var\(--sc-height\) \+ var\(--sc-stroke\)\)/, "grid track adds one divider stroke to the square face");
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
  assert.match(source, /createDisclosureButton\(\{ label: "Expand section"/);
  assert.match(source, /createIconButton\(\{ label: "Search"/);
  assert.match(slider, /StudioRailElements\.createResetButton/);
});

test("slider action and reset rails retain square split geometry while numeric readout uses its wide Element footprint", async () => {
  const css = await read("slider-geometry.css");
  const base = await read("studio-controls.css");
  assert.ok(css.includes("--sc-slider-readout-width:calc(var(--sc-height)*1.75)"));
  assert.ok(css.includes("grid-template-columns:var(--sc-split-rail-track) var(--sc-split-rail-track) minmax(0,1fr) var(--sc-slider-readout-width)"));
  assert.match(css, /\.sc-slider-control\s*>\s*:is\([^)]*sc-slider-reset-rail[^)]*\)[\s\S]*?width:\s*var\(--sc-split-rail-track\)/);
  assert.match(css, /\.sc-slider-control\s*>\s*\.sc-slider-readout\s*\{[^}]*width:\s*var\(--sc-slider-readout-width\)/s);
  assert.doesNotMatch(base, /\.sc-slider-control\[data-layout="left-reset"\]\s*\{\s*grid-template-columns:\s*var\(--sc-height\)/);
  assert.doesNotMatch(base, /\.sc-slider-control\s*>\s*\.sc-word-rail\s*\{[^}]*width:\s*var\(--sc-height\)/s);
});

test("disclosure and reset elements inherit global icon color and disabled-state contract", async () => {
  const css = await read("studio-rail-elements.css");
  const tokens = await read("tokens.css");
  assert.match(css, /\.sc-rail-element[\s\S]*aspect-ratio:\s*1\s*\/\s*1/);
  assert.match(css, /\.sc-rail-element:disabled[^}]*color:\s*var\(--sc-rail-disabled-foreground\)/s);
  assert.match(tokens, /--sc-rail-disabled-foreground:\s*color-mix\(in srgb, #fff 50%, var\(--sc-secondary\) 50%\)/);
});

test("standalone canonical rail buttons use the square face token, never the full control height", async () => {
  const css = await read("studio-rail-elements.css");
  const buttonRule = css.match(/\.sc-rail-element--icon-button,\n\.sc-rail-element--disclosure-button,\n\.sc-rail-element--reset \{[\s\S]*?\n\}/)?.[0] || "";
  assert.match(buttonRule, /flex:\s*0 0 var\(--sc-rail-size\)/);
  assert.match(buttonRule, /width:\s*var\(--sc-rail-size\)/);
  assert.match(buttonRule, /height:\s*var\(--sc-rail-size\)/);
  assert.doesNotMatch(buttonRule, /var\(--sc-height\)/);
});

test("slider rail sizing has one canonical geometry rule without stale height-based columns", async () => {
  const base = await read("studio-controls.css");
  const slider = await read("slider-geometry.css");
  assert.doesNotMatch(base, /\.sc-slider-control\[data-layout="(?:left|right)"\]\s*\{\s*grid-template-columns:\s*var\(--sc-height\)/);
  assert.match(slider, /\.sc-slider-control\[data-layout="left"\][\s\S]*?grid-template-columns:\s*var\(--sc-split-rail-track\)/);
  assert.match(slider, /\.sc-slider-control\[data-layout="right"\][\s\S]*?grid-template-columns:\s*var\(--sc-split-rail-track\)/);
});

test("word double-side controls and numeric double-side counters share the same side-rail geometry", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /:is\(\.sc-word-control,\.sc-number-control\)\[data-layout="side"\]\s*\{\s*grid-template-columns:minmax\(0,1fr\) var\(--sc-split-rail-track\)/);
  assert.match(css, /\.sc-double-side-toggle\s*>\s*\.sc-double-side/);
});

test("disabled directional rails use the shared 50/50 foreground without opacity dimming", async () => {
  const css = await read("studio-controls.css");
  const elements = await read("studio-rail-elements.css");
  assert.match(elements, /\.sc-chevron-button-rail button:disabled[\s\S]*opacity:\s*1;[\s\S]*color:\s*var\(--sc-rail-disabled-foreground\)/);
  assert.doesNotMatch(css, /\.sc-number-control \.sc-(?:value-arrow|side-action):disabled\s*\{[^}]*opacity:\.35/s);
  assert.doesNotMatch(css, /\.sc-(?:value-arrow|side-action):disabled\s*\{\s*opacity:\.35/);
});

test("double-side word and number compositions use one shared child sizing contract", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-double-side-toggle\s*>\s*\.sc-double-side\s*>\s*:is\(\.sc-word-control,\.sc-number-control\)/);
  assert.doesNotMatch(css, /\.sc-double-side > \.sc-word-control\s*\{[^}]*flex:\s*1 1 auto/s);
  assert.doesNotMatch(css, /\.sc-double-number-counter \.sc-number-control\s*\{[^}]*flex:\s*1 1 auto/s);
});

test("component grid reapplies its borderless square geometry to each tier-scoped specimen", async () => {
  const grid = await read("studio-component-grid.css");
  assert.match(grid, /\.sc-component-grid \.sc-component-grid__cell,\s*\.sc-component-grid \.sc-component-grid__cell \[data-size\]\s*\{[\s\S]*?--sc-rail-size:\s*var\(--sc-height\);[\s\S]*?--sc-split-rail-track:\s*calc\(var\(--sc-height\) \+ var\(--sc-stroke\)\)/);
});
