import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("StudioSlider exposes the three canonical split layouts", () => {
  assert.ok(app.includes('["Slider Split Left", "left"'));
  assert.ok(app.includes('["Slider Split Right", "right"'));
  assert.ok(app.includes('["Slider Double Split", "double"'));
  assert.ok(app.includes('if (layout === "left") root.append(makeRail("start"), track)'));
  assert.ok(app.includes('else if (layout === "right") root.append(track, makeRail("end"))'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
});

test("slider values snap to min-anchored steps and expose accessible range state", () => {
  for (const contract of ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "sliderchange", "slidercommit", "root.setValue", "root.getValue"]) {
    assert.ok(app.includes(contract), "missing slider contract: " + contract);
  }
  assert.ok(app.includes("Math.round((clamp(safe, min, max) - min) / step)"));
  assert.ok(app.includes("toFixed"));
  assert.ok(app.includes("--sc-slider-pct"));
});

test("slider rail actions remain the shared counter controls", () => {
  assert.ok(app.includes('rail.className = "sc-word-rail sc-split-rail"'));
  assert.ok(app.includes('button.className = "sc-side-action"'));
  assert.ok(app.includes('makeButton("increment", "up", "Increase value")'));
  assert.ok(app.includes('makeButton("decrement", "down", "Decrease value")'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(app.includes("window.setInterval"));
});

test("the value output uses the library's dedicated trailing value cell", () => {
  assert.ok(app.includes('readout.className = "sc-slider-readout"'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr) var(--sc-height)"));
  assert.ok(css.includes('.sc-slider-control[data-layout="right"] > .sc-slider-track { grid-column:1; }'));
  assert.ok(css.includes("width:var(--sc-height)"));
  assert.ok(css.includes("font-family:inherit"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size)*.72)"));
  assert.ok(css.includes("font-weight:1000"));
  assert.ok(css.includes("letter-spacing:-.055em"));
  assert.ok(css.includes("border-left:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("color:color-mix(in srgb,#fff var(--sc-number-default-white-mix),var(--sc-secondary))"));
  assert.ok(css.includes("-webkit-text-stroke:var(--sc-text-stroke) currentColor"));
});

test("slider shell and split cells reproduce the final libraryx 2 geometry", () => {
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr) var(--sc-height)"));
  assert.ok(css.includes("height:var(--sc-height)"));
  assert.ok(css.includes("overflow:hidden"));
  assert.ok(css.includes("background:var(--sc-secondary)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("border-radius:var(--sc-radius)"));
  assert.ok(css.includes(".sc-slider-control[data-layout=\"left\"]"));
  assert.ok(css.includes(".sc-slider-control[data-layout=\"right\"]"));
  assert.ok(css.includes(".sc-slider-control[data-layout=\"double\"]"));
});

test("slider center and handle reproduce the final libraryx 2 input treatment", () => {
  assert.ok(css.includes("--sc-slider-track-height:max(24px,calc(var(--sc-height)*.624))"));
  assert.ok(css.includes("--sc-slider-thumb-width:calc(var(--sc-height)*.3333333 + 2px)"));
  assert.ok(css.includes("--sc-slider-thumb-height:calc(var(--sc-height)*.6666667 + 4px)"));
  assert.ok(css.includes("padding:0 calc(var(--sc-height)*.18)"));
  assert.ok(css.includes("height:var(--sc-slider-track-height)"));
  assert.ok(css.includes("background:linear-gradient(to right,var(--sc-secondary) 0 var(--sc-slider-pct),color-mix(in srgb,var(--sc-secondary) 50%,white) var(--sc-slider-pct) 100%)"));
  assert.ok(css.includes("--sc-slider-track-stroke:var(--sc-stroke)"));
  assert.ok(css.includes("box-shadow:inset 0 0 0 var(--sc-slider-track-stroke) var(--sc-border)"));
  assert.ok(css.includes("width:var(--sc-slider-thumb-width)"));
  assert.ok(css.includes("height:var(--sc-slider-thumb-height)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("background:#fff"));
  assert.ok(css.includes("margin-top:calc((var(--sc-slider-track-height) - var(--sc-slider-thumb-height))/2)"));
  assert.ok(!css.includes("color-mix(in srgb,var(--sc-secondary) 62%,white)"));
  assert.ok(!css.includes("--sc-slider-thumb-size:max(14px,calc(var(--sc-height)*.38))"));
});

test("slider inherits field focus fill and the global focus outline", () => {
  assert.ok(css.includes("background:#fff"));
  assert.ok(css.includes("background:var(--sc-field-rest)"));
  assert.ok(css.includes("background:var(--sc-field-focus)"));
  assert.ok(css.includes("outline:var(--sc-focus) solid var(--sc-secondary)"));
  assert.ok(css.includes(".sc-slider-control:focus-within .sc-slider-readout"));
  assert.ok(css.includes(".sc-slider-control[data-vt-interaction-focus=\"true\"] .sc-slider-readout"));
});

test("slider keeps accessible native range behavior and reduced-motion support", () => {
  assert.ok(css.includes(".sc-slider-range:focus-visible"));
  assert.ok(css.includes(".sc-slider-range:disabled"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(tokens.includes("--sc-supreme-height") && tokens.includes("--sc-standard-height"));
});

test("slider script is loaded after the base application script", () => {
  assert.ok(html.indexOf("./app.js") < html.indexOf("./slider-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-controls.js"></script>'));
});

test("slider value cell follows global number default and focus text treatments", () => {
  assert.ok(css.includes("color:color-mix(in srgb,#fff var(--sc-number-default-white-mix),var(--sc-secondary))"));
  assert.ok(css.includes("-webkit-text-stroke:var(--sc-text-stroke) currentColor"));
  assert.ok(css.includes("color:var(--sc-number-active-color)"));
  assert.ok(css.includes("-webkit-text-fill-color:var(--sc-number-active-color)"));
  assert.ok(css.includes("-webkit-text-stroke-color:var(--sc-number-active-stroke)"));
  assert.ok(css.includes("font-weight:1000"));
  assert.ok(css.includes("font-family:inherit"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size)*.72)"));
});

test("slider handle is the global-stroke rectangular primary handle", () => {
  assert.ok(css.includes("--sc-slider-thumb-width:calc(var(--sc-height)*.3333333)"));
  assert.ok(css.includes("--sc-slider-thumb-height:calc(var(--sc-height)*.6666667)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(css.includes("border-radius:calc(var(--sc-radius)*.5)"));
  assert.ok(css.includes("--sc-slider-track-stroke:var(--sc-stroke)"));
});

test("slider module parses as valid JavaScript", () => {
  const path = fileURLToPath(new URL("../slider-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});


test("slider handle follows the one-third by two-thirds split-section geometry", () => {
  assert.ok(css.includes("--sc-slider-thumb-width:calc(var(--sc-height)*.3333333)"));
  assert.ok(css.includes("--sc-slider-thumb-height:calc(var(--sc-height)*.6666667)"));
  assert.ok(css.includes("border-radius:calc(var(--sc-radius)*.5)"));
});

test("slider progress uses full-strength secondary on the left and half-strength secondary on the right", () => {
  assert.ok(css.includes("var(--sc-secondary) 0 var(--sc-slider-pct)"));
  assert.ok(css.includes("color-mix(in srgb,var(--sc-secondary) 50%,white) var(--sc-slider-pct) 100%"));
});

test("all displayed slider specimens use integer values from zero through ninety-nine", () => {
  assert.match(app, /\["Slider Split Left",\s*"left",\s*\{\s*value:\s*42,\s*min:\s*0,\s*max:\s*99,\s*step:\s*1\s*\}\]/);
  assert.match(app, /\["Slider Split Right",\s*"right",\s*\{\s*value:\s*68,\s*min:\s*0,\s*max:\s*99,\s*step:\s*1\s*\}\]/);
  assert.match(app, /\["Slider Double Split",\s*"double",\s*\{\s*value:\s*65,\s*min:\s*0,\s*max:\s*99,\s*step:\s*1,\s*precision:\s*0\s*\}\]/);
});

test("slider readout typography matches the ViewTube HTML reference scale", () => {
  assert.ok(css.includes("font-size:calc(var(--sc-font-size)*.72)"));
  assert.ok(css.includes("line-height:.8"));
  assert.ok(css.includes("letter-spacing:-.055em"));
});

test("multi-dropdown count badge scales to the reference text-height proportion", () => {
  assert.ok(css.includes("--sc-legend-count-box:calc(var(--sc-font-size)*.8)"));
  assert.ok(css.includes("width:var(--sc-legend-count-box)"));
  assert.ok(css.includes("height:var(--sc-legend-count-box)"));
  assert.ok(css.includes("font-size:calc(var(--sc-legend-count-box)*.62)"));
});
