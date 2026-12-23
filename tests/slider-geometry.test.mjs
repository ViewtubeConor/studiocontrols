import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const track = "var\\(--sc-split-rail-track\\)";

test("slider rails, value readout and reset cell are one shared split rail track wide, standalone and in the grid", async () => {
  const css = await read("../slider-geometry.css");
  assert.match(css, new RegExp(`data-layout="left"\\],\\s*:root \\.sc-slider-control\\[data-layout="right"\\]\\s*\\{[^}]*grid-template-columns:\\s*${track} minmax\\(0, 1fr\\) ${track}`, "s"));
  assert.match(css, new RegExp(`data-layout="left-reset"\\]\\s*\\{[^}]*grid-template-columns:\\s*${track} ${track} minmax\\(0, 1fr\\) ${track}`, "s"));
  const cell = css.match(/\.sc-slider-control > :is\([^)]*\)\s*\{([^}]*)\}/s)?.[1] ?? "";
  for (const prop of ["width", "min-width", "max-width"]) assert.match(cell, new RegExp(`${prop}:\\s*${track}`));
  assert.match(cell, /height:\s*100%/);
  assert.doesNotMatch(css, /grid-template-columns:[^;]*var\(--sc-height\)/, "no column may be sized by the full tier height");
});

test("slider geometry loads after studio-controls.css", async () => {
  const html = await read("../index.html");
  const at = (name) => html.indexOf(`href="./${name}"`);
  assert.ok(at("slider-geometry.css") > at("studio-controls.css") && at("studio-controls.css") >= 0);
});
