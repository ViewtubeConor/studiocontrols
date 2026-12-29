import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("word and number chevron controls use the canonical black glyph treatment", async () => {
  const css = await read("studio-controls.css");
  assert.match(css, /\.sc-value-arrow,\.sc-side-action\s*\{[^}]*color:\s*#000/s);
  const railCss = await read("studio-rail-elements.css");
  assert.ok(railCss.includes("stroke-width:var(--sc-rail-chevron-stacked-stroke)"));
});

test("chevron glyphs inherit the global chevron stroke token and retain the pop animation", async () => {
  const railCss = await read("studio-rail-elements.css");
  assert.match(railCss, /stroke-width:\s*var\(--sc-rail-chevron-stroke\)/);
  assert.match(railCss, /\.sc-rail-chevron:active:not\(:disabled\) > svg/);
  assert.ok(railCss.includes("@keyframes sc-rail-chevron-pop") && railCss.includes("scale:1.24"));
});

test("bar-toggle cells receive tier dimensions inside the organized library subgroup", async () => {
  const css = await read("studio-controls.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    assert.ok(css.includes(`:is(.sc-tier-scope,.sc-scope,.sc-library-subgroup)[data-size="${tier}"] .sc-bar-track`));
  }
  assert.match(css, /\.sc-bar-cell\s*\{[^}]*width:\s*var\(--sc-bar-width\)/s);
  assert.match(css, /\.sc-bar-cell\[data-active=["']true["']\]\s*\{[^}]*background:\s*#000/s);
});

test("bar toggle cells are directly selectable, keyboard reachable buttons", async () => {
  const js = await read("word-toggles.js");
  assert.match(js, /cell\.className\s*=\s*["']sc-bar-cell["']/);
  assert.match(js, /cell\.type\s*=\s*["']button["']/);
  assert.match(js, /cell\.addEventListener\(["']click["']/);
  assert.match(js, /selectCell\(index\)/);
  assert.match(js, /aria-pressed/);
  assert.match(js, /meter\.setAttribute\(["']role["'],["']meter["']\)/);
  assert.match(js, /meter\.setAttribute\(["']aria-valuenow["']/);
  assert.match(js, /cell\.dataset\.active\s*=\s*String\(index\s*<\s*filled\)/);
});

test("bar-toggle fill and empty changes animate one cell at a time and can be retargeted", async () => {
  const js = await read("word-toggles.js");
  const css = await read("studio-controls.css");
  assert.match(js, /--sc-bar-cell-delay/);
  assert.match(js, /animationGeneration/);
  assert.match(css, /\.sc-bar-cell\s*\{[^}]*transition:\s*background-color/s);
  assert.match(css, /transition-delay:\s*var\(--sc-bar-cell-delay/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("all eight size tiers apply bar geometry to the bar-toggle root and library scopes", async () => {
  const css = await read("studio-controls.css");
  const js = await read("word-toggles.js");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(css.includes(`.sc-bar-toggle[data-size="${tier}"] .sc-bar-track`));
    assert.ok(js.includes(`${tier}:{bar:`));
  }
});

test("number controls inherit the canonical global heavy text-weight token", async () => {
  const css = await read("studio-controls.css");
  const tokens = await read("tokens.css");
  assert.match(css, /\.sc-number-control\s*\{[^}]*font-weight:var\(--sc-weight\)/s);
  assert.match(tokens, /--sc-weight:\s*1000/);
  assert.match(css, /\.sc-number-control\s*\{[^}]*-webkit-text-stroke:var\(--sc-text-stroke\) currentColor/s);
});

test("slider reset glyph and specimen label match the linked source branch", async () => {
  const js = await read("studio-rail-elements.js");
  const slider = await read("slider-controls.js");
  assert.match(js, /stroke-width="var\(--sc-icon-stroke\)"/);
  assert.match(slider, /Slider Split Left Reset/);
  assert.doesNotMatch(slider, /Slider Double Split Reset/);
});
