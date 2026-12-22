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

test("slider values clamp, snap to min-anchored steps and expose accessible range state", () => {
  for (const contract of ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "sliderchange", "slidercommit", "root.setValue", "root.getValue"]) {
    assert.ok(app.includes(contract), "missing slider contract: " + contract);
  }
  assert.ok(app.includes("Math.round((clamp(safe, min, max) - min) / step)"));
  assert.ok(app.includes("toFixed"));
});

test("adjustment rails reuse the canonical stacked up/down chevron anatomy", () => {
  assert.ok(app.includes("sc-slider-actions sc-side-counter-actions"));
  assert.ok(app.includes('makeButton("increment", "up", "Increase value")'));
  assert.ok(app.includes('makeButton("decrement", "down", "Decrease value")'));
  assert.ok(app.includes('m18 15-6-6-6 6'));
  assert.ok(app.includes('m6 9 6 6 6-6'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(app.includes("window.setInterval"));
});

test("double split uses the trailing readout rail; one-sided layouts use the counter rail", () => {
  assert.ok(app.includes('readout.className = "sc-slider-readout"'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(app.includes("sc-slider-rail"));
});

test("slider center uses the library x2html track and handle geometry", () => {
  assert.ok(css.includes("--sc-slider-track-height:calc(var(--sc-height)*.2)"));
  assert.ok(css.includes("--sc-slider-thumb-width:calc(var(--sc-height)*.28)"));
  assert.ok(css.includes("--sc-slider-thumb-height:calc(var(--sc-height)*.78)"));
  assert.ok(css.includes("color-mix(in srgb,var(--sc-secondary) 62%,white)"));
  assert.ok(css.includes("margin-top:calc(var(--sc-height)*-.31)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(css.includes("border-radius:inherit"));
});

test("slider inherits default and focused center-field fill, outline and readout text colors", () => {
  assert.ok(css.includes("background:var(--sc-field-rest)"));
  assert.ok(css.includes("background:var(--sc-field-focus)"));
  assert.ok(css.includes("outline:var(--sc-focus) solid var(--sc-secondary)"));
  assert.ok(css.includes("color:color-mix(in srgb,#fff 50%,var(--sc-secondary))"));
  assert.ok(css.includes(".sc-slider-control:focus-within .sc-slider-readout"));
  assert.ok(css.includes("color:#000"));
});

test("slider rails use shared split geometry, global colors, disabled and reduced-motion behavior", () => {
  assert.ok(css.includes("var(--sc-split-rail-track)"));
  assert.ok(css.includes("var(--sc-secondary)"));
  assert.ok(css.includes(".sc-slider-step:disabled"));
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
