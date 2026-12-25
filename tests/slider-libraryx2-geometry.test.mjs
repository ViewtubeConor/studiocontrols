import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("slider keeps Library X2 track thickness while shortening its length by thirty percent", () => {
  const control = css.match(/\.sc-slider-control\s*\{([^}]*)\}/)?.[1] ?? "";
  const range = css.match(/\.sc-slider-range\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(control, /--sc-slider-track-height:\s*max\(6px,\s*calc\(var\(--sc-height\)\s*\*\s*\.428571\)\)/);
  assert.match(control, /--sc-slider-track-width:\s*70%/);
  assert.match(range, /width:\s*var\(--sc-slider-track-width\)\s*;/);
  assert.match(range, /max-width:\s*var\(--sc-slider-track-width\)\s*;/);
  assert.match(range, /margin:\s*0\s+auto\s*;/);
});

test("slider thumb is a tall rectangular Library X2 handle, not a square", () => {
  const control = css.match(/\.sc-slider-control\s*\{([^}]*)\}/)?.[1] ?? "";
  const range = css.match(/\.sc-slider-range\s*\{([^}]*)\}/)?.[1] ?? "";
  const thumb = css.match(/\.sc-slider-range::-webkit-slider-thumb\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(control, /--sc-slider-thumb-width:\s*max\(7px,\s*calc\(var\(--sc-rail-size\)\s*\*\s*\.333333\s*\+\s*2px\)\)/);
  assert.match(control, /--sc-slider-thumb-height:\s*max\(12px,\s*calc\(var\(--sc-height\)\s*\*\s*\.666667\s*\+\s*4px\)\)/);
  assert.match(range, /border-radius:\s*var\(--sc-slider-radius\)\s*;/);
  assert.match(thumb, /width:\s*var\(--sc-slider-thumb-width\)\s*;/);
  assert.match(thumb, /height:\s*var\(--sc-slider-thumb-height\)\s*;/);
  assert.match(thumb, /border-radius:\s*calc\(var\(--sc-slider-radius\)\s*\*\s*\.5\)\s*;/);
});

test("slider fill uses full secondary on the left and a fifty-percent secondary/primary mix on the right", () => {
  const range = css.match(/\.sc-slider-range\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(range, /var\(--sc-secondary\)\s+0\s+var\(--sc-slider-pct\)/);
  assert.match(range, /color-mix\(in srgb,var\(--sc-secondary\) 50%,var\(--sc-primary\)\)\s+var\(--sc-slider-pct\)\s+100%/);
});
