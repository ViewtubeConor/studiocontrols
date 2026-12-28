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
  assert.match(app, /createDisclosureButton/);
  assert.match(app, /createIconButton/);
  assert.match(slider, /StudioRailElements\.createResetButton/);
});

test("slider reset, adjustment and numeric sections use the same square track token", async () => {
  const css = await read("slider-geometry.css");
  const base = await read("studio-controls.css");
  assert.ok(css.includes("grid-template-columns:var(--sc-split-rail-track) var(--sc-split-rail-track) minmax(0,1fr) var(--sc-split-rail-track)"));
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

test("standalone canonical rail buttons use the square face token, never the full control height", async () => {
  const css = await read("studio-rail-elements.css");
  const buttonRule = css.match(/\.sc-rail-element--icon-button,[\s\S]*?\n\}/)?.[0] || "";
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
  assert.match(elements, /\.sc-chevron-button-rail button:disabled\s*\{\s*opacity:1;\s*color:var\(--sc-rail-disabled-foreground\)/);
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

test("rail tokens live on :root so data-size specimens inherit grid square geometry", async () => {
  const tokens = await read("tokens.css");
  assert.match(tokens, /:root\s*\{[\s\S]*--sc-rail-size:\s*calc\(var\(--sc-height\)\s*-\s*\(var\(--sc-stroke\)\s*\*\s*2\)\)/);
  assert.match(tokens, /:root\s*\{[\s\S]*--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
  assert.doesNotMatch(tokens, /\[data-size\]\s*\{[^}]*--sc-rail-size/s);
});

test("left, right, disclosure, icon and reset elements share the canonical factory", async () => {
  const source = await read("studio-rail-elements.js");
  const app = await read("app.js");
  const catalog = await read("video-catalog.js");
  const groups = await read("library-groups.js");
  assert.match(source, /createDirectionalButton/);
  assert.match(source, /disclosureRailMarkup/);
  assert.match(source, /iconButtonRailMarkup/);
  assert.match(app, /createDirectionalButton/);
  assert.match(app, /disclosureRailMarkup/);
  assert.match(app, /data-rail-demo="left"/);
  assert.match(app, /data-rail-demo="right"/);
  assert.match(app, /data-rail-demo="icon"/);
  assert.match(catalog, /StudioRailElements\.iconButtonRailMarkup/);
  assert.match(catalog, /StudioWordToggles\.createWordControl/);
  assert.ok(groups.includes('[data-primitive="StudioRailElements"]'));
});

test("standalone left and right chevron squares drop the leftover horizontal divider", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-chevron-button-square > \.sc-chevron-button-rail\[data-rail="start"\],\s*\.sc-chevron-button-square > \.sc-chevron-button-rail\[data-rail="end"\]\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.sc-chevron-button-rail\[data-orientation="single"\]::after\s*\{\s*display:\s*none/);
  assert.doesNotMatch(css, /\.sc-word-rail\s*>\s*\.sc-side-action:first-child\s*\{[^}]*border-bottom/);
});

test("disabled directional and reset rails keep full opacity with 50/50 foreground", async () => {
  const css = await read("studio-controls.css");
  const elements = await read("studio-rail-elements.css");
  assert.match(elements, /color:\s*var\(--sc-rail-disabled-foreground\)/);
  assert.doesNotMatch(css, /\.sc-(?:value-arrow|side-action):disabled\s*\{[^}]*opacity:\s*\.35/s);
  assert.doesNotMatch(css, /\.sc-number-control \.sc-(?:value-arrow|side-action):disabled\s*\{[^}]*opacity:\s*\.35/s);
  const slider = await read("slider-geometry.css");
  assert.match(slider, /\.sc-slider-control\[data-layout="left"\][\s\S]*?grid-template-columns:\s*var\(--sc-split-rail-track\)/);
});
