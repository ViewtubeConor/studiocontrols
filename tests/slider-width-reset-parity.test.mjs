import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("slider track fills 95 percent of the center width without reducing its thickness", () => {
  assert.ok(css.includes(".sc-slider-track {\n  position:relative;"));
  assert.ok(css.includes("padding:0;"));
  assert.ok(css.includes(".sc-slider-range {\n  appearance:none;"));
  assert.ok(css.includes("width:95%;\n  max-width:95%;"));
  assert.ok(css.includes("margin:0 auto;"));
  assert.ok(css.includes("height:var(--sc-slider-track-height);"));
});
test("reset control reuses ViewTube's exact reset classes and Lucide RefreshCw glyph", () => {
  assert.ok(app.includes('resetButton.className = "vt-studio-side-counter__reset"'));
  assert.ok(app.includes('class="vt-studio-side-counter__reset-icon"'));
  assert.ok(app.includes('d="M20 7v5h-5"'));
  assert.ok(app.includes('d="M4 17v-5h5"'));
  assert.ok(app.includes('d="M3.51 9a9 9 0 0 1 14.88-3.36L20 7"'));
  assert.ok(app.includes('d="M20.49 15a9 9 0 0 1-14.88 3.36L4 17"'));
  assert.ok(app.includes('resetButton.dataset.spin = "true"'));
});

test("reset rail and button remain transparent without a circular fill", () => {
  const railRule = css.match(/\.sc-slider-control\[data-layout="double-reset"\]\s*>\s*\.sc-slider-reset-rail\s*\{([^}]*)\}/)?.[1] ?? "";
  const buttonRule = css.match(/\.sc-slider-control\[data-layout="double-reset"\]\s+\.vt-studio-side-counter__reset\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(railRule, /background:\s*transparent\s*;/);
  assert.match(buttonRule, /background:\s*transparent\s*;/);
  assert.doesNotMatch(buttonRule, /border-radius:\s*50%/);
});
