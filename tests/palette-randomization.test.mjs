import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");

test("the library chooses two different palette colors on every page load", () => {
  assert.match(app, /const PALETTE = \[(?:[^\]]+)\];/);
  assert.match(app, /function randomizePalette\(\)/);
  assert.match(app, /pairA\.value = PALETTE\[/);
  assert.match(app, /pairB\.value = PALETTE\[/);
  assert.match(app, /while \(secondIndex === firstIndex\)/);
  assert.match(app, /randomizePalette\(\);\s*render\(\);/);
});

test("randomized colors are applied through the existing shared palette system", () => {
  assert.match(app, /function applyPalette\(\)[\s\S]*?setProperty\("--pair-a", document\.querySelector\("#pair-a"\)\.value\)/);
  assert.match(app, /function applyPalette\(\)[\s\S]*?setProperty\("--pair-b", document\.querySelector\("#pair-b"\)\.value\)/);
  assert.match(app, /randomizePalette\(\)[\s\S]*?applyPalette\(\)/);
});
