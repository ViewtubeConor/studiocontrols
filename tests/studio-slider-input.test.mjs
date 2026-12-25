import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("StudioSliderInput composes the canonical reset, divided-chevron slider and editable value cell", async () => {
  const js = await read("../slider-input-controls.js");
  const css = await read("../studio-slider-input.css");
  const html = await read("../index.html");
  assert.ok(js.includes('layout: "left-reset"'));
  assert.ok(js.includes('readout.replaceWith(field)'));
  assert.ok(js.includes('field.className = "sc-slider-readout sc-slider-input__field"'));
  assert.ok(js.includes('root.dataset.vtLibraryComponent = "StudioSliderInput"'));
  assert.ok(css.includes(".sc-slider-input__field"));
  assert.ok(html.includes('<link rel="stylesheet" href="./studio-slider-input.css">'));
  assert.ok(html.includes('<script defer src="./slider-input-controls.js"></script>'));
  assert.ok(html.indexOf('<script defer src="./slider-controls.js"></script>') < html.indexOf('<script defer src="./slider-input-controls.js"></script>'));
  assert.ok(html.indexOf('<script defer src="./slider-input-controls.js"></script>') < html.indexOf('<script defer src="./app.js"></script>'));
  const app = await read("../app.js");
  assert.ok(app.includes('["StudioSliderInput", "Slider input"'));
  assert.ok(app.includes("globalThis.StudioSliderInput?.create"));
  assert.ok(app.includes('sliderInput.dataset.primitiveFamily = "slider-input"'));
});

test("StudioSliderInput exposes bounded min-anchored numeric snapping and decimal input", async () => {
  const js = await read("../slider-input-controls.js");
  const slider = await read("../slider-controls.js");
  assert.ok(slider.includes("resetValue: configuredResetValue"));
  assert.ok(slider.includes("configuredResetValue === undefined ? current : normalize(configuredResetValue)"));
  assert.ok(js.includes("Math.round((parsed - bounds.min) / step) * step"));
  assert.ok(js.includes("Math.min(bounds.max, Math.max(bounds.min"));
  assert.ok(js.includes('field.inputMode = "decimal"'));
  assert.ok(js.includes('event.key === "ArrowUp" || event.key === "ArrowDown"'));
  assert.ok(js.includes('event.key === "Escape"'));
  assert.ok(js.includes('event.key === "Enter"'));
  assert.ok(js.includes("sliderinputchange"));
});

test("StudioSliderInput follows the global tier and shared slider value-cell typography", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-slider-input.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) assert.ok(tokens.includes("--sc-" + tier + "-height"));
  assert.ok(css.includes("var(--sc-split-rail-track)"));
  assert.ok(css.includes("var(--sc-font-size)"));
  assert.ok(css.includes("var(--sc-text-stroke)"));
});

test("StudioSliderInput script parses as valid JavaScript", async () => {
  const path = fileURLToPath(new URL("../slider-input-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
