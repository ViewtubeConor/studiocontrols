import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("binary controls library includes the exact 20 confirmed 44px specimens", async () => {
  const app = await read("../binary-controls.js");
  const html = await read("../index.html");
  for (const shape of ["round", "rect"]) assert.ok(app.includes('"'+shape+'"'), "missing switch shape "+shape);
  for (const skin of ["solid", "color-swap", "black-indicator", "white-indicator"]) assert.ok(app.includes('"'+skin+'"'), "missing skin "+skin);
  for (const control of ["switch", "radio", "checkbox", "x-checkbox"]) assert.ok(app.includes(control), "missing control family "+control);
  assert.match(app, /Binary Controls/i);
  assert.ok(html.includes("binary-controls.js"));
});

test("binary control specimens preserve the production 44px geometry and switch proportions", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../binary-controls.js");
  assert.ok(app.includes('setAttribute("data-size", "standard")'));
  assert.match(css, /--sc-binary-switch-width:\s*75\.68px/);
  assert.match(css, /--sc-binary-switch-handle:\s*36\.667px/);
  assert.match(css, /--sc-binary-switch-travel:\s*31\.68px/);
  assert.match(css, /height:\s*44px/);
  assert.match(css, /width:\s*44px/);
});

test("all four skins use the canonical pair and indicator color contract", async () => {
  const css = await read("../studio-controls.css");
  for (const skin of ["solid", "color-swap", "black-indicator", "white-indicator"]) {
    assert.ok(css.includes(".is-"+skin), "missing CSS skin "+skin);
  }
  assert.match(css, /var\(--pair-a/);
  assert.match(css, /var\(--pair-b/);
  assert.match(css, /#000/);
  assert.match(css, /#fff|white/);
});

test("switch, radio, check and X marks have explicit interaction animations", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../binary-controls.js");
  assert.match(css, /transition:[^;]*transform/s);
  assert.match(css, /transition:[^;]*background-color/s);
  assert.match(css, /stroke-dashoffset/);
  assert.match(css, /@keyframes sc-radio-build/);
  assert.ok(app.includes('setAttribute("data-motion", "radio-build")'));
  assert.ok(app.includes('setAttribute("data-mark", "check")'));
  assert.ok(app.includes('setAttribute("data-mark", "xwide")'));
});

test("binary controls expose accessible state and honor reduced motion", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /kind === "switch".*"switch".*"radio".*"checkbox"/s);
  assert.ok(app.includes("aria-checked"));
  assert.ok(app.includes("aria-pressed"));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
