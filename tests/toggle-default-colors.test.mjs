import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("word and number toggle faces inherit the lighter primary default", async () => {
  const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
  assert.match(css, /\.sc-word-control,\.sc-bar-toggle\s*\{[^}]*color:color-mix\(in srgb,#fff 50%,var\(--sc-primary\)\)/s);
  assert.match(css, /\.sc-number-control\s*\{[^}]*color:color-mix\(in srgb,#fff 50%,var\(--sc-primary\)\)/s);
  assert.doesNotMatch(css, /\.sc-word-control,\.sc-bar-toggle\s*\{[^}]*--sc-toggle-text:#000/s);
  assert.doesNotMatch(css, /\.sc-number-control\s*\{[^}]*--sc-toggle-text:#000/s);
});

test("word and number arrow glyphs inherit the lighter secondary default", async () => {
  const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
  assert.match(css, /\.sc-value-arrow,\.sc-side-action\s*\{[^}]*color:color-mix\(in srgb,#fff 50%,var\(--sc-secondary\)\)/s);
  assert.doesNotMatch(css, /\.sc-value-arrow,\.sc-side-action\s*\{[^}]*color:#000/s);
  assert.match(css, /\.sc-value-arrow svg\s*\{[^}]*width:min\(var\(--sc-font-size\),90%\)[^}]*height:min\(var\(--sc-font-size\),90%\)[^}]*stroke-width:var\(--sc-icon-stroke\)/s);
  assert.match(css, /\.sc-side-action svg\s*\{[^}]*width:min\(var\(--sc-font-size\),90%\)[^}]*height:min\(var\(--sc-font-size\),90%\)[^}]*stroke-width:var\(--sc-icon-stroke\)/s);
});
