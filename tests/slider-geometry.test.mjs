import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("slider value readout is a 1.75:1 tier-height exception while action rails retain square split geometry", async () => {
  const css = await read("../slider-geometry.css");
  assert.ok(css.includes("--sc-slider-readout-width:calc(var(--sc-height)*1.75)"));
  assert.ok(css.includes("grid-template-columns:var(--sc-split-rail-track) minmax(0,1fr) var(--sc-slider-readout-width)"));
  assert.ok(css.includes("grid-template-columns:var(--sc-slider-readout-width) minmax(0,1fr) var(--sc-split-rail-track)"));
  assert.ok(css.includes("grid-template-columns:var(--sc-split-rail-track) var(--sc-split-rail-track) minmax(0,1fr) var(--sc-slider-readout-width)"));
  const rails = css.match(/\.sc-slider-control > :is\(\.sc-word-rail,\.sc-slider-reset-rail\)\s*\{([^}]*)\}/s)?.[1] ?? "";
  for (const prop of ["width", "min-width", "max-width"]) assert.match(rails, new RegExp(`${prop}:\\s*var\\(--sc-split-rail-track\\)`));
  assert.match(rails, /height:\s*100%/);
  const readout = css.match(/\.sc-slider-control > \.sc-slider-readout\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(readout, /width:\s*var\(--sc-slider-readout-width\)/);
  assert.match(readout, /min-width:\s*var\(--sc-slider-readout-width\)/);
  assert.match(readout, /max-width:\s*var\(--sc-slider-readout-width\)/);
  assert.match(readout, /height:\s*100%/);
  assert.doesNotMatch(css, /\.sc-slider-control > :is\([^)]*sc-slider-readout[^)]*\)[\s\S]*?width:\s*var\(--sc-split-rail-track\)/);
});

test("slider geometry loads after studio-controls.css", async () => {
  const html = await read("../index.html");
  const at = (name) => html.indexOf(`href="./${name}"`);
  assert.ok(at("slider-geometry.css") > at("studio-controls.css") && at("studio-controls.css") >= 0);
});
