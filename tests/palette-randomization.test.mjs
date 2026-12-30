import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");

test("a fresh library load randomizes both palette controls before rendering", () => {
  const randomize = app.indexOf("randomizePalette();");
  const render = app.lastIndexOf("render();");
  assert.notEqual(randomize, -1, "startup must choose a new palette pair");
  assert.ok(randomize < render, "palette controls must be randomized before render applies CSS colors");
});

test("random palette pairing always selects two different available colors", () => {
  const palette = app.match(/const GLOBAL_PALETTE_HEX = /);
  assert.ok(palette, "palette options must be defined");
  const randomizer = app.match(/function randomizePalette\(\) \{([\s\S]*?)\n\}/);
  assert.ok(randomizer, "randomizePalette must exist");
  assert.match(randomizer[1], /pairA\.value\s*=/);
  assert.match(randomizer[1], /pairB\.value\s*=/);
  assert.match(randomizer[1], /PALETTE\.length\s*-\s*1/);
  assert.match(randomizer[1], /secondIndex\s*=\s*\(firstIndex\s*\+\s*offset\)\s*%\s*PALETTE\.length/);
});

test("manual palette changes continue updating the live CSS variables", () => {
  assert.match(app, /document\.querySelector\("#pair-a"\)\.addEventListener\("change",\s*applyPalette\)/);
  assert.match(app, /document\.querySelector\("#pair-b"\)\.addEventListener\("change",\s*applyPalette\)/);
  assert.match(app, /setProperty\("--pair-a",\s*document\.querySelector\("#pair-a"\)\.value\)/);
  assert.match(app, /setProperty\("--pair-b",\s*document\.querySelector\("#pair-b"\)\.value\)/);
});
r-b"\)\.value\)/);
});
