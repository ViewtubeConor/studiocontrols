import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("grid slider rails, readout and reset cell use the same split rail track as every other grid cell", async () => {
  const css = await read("../studio-component-grid.css");
  const track = "var\\(--sc-split-rail-track\\)";
  assert.match(css, new RegExp(`\\.sc-component-grid \\.sc-slider-control\\[data-layout="left"\\],\\s*\\.sc-component-grid \\.sc-slider-control\\[data-layout="right"\\]\\s*\\{[^}]*grid-template-columns:\\s*${track} minmax\\(0, 1fr\\) ${track}`, "s"));
  assert.match(css, new RegExp(`data-layout="left-reset"\\]\\s*\\{[^}]*grid-template-columns:\\s*${track} ${track} minmax\\(0, 1fr\\) ${track}`, "s"));
  const cell = css.match(/\.sc-component-grid \.sc-slider-control > :is\([^)]*\)\s*\{([^}]*)\}/s)?.[1] ?? "";
  for (const prop of ["width", "min-width", "max-width"]) assert.match(cell, new RegExp(`${prop}:\\s*${track}`));
  assert.match(cell, /height:\s*100%/);
});

test("the grid's own rail track is the full row height plus one divider", async () => {
  const css = await read("../studio-component-grid.css");
  const grid = css.match(/\.sc-component-grid\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(grid, /--sc-rail-size:\s*var\(--sc-height\)/);
  assert.match(grid, /--sc-split-rail-track:\s*calc\(var\(--sc-height\) \+ var\(--sc-stroke\)\)/);
});
