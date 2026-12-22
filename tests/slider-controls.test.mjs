import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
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
});

test("slider adjustment buttons reuse the unified word-toggle and counter rail", () => {
  assert.ok(app.includes('rail.className = "sc-word-rail sc-split-rail"'));
  assert.ok(app.includes('button.className = "sc-side-action"'));
  assert.ok(app.includes('makeButton("increment", "up", "Increase value")'));
  assert.ok(app.includes('makeButton("decrement", "down", "Decrease value")'));
  assert.ok(app.includes('m18 15-6-6-6 6'));
  assert.ok(app.includes('m6 9 6 6 6-6'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(app.includes("window.setInterval"));
});

test("double split pairs the shared counter rail with the trailing value readout", () => {
  assert.ok(app.includes('readout.className = "sc-slider-readout"'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
});

test("slider center copies the x2html middle-track proportions and colors", () => {
  assert.ok(css.includes("--sc-slider-track-height:calc(var(--sc-height)*.2)"));
  assert.ok(css.includes("--sc-slider-thumb-width:calc(var(--sc-height)*.28)"));
  assert.ok(css.includes("--sc-slider-thumb-height:calc(var(--sc-height)*.78)"));
  assert.ok(css.includes("height:calc(var(--sc-height)*.58)"));
  assert.ok(css.includes("padding:0 10px"));
  assert.ok(css.includes("margin-top:calc(var(--sc-height)*-.31)"));
  assert.ok(css.includes("color-mix(in srgb,var(--sc-secondary) 62%,white)"));
  assert.ok(css.includes("border-radius:inherit"));
  assert.ok(css.includes("background:var(--sc-primary)"));
});

test("slider inherits default and focus field fills, focus outline and readout text colors", () => {
  assert.ok(css.includes("background:var(--sc-field-rest)"));
  assert.ok(css.includes("background:var(--sc-field-focus)"));
  assert.ok(css.includes("outline:var(--sc-focus) solid var(--sc-secondary)"));
  assert.ok(css.includes("color:color-mix(in srgb,#fff var(--sc-number-default-white-mix,50%),var(--sc-number-background))"));
  assert.ok(css.includes(".sc-slider-control:focus-within .sc-slider-readout"));
  assert.ok(css.includes(".sc-slider-control[data-vt-interaction-focus=\"true\"] .sc-slider-readout"));
  assert.ok(css.includes("-webkit-text-stroke:var(--sc-text-stroke) currentColor"));
});

test("slider rails inherit shared split geometry, palette, disabled and reduced-motion states", () => {
  assert.ok(css.includes("var(--sc-split-rail-track)"));
  assert.ok(css.includes("var(--sc-secondary)"));
  assert.ok(css.includes(".sc-side-action:disabled"));
  assert.ok(!css.includes(".sc-slider-control .sc-side-action {"));
  assert.ok(!css.includes(".sc-slider-control > .sc-word-rail {"));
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
