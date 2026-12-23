import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../publish-bar.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../publish-bar.js", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const shell = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("publish bar adds no tier values: geometry comes from tokens.css", () => {
  assert.doesNotMatch(css, /--sc-(micro|mini|compact|medium|standard|supreme|macro|titanic)-/);
  assert.doesNotMatch(css, /--sc-(height|stroke|radius|font-size|rail-size|split-rail-track)\s*:/);
  assert.match(tokens, /--sc-split-rail-track:/);
});

test("rails reuse the split-rail track and divider stroke", () => {
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail,\s*\.pb-stack\s*\{[^}]*flex:\s*0 0 var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail\s*\{[^}]*border-right:\s*var\(--sc-stroke\)/s);
  assert.match(css, /\.pb-bar \.pb-stack\s*\{[^}]*border-left:\s*var\(--sc-stroke\)/s);
});

test("trigger text inherits the library face and weight", () => {
  assert.match(js, /class="sc-split-label sc-face pb-face"/);
  assert.match(shell, /\.sc-split-label\s*\{[^}]*font-weight:\s*1000/s);
  assert.doesNotMatch(css, /\.pb-face\s*\{[^}]*font-weight/s);
});

test("chevron steppers are library side-actions with up and down paths", () => {
  assert.match(js, /class="sc-side-action" data-step="1"/);
  assert.match(js, /class="sc-side-action" data-step="-1"/);
  assert.match(js, /m18 15-6-6-6 6/);
  assert.match(js, /m6 9 6 6 6-6/);
});

test("press and hold matches the number-controls delay and repeat", () => {
  assert.match(js, /setTimeout\(repeat, 350\)/);
  assert.match(js, /let delay = 100/);
});

test("no pp- specimen classes, emoji or text-glyph chevrons", () => {
  assert.doesNotMatch(css + js, /\bpp-/);
  assert.doesNotMatch(js, /[\u2713\u2039\u203A]/);
});

test("rail tracks override the library rail-size cap so the face stays square", () => {
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail,\s*\.pb-stack\s*\{[^}]*min-width:\s*var\(--sc-split-rail-track\)[^}]*max-width:\s*var\(--sc-split-rail-track\)/s);
});

test("only the outer rails take the corner radius; interior rails are square", () => {
  assert.match(js, /rail\(CLK, "inner"\)/);
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.match(css, /\.pb-stack\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
});

test("rail icons are not nudged off-centre", () => {
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail \.sc-icon\s*\{[^}]*transform:\s*none/s);
});

test("date face shows month/day numerals only", () => {
  assert.match(js, /const faceText = \(iso\) => `\$\{utc\(iso\)\.getUTCMonth\(\) \+ 1\}\/\$\{utc\(iso\)\.getUTCDate\(\)\}`/);
  assert.match(js, /dateFace\.textContent = faceText\(s\.date\)/);
});

test("hours and minutes are three-per-row grids with no scrolling", () => {
  assert.match(js, /length: 12 \}, \(_, i\) => btn\(`data-h="\$\{i \+ 1\}"`/);
  assert.match(js, /length: 12 \}, \(_, i\) => btn\(`data-m="\$\{i \* 5\}"`/);
  assert.match(css, /\.pb-g3\s*\{[^}]*repeat\(3,minmax\(0,1fr\)\)/s);
  assert.doesNotMatch(css + js, /pb-scroll/);
});

test("quick days are tall with the name above a larger M/D date", () => {
  assert.match(js, /class="pb-q-label"/);
  assert.match(js, /class="pb-q-date"/);
  assert.match(css, /\.pb-quick-option\s*\{[^}]*min-height:calc\(var\(--sc-height\) \* 1\.9\)/s);
  assert.match(css, /\.pb-q-date\s*\{[^}]*font-size:var\(--sc-font-size\)/s);
});

test("month and year header uses the full tier font size", () => {
  assert.match(css, /\.pb-head strong\s*\{[^}]*font:var\(--sc-weight\) var\(--sc-font-size\)\/1/s);
});

test("trigger stays one row: time part hugs content and stacked rows keep a square face", () => {
  assert.match(css, /\.pb \.pb-bar\s*\{[^}]*grid-template-columns:\s*minmax\(max-content,1fr\) max-content/s);
  assert.match(css, /height:calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/);
});
