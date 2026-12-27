import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("word and number chevron controls use the canonical black glyph treatment", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-value-arrow,\.sc-side-action\s*\{[^}]*color:\s*#000/s);
  assert.ok(css.includes("stroke-width:calc(var(--sc-chevron-stroke)*2)"));
});

test("chevron glyphs inherit the global chevron stroke token and retain the pop animation", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-chevron\s*\{[^}]*stroke-width:\s*var\(--sc-chevron-stroke\)/s);
  assert.match(css, /\.sc-value-arrow:active:not\(:disabled\) svg,\.sc-side-action:active:not\(:disabled\) svg\s*\{[^}]*animation:\s*sc-counter-pop/s);
  assert.ok(css.includes("@keyframes sc-counter-pop") && css.includes("45%{scale:1.24}"));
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

test("all eight size tiers apply bar geometry to the bar-toggle root and library scopes", async () => {
  const css = await read("studio-controls.css");
  const js = await read("word-toggles.js");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(css.includes(`.sc-bar-toggle[data-size="${tier}"] .sc-bar-track`));
    assert.ok(js.includes(`${tier}:{bar:`));
  }
});

test("source chevron stroke sizing is tied to global tier tokens", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-chevron\s*\{[^}]*width:calc\(var\(--sc-height\)\*var\(--sc-chevron-ratio\)\)[^}]*stroke-width:var\(--sc-chevron-stroke\)/s);
  assert.match(css, /\.sc-value-arrow svg\s*\{[^}]*stroke-width:var\(--sc-chevron-stroke\)/s);
  assert.match(css, /\.sc-side-action svg\s*\{[^}]*stroke-width:calc\(var\(--sc-chevron-stroke\)\*2\)/s);
});

test("slider reset glyph and specimen label match the linked source branch", async () => {
  const js = await read("slider-controls.js");
  assert.match(js, /stroke-width="1\.9"/);
  assert.match(js, /Slider Split Left Reset/);
  assert.doesNotMatch(js, /Slider Double Split Reset/);
});

test("number controls inherit the canonical global heavy text-weight token", async () => {
  const css = await read("studio-controls.css");
  const tokens = await read("tokens.css");
  assert.match(css, /\.sc-number-control\s*\{[^}]*font-weight:var\(--sc-weight\)/s);
  assert.match(tokens, /--sc-weight:\s*1000/);
  assert.match(css, /\.sc-number-control\s*\{[^}]*-webkit-text-stroke:var\(--sc-text-stroke\) currentColor/s);
});
