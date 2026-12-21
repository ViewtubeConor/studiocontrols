import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("split controls use optical centering instead of baseline-low inline glyphs", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\\.sc-rail-glyph[\\s\\S]*?transform:\\s*translateY\\(-[\\d.]+px\\)/);
  assert.match(css, /\\.sc-button-face,[\\s\\S]*?transform:\\s*translateY\\(-2px\\)/);
  assert.match(css, /\\.sc-dropdown-label[\\s\\S]*?transform:\\s*translateY\\(-2px\\)/);
  assert.match(css, /\\.sc-module-title[\\s\\S]*?transform:\\s*translateY\\(-2px\\)/);
});

test("split modules keep a continuous header/body divider beneath every rail", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\\.sc-module-head::after[\\s\\S]*?left:\\s*0[\\s\\S]*?right:\\s*0/);
});

test("collapsed disclosure module removes the header divider but retains one outer bottom border", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\\.sc-collapsing:not\\(\\[open\\]\\)\\s*>\\s*\\.sc-module-head::after\\s*\\{\\s*display:none/);
  assert.match(css, /\\.sc-collapsing:not\\(\\[open\\]\\)\\s*>\\s*\\.sc-module-head\\s*\\{\\s*border-bottom:0/);
});

test("all primitive families are grouped without specimen cards or per-variant labels", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.doesNotMatch(app, /sc-specimen-label/);
  assert.match(css, /\\.sc-specimen,[\\s\\S]*?display:none!important/);
  assert.match(app, /sc-family-versions/);
  assert.match(app, /sc-family-container/);
});

test("text inputs include left, right and double split icon rails", async () => {
  const app = await read("../app.js");
  assert.match(app, /data-input-split/);
  assert.match(app, /rail\\("search", "start"\\)/);
  assert.match(app, /rail\\("filter", "end"\\)/);
  assert.match(app, /SPLITS\\.map/);
});

test("dropdown options use centered global typography and split icon rails without emoji", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /sc-option-label/);
  assert.match(app, /data-menu-split/);
  assert.match(css, /\\.sc-option-label[\\s\\S]*?justify-content:\\s*center/);
  assert.doesNotMatch(app, /[\\u{1F300}-\\u{1FAFF}]/u);
});

test("chevron animates down 15px then up 15px and rotates at 30 percent of prior speed", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /translate:\\s*0\\s+15px/);
  assert.match(css, /translate:\\s*0\\s+0/);
  assert.match(css, /transition:rotate 450ms ease/);
});
