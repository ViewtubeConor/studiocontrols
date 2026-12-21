import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("rail size subtracts both perimeter strokes from the outer tier height", () => {
  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\)\s*-\s*\(var\(--sc-stroke\)\s*\*\s*2\)\)/);
});

test("left, right, and double split tracks use the square inner rail size", () => {
  assert.match(css, /\.sc-split-shell\[data-split="left"\][^{}]*\{[^}]*grid-template-columns:[^}]*var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-split-shell\[data-split="right"\][^{}]*\{[^}]*grid-template-columns:[^}]*var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-split-shell\[data-split="double"\][^{}]*\{[^}]*grid-template-columns:[^}]*var\(--sc-rail-size\)/);
});

test("split rails use the inner square size and SVGs scale to 65 percent", () => {
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail[^{}]*\{[^}]*width:\s*var\(--sc-rail-size\)/s);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail[^{}]*\{[^}]*height:\s*100%/s);
  assert.match(css, /\.sc-rail\s+\.sc-icon[^{}]*\{[^}]*width:\s*calc\(var\(--sc-rail-size\)\s*\*\s*\.65\)/s);
  assert.match(css, /\.sc-rail\s+\.sc-icon[^{}]*\{[^}]*height:\s*calc\(var\(--sc-rail-size\)\s*\*\s*\.65\)/s);
});
