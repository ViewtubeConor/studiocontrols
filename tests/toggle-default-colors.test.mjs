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

test("word and number arrow glyphs inherit the canonical black color and source geometry", async () => {
  const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
  const railCss = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
  const buttonStart = css.indexOf(".sc-value-arrow,.sc-side-action {");
  const buttonRule = css.slice(buttonStart, css.indexOf("}", buttonStart));
  assert.ok(buttonStart >= 0 && buttonRule.includes("color:#000"));
  assert.match(railCss, /width:var\(--sc-rail-glyph-size\)/);
  assert.match(railCss, /width:var\(--sc-rail-glyph-size-stacked\)/);
  assert.match(railCss, /stroke-width:var\(--sc-rail-chevron-stroke\)/);
  assert.match(railCss, /stroke-width:var\(--sc-rail-chevron-stacked-stroke\)/);
});
