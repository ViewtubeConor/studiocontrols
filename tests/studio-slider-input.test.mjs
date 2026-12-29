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
  assert.ok(js.includes("window.StudioInputPrimitive.create("));
  assert.ok(js.includes('fieldShell.classList.add("sc-slider-readout", "sc-slider-input__field-shell")'));
  assert.ok(js.includes("readout.replaceWith(fieldShell)"));
  assert.ok(js.includes('root.dataset.vtLibraryComponent = "StudioSliderInput"'));
  assert.ok(css.includes(".sc-slider-input__field"));
  assert.ok(html.includes('<link rel="stylesheet" href="./studio-slider-input.css">'));
  assert.ok(html.includes('<script defer src="./slider-input-controls.js"></script>'));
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
  const primitiveCss = await read("../studio-controls.css");
  const geometry = await read("../slider-geometry.css");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) assert.ok(tokens.includes("--sc-" + tier + "-height"));
  assert.ok(geometry.includes("var(--sc-slider-readout-width)"));
  assert.ok(css.includes("width:100%"));
  assert.ok(css.includes(".sc-slider-input__field-shell .sc-input"));
  assert.ok(primitiveCss.includes(".sc-input {"));
  assert.ok(primitiveCss.includes("font-size:var(--sc-font-size)"));
  assert.ok(primitiveCss.includes("font-weight:var(--sc-weight)"));
  assert.ok(primitiveCss.includes("line-height:var(--sc-line)"));
  assert.ok(primitiveCss.includes("text-transform:uppercase"));
  assert.ok(primitiveCss.includes(".sc-input:focus,.sc-input:focus-visible"));
  assert.doesNotMatch(css, /font-size:\s*16px/, "mobile must not override the selected global tier");
  const js = await read("../slider-input-controls.js");
  assert.ok(!js.includes('field.dataset.size = "standard"'), "editable readout must inherit the active global tier");
});

test("StudioSliderInput script parses as valid JavaScript", async () => {
  const path = fileURLToPath(new URL("../slider-input-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("slider value input is built from the canonical StudioInputPrimitive", async () => {
  const js = await read("../slider-input-controls.js");
  const app = await read("../app.js");
  assert.match(app, /window\.StudioInputPrimitive\s*=\s*Object\.freeze/);
  assert.match(app, /create\s*:\s*createStudioInputPrimitive/);
  assert.match(app, /template\.innerHTML\s*=\s*inputField\(id,\s*"simple",\s*"none"\)/);
  assert.match(app, /root\.removeAttribute\("data-size"\)/);
  assert.match(app, /field\.removeAttribute\("data-size"\)/);
  assert.match(js, /window\.StudioInputPrimitive\.create\(/);
  assert.match(js, /inputPrimitive\.root/);
  assert.match(js, /inputPrimitive\.field/);
  assert.doesNotMatch(js, /document\.createElement\("input"\)/);
  assert.doesNotMatch(js, /field\.className\s*=\s*"sc-slider-readout/);
});

test("slider value input retains the input primitive's field shell and semantic input", async () => {
  const js = await read("../slider-input-controls.js");
  const css = await read("../studio-slider-input.css");
  assert.match(js, /fieldShell\.classList\.add\("sc-slider-readout"/);
  assert.match(js, /field\.inputMode\s*=\s*"decimal"/);
  assert.match(js, /field\.type\s*=\s*"text"/);
  assert.match(css, /\.sc-slider-input__field-shell/);
  assert.match(css, /\.sc-slider-input__field-shell\s+\.sc-input/);
});
