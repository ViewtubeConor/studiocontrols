import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("slider keeps Library X2 track thickness while shortening only its length", () => {
  const control = css.match(/\.sc-slider-control\s*\{([^}]*)\}/)?.[1] ?? "";
  const range = css.match(/\.sc-slider-range\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(control, /--sc-slider-track-height:\s*max\(6px,\s*calc\(var\(--sc-height\)\s*\*\s*\.428571\)\)/);
  assert.match(range, /width:\s*70%\s*;/);
  assert.match(range, /max-width:\s*70%\s*;/);
  assert.match(range, /margin:\s*0\s+auto\s*;/);
});

test("slider thumb is a tall rectangular Library X2 handle, not a square", () => {
  const control = css.match(/\.sc-slider-control\s*\{([^}]*)\}/)?.[1] ?? "";
  const range = css.match(/\.sc-slider-range\s*\{([^}]*)\}/)?.[1] ?? "";
  const thumb = css.match(/\.sc-slider-range::-webkit-slider-thumb\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(control, /--sc-slider-thumb-width:\s*max\(7px,\s*calc\(var\(--sc-height\)\s*\*\s*\.44\)\)/);
  assert.match(control, /--sc-slider-thumb-height:\s*max\(12px,\s*calc\(var\(--sc-height\)\s*\*\s*\.78\)\)/);
  assert.match(range, /border-radius:\s*var\(--sc-slider-radius\)\s*;/);
  assert.match(thumb, /width:\s*var\(--sc-slider-thumb-width\)\s*;/);
  assert.match(thumb, /height:\s*var\(--sc-slider-thumb-height\)\s*;/);
  assert.match(thumb, /border-radius:\s*calc\(var\(--sc-slider-radius\)\s*\*\s*\.5\)\s*;/);
});

test("slider fill uses the secondary pair and its 50-percent white mix", () => {
  const range = css.match(/\.sc-slider-range\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(range, /var\(--sc-secondary\)\s+0\s+var\(--sc-slider-pct\)/);
  assert.match(range, /color-mix\(in\s+srgb,\s*white\s+50%,\s*var\(--sc-secondary\)\s+50%\)/);
});
