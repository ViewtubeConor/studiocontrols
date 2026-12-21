import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("global five-tier tokens match the ViewTube contract", async () => {
  const css = await read("../tokens.css");
  for (const [tier, height, stroke, radius, font] of [
    ["supreme", 60, 3, 6, 52],
    ["standard", 44, 3, 6, 38],
    ["compact", 28, 2, 4, 24],
    ["mini", 20, 1.5, 3, 17.5],
    ["micro", 12, 1, 2, 10],
  ]) {
    assert.match(css, new RegExp(`--sc-${tier}-height:\\s*${height}px`));
    assert.match(css, new RegExp(`--sc-${tier}-stroke:\\s*${stroke}px`));
    assert.match(css, new RegExp(`--sc-${tier}-radius:\\s*${radius}px`));
    assert.match(css, new RegExp(`--sc-${tier}-font:\\s*${font}px`));
  }
});

test("all five direct primitives expose the four split geometries", async () => {
  const app = await read("../app.js");
  for (const name of ["StudioSplitButton", "StudioTextInput", "StudioDropdown", "StudioTopSplitModule", "StudioCollapsingTopSplitModule"]) {
    assert.ok(app.includes(name), `missing ${name}`);
  }
  for (const split of ["none", "left", "right", "double"]) {
    assert.ok(app.includes(`"${split}"`), `missing split ${split}`);
  }
});

test("catalog renders only the five direct primitive families", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  assert.match(html, /Confirmed Primitive Library/);
  assert.match(html, /Direct Primitives/);
  assert.match(app, /data-primitive=/);
  assert.match(app, /data-split=/);\n  assert.match(app, /data-primitive=/);\n  assert.match(app, /data-open=/);
  assert.doesNotMatch(app, /StudioSlider|StudioCheckbox|StudioSwitch/);
});

test("dropdown and collapsing controls retain accessible disclosure semantics", async () => {
  const app = await read("../app.js");
  assert.match(app, /aria-expanded/);
  assert.match(app, /aria-controls/);
  assert.match(app, /aria-haspopup/);
  assert.match(app, /addEventListener\("keydown"/);
});
