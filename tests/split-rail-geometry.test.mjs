import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("rail face size subtracts both perimeter strokes from the outer tier height", () => {
  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\)\s*-\s*\(var\(--sc-stroke\)\s*\*\s*2\)\)/);
});

test("left, right and double split tracks reserve a square visible rail face plus its divider", () => {
  assert.match(tokens, /--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
  assert.doesNotMatch(css, /--sc-split-rail-track\s*:/, "the split track is owned by tokens.css");
  assert.match(css, /\.sc-split-shell\[data-split="left"\]\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\)\s+minmax\(0,1fr\)/s);
  assert.match(css, /\.sc-split-shell\[data-split="right"\]\s*\{[^}]*grid-template-columns:\s*minmax\(0,1fr\)\s+var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.sc-split-shell\[data-split="double"\]\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\)\s+minmax\(0,1fr\)\s+var\(--sc-split-rail-track\)/s);
});

test("split rail box sizing keeps the visible face square and places one divider inside its track", () => {
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\s*\{[^}]*box-sizing:\s*border-box;[^}]*width:\s*var\(--sc-split-rail-track\);[^}]*height:\s*100%/s);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\[data-rail="start"\]\s*\{[^}]*border-right:\s*var\(--sc-stroke\)\s+solid/s);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\[data-rail="end"\]\s*\{[^}]*border-left:\s*var\(--sc-stroke\)\s+solid/s);
});

test("split rail icons use the shared tier typography size and stroke tokens", () => {
  const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\s*>\s*svg:not\(\.sc-chevron\)\s*\{[^}]*width:\s*min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\);[^}]*height:\s*min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/s);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\s*>\s*svg:not\(\.sc-chevron\)\s*\{[^}]*stroke-width:\s*var\(--sc-icon-stroke\)/s);
  assert.match(railCss, /width:var\(--sc-rail-glyph-size\)/);
  assert.match(railCss, /stroke-width:var\(--sc-rail-chevron-stroke\)/);
});
