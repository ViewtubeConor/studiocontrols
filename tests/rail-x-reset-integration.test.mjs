import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const railJs = read("../studio-rail-elements.js");
const railCss = read("../studio-rail-elements.css");
const app = read("../app.js");
const numberControls = read("../number-controls.js");
const sliderControls = read("../slider-controls.js");
const sliderInputControls = read("../slider-input-controls.js");

test("X action uses the canonical chevron stroke and has three negative flashes", () => {
  assert.match(railJs, /function createXButton\(/);
  assert.match(railJs, /stroke-width="var\(--sc-rail-chevron-stroke\)"/);
  assert.match(railJs, /button\.dataset\.flashNegative = "true"/);
  assert.match(railCss, /\.sc-rail-element--x\s*\{[\s\S]*?width:var\(--sc-rail-size\)/);
  assert.match(railCss, /stroke-width:var\(--sc-rail-chevron-stroke\)/);
  assert.match(railCss, /sc-rail-x-negative-flash 900ms/);
  assert.match(railCss, /8%, 18%, 48%, 58%, 88%, 96%/);
  assert.match(railJs, /"x-rail-button"/);
  assert.match(railJs, /createXButton\(\{ label: "Close" \}\)/);
});

test("number controls and sliders share the canonical reset factory", () => {
  assert.match(numberControls, /StudioRailElements\.createResetButton\(/);
  assert.match(sliderControls, /StudioRailElements\.createResetButton\(/);
  assert.match(sliderInputControls, /StudioSlider\.create\(/);
});

test("reset spin animates the actual refresh SVG for all shared consumers", () => {
  assert.match(railJs, /button\.dataset\.spin = "true"/);
  assert.match(railCss, /\.sc-rail-element--reset\[data-spin="true"\] \.sc-rail-element__reset-icon svg/);
  assert.match(railCss, /animation:sc-slider-reset-spin 480ms/);
  assert.doesNotMatch(app, /onActivate:\(_event,button\) => \{\s*button\.dataset\.spin/);
});
