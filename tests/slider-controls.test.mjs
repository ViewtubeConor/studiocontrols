import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the unified StudioSlider family exposes split-left, split-right and double-split layouts", () => {
  for (const label of ["Slider Split Left", "Slider Split Right", "Slider Double Split"]) {
    assert.ok(app.includes(label), "missing " + label);
  }
  assert.ok(app.includes('["Slider Split Left", "left"'));
  assert.ok(app.includes('["Slider Split Right", "right"'));
  assert.ok(app.includes('["Slider Double Split", "double"'));
  assert.ok(app.includes("root.dataset.layout = layout"));
});

test("slider values clamp, step, format and remain synchronized with the native range input", () => {
  for (const contract of ["min", "max", "step", "precision", "aria-valuemin", "aria-valuemax", "aria-valuenow", "input", "change", "setValue", "getValue", "sliderchange"]) {
    assert.ok(app.includes(contract), "missing slider contract: " + contract);
  }
  assert.ok(app.includes("clamp(safe, min, max"));
  assert.ok(app.includes("Math.round((clamp(safe, min, max) - min) / step)"));
  assert.ok(app.includes("toFixed"));
});

test("slider increment and decrement buttons follow the three requested split layouts", () => {
  assert.ok(app.includes('data-action="decrement"'));
  assert.ok(app.includes('data-action="increment"'));
  assert.ok(app.includes('"Decrease value" : "Increase value"'));
  assert.ok(app.includes('button.setAttribute("aria-label", labelText)'));
  assert.ok(app.includes("data-slider-rail"));
});

test("slider controls inherit global tier, paired colors, focus and disabled styling", () => {
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) assert.ok(css.includes("--sc-" + tier + "-height"));
  for (const selector of [".sc-slider-control", ".sc-slider-track", "::-webkit-slider-thumb", ".sc-slider-rail", ".sc-slider-value"]) assert.ok(css.includes(selector));
  assert.ok(css.includes("var(--sc-primary)") && css.includes("var(--sc-secondary)"));
  assert.ok(css.includes("prefers-reduced-motion"));
});

test("slider family is loaded after shared base scripts and obsolete Left Word Slider is not presented", () => {
  assert.ok(html.indexOf("./app.js") < html.indexOf("./slider-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-controls.js"></script>'));
  assert.doesNotMatch(app, /Left Word Slider/);
});

test("slider module parses as valid JavaScript", () => {
  const path = fileURLToPath(new URL("../slider-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("slider adjustment rails reuse the unified stacked up/down chevron anatomy", () => {
  assert.ok(app.includes("sc-slider-step-icon"));
  assert.ok(app.includes('makeButton("increment", "up", "Increase value")'));
  assert.ok(app.includes('makeButton("decrement", "down", "Decrease value")'));
  assert.ok(app.includes("sc-slider-rail"));
  assert.ok(app.includes("sc-slider-readout"));
  assert.ok(app.includes('layout === "double"'));
  assert.ok(app.includes('m18 15-6-6-6 6'));
  assert.ok(app.includes('m6 9 6 6 6-6'));
});

test("slider center copies the library middle track, handle, fill, focus and readout states", () => {
  for (const token of ["--sc-slider-track-height", "--sc-slider-thumb-width", "--sc-slider-thumb-height", "--sc-slider-progress"]) assert.ok(css.includes(token), "missing " + token);
  assert.ok(css.includes("max(6px, calc(var(--sc-height) * .428571))"));
  assert.ok(css.includes("max(7px, calc(var(--sc-height) * .44))"));
  assert.ok(css.includes("max(12px, calc(var(--sc-height) * .78))"));
  assert.ok(css.includes("color-mix(in srgb, white 50%, var(--sc-secondary) 50%)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(css.includes("outline:var(--sc-focus) solid var(--sc-secondary)"));
  assert.ok(css.includes("var(--sc-focus-text-color)"));
  assert.ok(css.includes("var(--sc-number-default-white-mix, 50%)"));
  assert.ok(css.includes("color:#000"));
});

test("slider step buttons reuse the canonical word-toggle up/down rail and action styling", () => {
  assert.ok(app.includes('className = "sc-word-rail sc-split-rail"'));
  assert.ok(app.includes('button.className = "sc-side-action"'));
  assert.ok(app.includes("m18 15-6-6-6 6"));
  assert.ok(app.includes("m6 9 6 6 6-6"));
  assert.ok(css.includes(".sc-word-rail {"));
  assert.ok(css.includes(".sc-side-action svg {"));
  assert.ok(css.includes(".sc-side-action[data-press-holding=\"true\"] svg"));
});
