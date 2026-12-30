import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../app.js", import.meta.url), "utf8");

test("the named global settings palette is the sole source of palette values", () => {
  const match = source.match(/const GLOBAL_SETTING_COLORS = Object\.freeze\(\[([\s\S]*?)\]\);/);
  assert.ok(match, "GLOBAL_SETTING_COLORS must remain the canonical named palette");
  const values = [...match[1].matchAll(/"(#[0-9A-F]{6})"/g)].map((entry) => entry[1]);
  assert.equal(values.length, 12, "the canonical palette must contain twelve colors");
  assert.equal(new Set(values).size, 12, "canonical palette colors must be unique");
  assert.match(source, /const GLOBAL_PALETTE_HEX = Object\.freeze\(GLOBAL_SETTING_COLORS\.map\(\(\[hex\]\) => hex\)\);/,
    "indexed consumers must use a derived hex-only projection");
  assert.doesNotMatch(source, /const\s+PALETTE\s*=/, "a second literal palette source must not return");
  assert.doesNotMatch(source, /const\s+GLOBAL_PALETTE_HEX\s*=\s*Object\.freeze\(\s*\[/,
    "the projection must not duplicate literal hex values");
});

test("palette-indexed consumers use the canonical derived projection", () => {
  assert.match(source, /thumbnailSpectrumColor\s*=\s*\(index\)\s*=>\s*GLOBAL_PALETTE_HEX\[index % GLOBAL_PALETTE_HEX\.length\]/);
  assert.match(source, /GLOBAL_PALETTE_HEX\[tone % GLOBAL_PALETTE_HEX\.length\]/);
  assert.match(source, /Math\.random\(\) \* GLOBAL_PALETTE_HEX\.length/);
  assert.match(source, /pairA\.value = GLOBAL_PALETTE_HEX\[firstIndex\]/);
  assert.match(source, /pairB\.value = GLOBAL_PALETTE_HEX\[secondIndex\]/);
});
