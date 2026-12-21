import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("binary controls library loads as a separate section on the current direct-primitives page", async () => {
  const html = await read("../index.html");
  const app = await read("../binary-controls.js");
  assert.ok(html.includes('id="direct-primitives"'));
  assert.ok(html.includes('src="./binary-controls.js"'));
  assert.ok(app.includes('section.dataset.primitiveFamily = "binary-controls"'));
});

test("library defines round and rectangular switches in all four skins", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  for (const shape of ["round", "rect"]) assert.ok(app.includes(shape));
  for (const skin of ["solid", "color-swap", "black-indicator", "white-indicator"]) {
    assert.ok(app.includes(skin), "missing "+skin);
    assert.ok(css.includes(".is-"+skin), "missing style for "+skin);
  }
  assert.ok(app.includes('kind: "switch"'));
  assert.ok(app.includes("SKINS.map"));
});

test("library defines radio, check and X checkbox variants in all four skins", async () => {
  const app = await read("../binary-controls.js");
  for (const control of ['id: "radio"', 'id: "checkbox"', 'id: "x-checkbox"']) {
    assert.ok(app.includes(control), "missing "+control);
  }
  assert.ok(app.includes("kind: choice.id"));
});

test("binary controls preserve the confirmed Standard switch and choice geometry", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('setAttribute("data-size", "standard")'));
  assert.ok(css.includes("--sc-binary-switch-width:75.68px"));
  assert.ok(css.includes("--sc-binary-switch-handle:36.667px"));
  assert.ok(css.includes("--sc-binary-switch-travel:31.68px"));
  assert.ok(css.includes("height:44px"));
  assert.ok(css.includes("width:44px"));
});

test("switch travel, radio build and check/X drawing animations honor reduced motion", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../binary-controls.js");
  assert.ok(css.includes("transition:transform"));
  assert.ok(css.includes("stroke-dashoffset"));
  assert.ok(css.includes("@keyframes sc-radio-build"));
  assert.ok(app.includes('setAttribute("data-motion", "radio-build")'));
  assert.ok(css.includes("prefers-reduced-motion:reduce"));
});

test("binary controls expose accessible state and per-control interaction", async () => {
  const app = await read("../binary-controls.js");
  assert.ok(app.includes("aria-checked"));
  assert.ok(app.includes("aria-label"));
  assert.ok(app.includes('addEventListener("click"'));
  assert.ok(app.includes('setAttribute("aria-checked"'));
});

test("binary controls retain their complete visual styling in the shared stylesheet", async () => {
  const css = await read("../studio-controls.css");
  for (const selector of [
    ".sc-binary-group", ".sc-binary-specimens", ".sc-binary-control",
    ".sc-binary-switch", ".sc-binary-switch.is-round", ".sc-binary-switch.is-rect",
    ".sc-binary-choice.is-radio", ".sc-binary-choice.is-checkbox",
    ".sc-binary-choice .sc-binary-dot", ".sc-binary-radio-rings",
    ".sc-binary-mark path", ".is-solid", ".is-color-swap",
    ".is-black-indicator", ".is-white-indicator",
    "@keyframes sc-radio-build", "@media(prefers-reduced-motion:reduce)"
  ]) assert.ok(css.includes(selector), "missing binary-control styling: " + selector);
});
