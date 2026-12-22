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
  assert.ok(app.includes('root.dataset.vtStudioSplit = layout'));
});

test("slider values clamp, snap to min-anchored steps and expose accessible range state", () => {
  for (const contract of ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "sliderchange", "slidercommit", "root.setValue", "root.getValue"]) {
    assert.ok(app.includes(contract), "missing slider contract: " + contract);
  }
  assert.ok(app.includes("Math.round((clamp(safe, min, max) - min) / step)"));
  assert.ok(app.includes("toFixed"));
});

test("adjustment rails reuse the canonical Word Toggle stacked up/down chevron markup", () => {
  assert.ok(app.includes('rail.className = "sc-word-rail sc-split-rail"'));
  assert.ok(app.includes('button.className = "sc-side-action"'));
  assert.ok(app.includes('button.dataset.action = action'));
  assert.ok(app.includes('makeButton("increment", "up", "Increase value")'));
  assert.ok(app.includes('makeButton("decrement", "down", "Decrease value")'));
  assert.ok(app.includes('m18 15-6-6-6 6'));
  assert.ok(app.includes('m6 9 6 6 6-6'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(app.includes("window.setInterval"));
  assert.ok(!app.includes("sc-slider-actions"));
});

test("slider center copies the ViewTube library x2html track, thumb and center-field geometry", () => {
  assert.ok(css.includes("--sc-slider-track-height:max(6px,calc(var(--sc-height)*.428571))"));
  assert.ok(css.includes("--sc-slider-thumb-width:max(7px,calc(var(--sc-height)*.44))"));
  assert.ok(css.includes("--sc-slider-thumb-height:max(12px,calc(var(--sc-height)*.78))"));
  assert.ok(css.includes("var(--sc-slider-progress)"));
  assert.ok(css.includes("color-mix(in srgb,white 50%,var(--sc-secondary) 50%)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(css.includes("border-radius:calc(var(--sc-slider-radius)*.5)"));
  assert.ok(css.includes("background:#fff"));
});

test("slider readout uses the library default text mix and shared focus text/outline contract", () => {
  assert.ok(css.includes("color:color-mix(in srgb,#fff var(--sc-number-default-white-mix,50%),var(--sc-number-background))"));
  assert.ok(css.includes(".sc-slider-control:focus-within .sc-slider-readout"));
  assert.ok(css.includes("var(--sc-focus-text-color,#000)"));
  assert.ok(css.includes("var(--sc-focus-text-stroke-color,#000)"));
  assert.ok(css.includes("outline:var(--sc-focus) solid var(--sc-secondary)"));
  assert.ok(tokens.includes("--sc-focus-text-color: #000"));
  assert.ok(tokens.includes("--sc-number-default-white-mix: 50%"));
});

test("slider arrows inherit the shared word-toggle rail/action styling, not a slider-specific skin", () => {
  assert.ok(css.includes(".sc-word-rail {"));
  assert.ok(css.includes(".sc-side-action svg {"));
  assert.ok(css.includes(".sc-side-action:active:not(:disabled) svg"));
  assert.ok(!css.includes(".sc-slider-step"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(css.includes("var(--sc-split-rail-track)"));
});

test("slider family loads after the base app and shared word-toggle source", () => {
  assert.ok(html.indexOf("./app.js") < html.indexOf("./word-toggles.js"));
  assert.ok(html.indexOf("./word-toggles.js") < html.indexOf("./slider-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-controls.js"></script>'));
});

test("slider module parses as valid JavaScript", () => {
  const path = fileURLToPath(new URL("../slider-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
