import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("word and number chevron controls use the canonical black glyph treatment", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-value-arrow,\.sc-side-action\s*\{[^}]*color:\s*#000/s);
  assert.match(css, /\.sc-side-action svg\s*\{[^}]*width:\s*calc\(var\(--sc-height\)\s*\*\s*\.41\)[^}]*stroke-width:\s*calc\\(var\\(--sc-chevron-stroke\\)\\*2\\)/s);
});

test("chevron glyphs inherit the global chevron stroke token and retain the pop animation", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-chevron\s*\{[^}]*stroke-width:\s*var\(--sc-chevron-stroke\)/s);
  assert.match(css, /\.sc-value-arrow:active:not\(:disabled\) svg,\.sc-side-action:active:not\(:disabled\) svg\s*\{[^}]*animation:\s*sc-counter-pop/s);
  assert.match(css, /@keyframes sc-counter-pop\s*\{[^}]*scale:1\.24/s);
});

test("bar-toggle cells receive tier dimensions inside the organized library subgroup", async () => {
  const css = await read("studio-controls.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    assert.ok(css.includes(`:is(.sc-tier-scope,.sc-scope,.sc-library-subgroup)[data-size="${tier}"] .sc-bar-track`));
  }
  assert.match(css, /\.sc-bar-cell\s*\{[^}]*width:\s*var\(--sc-bar-width\)/s);
  assert.match(css, /\.sc-bar-cell\[data-active=["']true["']\]\s*\{[^}]*background:\s*#000/s);
});

test("bar toggle continues to render both active and inactive cells from its shared source", async () => {
  const js = await read("word-toggles.js");
  assert.match(js, /cell\.className\s*=\s*["']sc-bar-cell["']/);
  assert.match(js, /cell\.dataset\.active\s*=\s*String\(index\s*<\s*filled\)/);
  assert.match(js, /bars\.append\(cell\)/);
});
