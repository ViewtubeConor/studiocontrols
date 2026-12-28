import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const railElements = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");

test("slider track fills seventy percent of the center width without reducing its thickness", () => {
  assert.ok(css.includes(".sc-slider-track {\n  position:relative;"));
  assert.ok(css.includes("padding:0;"));
  assert.ok(css.includes(".sc-slider-range {\n  appearance:none;"));
  assert.ok(css.includes("width:var(--sc-slider-track-width);\n  max-width:var(--sc-slider-track-width);"));
  assert.ok(css.includes("--sc-slider-track-width:70%;"));
  assert.ok(css.includes("margin:0 auto;"));
  assert.ok(css.includes("height:var(--sc-slider-track-height);"));
});
test("reset control reuses ViewTube's exact reset classes and Lucide RefreshCw glyph", () => {
  assert.ok(railElements.includes('className="vt-studio-side-counter__reset sc-rail-element sc-rail-element--reset"'));
  assert.ok(railElements.includes('class="vt-studio-side-counter__reset-icon sc-rail-element__reset-icon"'));
  assert.ok(railElements.includes('"M21 3v5h-5"'));
  assert.ok(railElements.includes('"M8 16H3v5"'));
  assert.ok(railElements.includes('"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"'));
  assert.ok(railElements.includes('"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"'));
  assert.ok(app.includes('resetButton.dataset.spin = "true"'));
});
test("reset rail and button remain transparent without a circular fill", () => {
  const railRule = css.match(/\.sc-slider-control\[data-layout="left-reset"\]\s*>\s*\.sc-slider-reset-rail\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(railRule, /background:\s*transparent\s*;/);
  assert.match(railCss, /\.sc-rail-element--reset\s*\{\s*background:transparent;\s*\}/);
  assert.doesNotMatch(railCss.match(/\.sc-rail-element--reset\s*\{[^}]*\}/)?.[0] || "", /border-radius:\s*50%/);
});
