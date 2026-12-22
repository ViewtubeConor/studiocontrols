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

test("the value output inherits the global counter defaults and focus colors", () => {
  assert.ok(app.includes('readout.className = "sc-slider-readout"'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(css.includes("border-left:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("color:color-mix(in srgb,#fff 50%,var(--sc-secondary))"));
  assert.ok(css.includes("-webkit-text-fill-color:currentColor"));
  assert.ok(css.includes("font-family:var(--sc-font)"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size)*.72)"));
  assert.ok(css.includes("font-weight:var(--sc-weight)"));
  assert.ok(css.includes("line-height:var(--sc-line)"));
  assert.ok(css.includes("text-transform:var(--sc-case)"));
  assert.ok(css.includes("letter-spacing:var(--sc-tracking)"));
  assert.ok(css.includes("-webkit-text-stroke:var(--sc-text-stroke) currentColor"));
  assert.ok(css.includes("color:var(--sc-focus-text-color)"));
  assert.ok(css.includes("-webkit-text-fill-color:var(--sc-focus-text-color)"));
  assert.ok(css.includes("-webkit-text-stroke:var(--sc-text-stroke) var(--sc-focus-text-stroke-color)"));
  assert.ok(tokens.includes("--sc-number-default-white-mix: 50%"));
  assert.ok(tokens.includes("--sc-focus-text-color: #000"));
  assert.ok(tokens.includes("--sc-focus-text-stroke-color: #000"));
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

test("slider handle is a bordered rectangle and progress stroke uses global tier weight", () => {
  assert.ok(css.includes("--sc-slider-track-height:max(8px,calc(var(--sc-height)*.208))"));
  assert.ok(css.includes("--sc-slider-thumb-width:max(10px,calc(var(--sc-height)*.25))"));
  assert.ok(css.includes("--sc-slider-thumb-height:max(18px,calc(var(--sc-height)*.72))"));
  assert.ok(css.includes("padding:0 calc(var(--sc-height)*.18)"));
  assert.ok(css.includes("height:var(--sc-slider-track-height)"));
  assert.ok(css.includes("background:linear-gradient(to right,var(--sc-primary) 0 var(--sc-slider-pct),#fff var(--sc-slider-pct) 100%)"));
  assert.ok(css.includes("box-shadow:inset 0 0 0 var(--sc-stroke) var(--sc-border)"));
  assert.ok(css.includes("width:var(--sc-slider-thumb-width)"));
  assert.ok(css.includes("height:var(--sc-slider-thumb-height)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("border-radius:var(--sc-radius)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(!css.includes("--sc-slider-track-stroke:2px"));
  assert.ok(!css.includes("background:#fff"));
  assert.ok(!css.includes("width:var(--sc-slider-thumb-size)"));
  assert.ok(!css.includes("height:var(--sc-slider-thumb-size)"));
});

test("slider inherits field focus fill and the global focus outline", () => {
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
  assert.ok(css.includes("--sc-supreme-height") && css.includes("--sc-standard-height"));
});

test("slider script is loaded after the base application script", () => {
  assert.ok(html.indexOf("./app.js") < html.indexOf("./slider-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-controls.js"></script>'));
});

test("slider module parses as valid JavaScript", () => {
  const path = fileURLToPath(new URL("../slider-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
