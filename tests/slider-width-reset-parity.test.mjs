import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("slider track fills its inset center rail at the Library X2 width", () => {
  const trackStart = css.indexOf("\\n.sc-slider-track {");
  const trackEnd = css.indexOf("\\n.sc-slider-control:focus-within", trackStart);
  const trackRule = css.slice(trackStart, trackEnd);
  const rangeStart = css.indexOf("\\n.sc-slider-range {");
  const rangeEnd = css.indexOf("\\n.sc-slider-range::-webkit-slider-runnable-track", rangeStart);
  const rangeRule = css.slice(rangeStart, rangeEnd);
  assert.match(trackRule, /padding:\\s*0\\s+calc\\(var\\(--sc-height\\)\\s*\\*\\s*\\.18\\)\\s*;/);
  assert.match(rangeRule, /width:\\s*100%\\s*;/);
  assert.match(rangeRule, /max-width:\\s*100%\\s*;/);
  assert.match(rangeRule, /margin:\\s*0\\s*;/);
  assert.doesNotMatch(rangeRule, /width:\\s*70%/);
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

test("reset rail has no decorative circular or secondary-color fill", () => {
  const railRule = css.match(/\\.sc-slider-control\\[data-layout="double-reset"\\] > \\.sc-slider-reset-rail\\s*\\{([^}]*)\\}/)?.[1] ?? "";
  const buttonRule = css.match(/\\.sc-slider-control\\[data-layout="double-reset"\\] \\.vt-studio-side-counter__reset\\s*\\{([^}]*)\\}/)?.[1] ?? "";
  assert.match(railRule, /background:\\s*transparent\\s*;/);
  assert.match(buttonRule, /background:\\s*transparent\\s*;/);
  assert.doesNotMatch(buttonRule, /border-radius:\\s*50%/);
});
