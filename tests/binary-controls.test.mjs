import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("binary controls library loads as a separate section on the current direct-primitives page", async () => {
  const html = await read("../index.html");
  const app = await read("../binary-controls.js");
  assert.ok(html.includes('id="direct-primitives"'));
  assert.ok(html.includes('src="./binary-controls.js"'));
  assert.match(app, /data-primitive-family=["']binary-controls["']/);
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
});

test("library defines radio, check and X checkbox variants in all four skins", async () => {
  const app = await read("../binary-controls.js");
  for (const control of ['id: "radio"', 'id: "checkbox"', 'id: "x-checkbox"']) {
    assert.ok(app.includes(control), "missing "+control);
  }
  assert.ok(app.includes('kind: choice.id'));
  assert.ok(app.includes('data-mark'));
});

test("binary controls preserve the confirmed Standard switch and choice geometry", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('setAttribute("data-size", "standard")'));
  assert.match(css, /--sc-binary-switch-width:\\s*75\\.68px/);
  assert.match(css, /--sc-binary-switch-handle:\\s*36\\.667px/);
  assert.match(css, /--sc-binary-switch-travel:\\s*31\\.68px/);
  assert.match(css, /height:\\s*44px/);
  assert.match(css, /width:\\s*44px/);
});

test("switch travel, radio build and check/X drawing animations honor reduced motion", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../binary-controls.js");
  assert.match(css, /transition:[^;]*transform/s);
  assert.match(css, /stroke-dashoffset/);
  assert.match(css, /@keyframes sc-radio-build/);
  assert.ok(app.includes('setAttribute("data-motion", "radio-build")'));
  assert.match(css, /prefers-reduced-motion:\\s*reduce/);
});

test("binary controls expose native accessible state and per-control interaction", async () => {
  const app = await read("../binary-controls.js");
  assert.ok(app.includes("aria-checked"));
  assert.ok(app.includes("aria-label"));
  assert.ok(app.includes('addEventListener("click"'));
  assert.ok(app.includes("setAttribute(\"aria-checked\""));
});
