import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("slider track and thumb use the tall rectangular Library X2 geometry", () => {
  const rangeStart = css.indexOf(".sc-slider-range {");
  const rangeEnd = css.indexOf(".sc-slider-range:focus-visible", rangeStart);
  const rangeCss = css.slice(rangeStart, rangeEnd > rangeStart ? rangeEnd : rangeStart + 5000);
  assert.ok(css.includes("--sc-slider-track-height:max(6px,calc(var(--sc-height)*.428571))"));
  assert.ok(css.includes("--sc-slider-thumb-width:max(7px,calc(var(--sc-height)*.44))"));
  assert.ok(css.includes("--sc-slider-thumb-height:max(12px,calc(var(--sc-height)*.78))"));
  assert.ok(rangeCss.includes("transform:translateY(calc(var(--sc-stroke)*-1))"));
  assert.ok(rangeCss.includes("width:95%"));
  assert.ok(rangeCss.includes("max-width:95%"));
  assert.ok(rangeCss.includes("margin:0 auto"));
  assert.ok(rangeCss.includes("border-radius:var(--sc-slider-radius)"));
  assert.ok(rangeCss.includes("linear-gradient(to right,var(--sc-secondary) 0 var(--sc-slider-pct),var(--sc-secondary) var(--sc-slider-pct) 100% var(--sc-slider-pct) 100%)"));
});
test("double-split reset slider renders reset, up/down rail, track, and value in that order", () => {
  assert.match(app, /\["Slider Double Split Reset",\s*"double-reset"/);
  assert.match(app, /layout === "double-reset"/);
  assert.match(app, /root\.append\(resetRail, makeRail\("start"\), track, readout\)/);
  assert.match(css, /grid-template-columns:\s*var\(--sc-height\) var\(--sc-height\) minmax\(0,1fr\) var\(--sc-height\)/);
});

test("double-split reset reuses the exact Library X2 RefreshCw icon and spin treatment", () => {
  assert.match(app, /resetButton\\.className = "vt-studio-side-counter__reset"/);
  assert.match(app, /class="vt-studio-side-counter__reset-icon"/);
  assert.match(app, /data-vt-studio-counter-reset/);
  assert.match(app, /class="lucide lucide-refresh-cw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1\\.9" stroke-linecap="round" stroke-linejoin="round"/);
  assert.match(app, /M20 7v5h-5/);
  assert.match(app, /M4 17v-5h5/);
  assert.match(app, /M3\\.51 9a9 9 0 0 1 14\\.88-3\\.36L20 7/);
  assert.match(app, /M20\\.49 15a9 9 0 0 1-14\\.88 3\\.36L4 17/);
  assert.match(app, /const resetValue = current/);
  assert.match(app, /Math\\.acos\\(1 - 2 \\* progress\\)/);
  assert.match(app, /setValue\\(resetValue, true, true\\)/);
  assert.match(css, /\\.sc-slider-control\\[data-layout="double-reset"\\] \\.vt-studio-side-counter__reset\\s*\\{[^}]*width:\\s*100%[^}]*height:\\s*100%[^}]*background:\\s*transparent/s);
  assert.match(css, /\\.vt-studio-side-counter__reset-icon\\s*\\{[^}]*width:var\\(--sc-split-icon-size,38px\\)/s);
  assert.match(css, /\\.vt-studio-side-counter__reset-icon svg\\s*\\{[^}]*stroke-width:var\\(--sc-split-icon-stroke,1\\.9\\)/s);
  assert.match(css, /\\.vt-studio-side-counter__reset\\[data-spin="true"\\] \\.vt-studio-side-counter__reset-icon/);
  assert.match(css, /animation:sc-slider-reset-spin 480ms cubic-bezier\\(\\.4,0,\\.2,1\\)/);
  assert.match(css, /@keyframes sc-slider-reset-spin/);
  assert.match(css, /prefers-reduced-motion/);
});
test("reset cell has no secondary fill or circular button background", () => {
  const railStart = css.indexOf('.sc-slider-control[data-layout="double-reset"] > .sc-slider-reset-rail');
  const railEnd = css.indexOf('.sc-slider-control[data-layout="double-reset"] .vt-studio-side-counter__reset', railStart);
  const railCss = css.slice(railStart, railEnd);
  assert.match(railCss, /background:\s*transparent/);
  assert.doesNotMatch(railCss, /background:\s*var\(--sc-secondary\)/);
  const buttonStart = css.indexOf('.sc-slider-control[data-layout="double-reset"] .vt-studio-side-counter__reset');
  const buttonEnd = css.indexOf('.vt-studio-side-counter__reset:focus-visible', buttonStart);
  const buttonCss = css.slice(buttonStart, buttonEnd);
  assert.match(buttonCss, /background:\s*transparent/);
  assert.doesNotMatch(buttonCss, /border-radius:\s*50%/);
});

test("reset layout retains shared counter behavior and keeps all other slider layouts intact", () => {
  assert.ok(app.includes('if (layout === "left") root.append(makeRail("start"), track)'));
  assert.ok(app.includes('else if (layout === "right") root.append(track, makeRail("end"))'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(css.includes('.sc-slider-control[data-layout="double"]'));
});
