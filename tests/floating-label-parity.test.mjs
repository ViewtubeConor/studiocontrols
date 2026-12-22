import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("raised floating labels terminate on the primary inset stroke with square lower corners", () => {
  assert.match(css, /--sc-floating-label-seam-overlap:\s*1px/);
  assert.match(css, /--sc-floating-label-risen-height:\s*26px/);
  assert.match(css, /top:\s*calc\(var\(--sc-floating-label-stroke\)\s*\+\s*var\(--sc-floating-label-seam-overlap\)\s*-\s*var\(--sc-floating-label-risen-height\)\)/);
  assert.match(css, /border-radius:\s*4\.5px\s+4\.5px\s+0\s+0/);
});

test("floating-label inset alignment follows the field stroke at every global tier", () => {
  assert.match(css, /\.sc-floating-field\s*\{[^}]*--sc-floating-label-stroke:\s*var\(--sc-stroke\)/s);
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    assert.match(css, new RegExp(`\\.sc-floating-field\\[data-size=["']${tier}["']\\][^}]*--sc-floating-label-stroke:\\s*var\\(--sc-stroke\\)`, "s"));
  }
});

test("raised floating labels keep the ViewTube label typography, padding, and stacking", () => {
  assert.match(css, /line-height:\s*18px/);
  assert.match(css, /padding:\s*4px\s+7px/);
  assert.match(css, /z-index:\s*5/);
  assert.match(css, /background:\s*var\(--sc-primary\)/);
  assert.match(css, /font-size:\s*var\(--sc-floating-label-risen-font-size\)/);
});

test("floating-label resting and raised states retain focus and populated-field selectors", () => {
  assert.match(css, /\.sc-floating-field\s*>\s*\.sc-input:focus\s*\+\s*\.vt-studio-floating-field-label/);
  assert.match(css, /\.sc-floating-field\s*>\s*\.sc-input:not\(:placeholder-shown\)\s*\+\s*\.vt-studio-floating-field-label/);
});
