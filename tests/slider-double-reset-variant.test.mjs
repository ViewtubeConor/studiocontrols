import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const input = readFileSync(new URL("../slider-input-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const railElements = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const sliderGeometry = readFileSync(new URL("../slider-geometry.css", import.meta.url), "utf8");

test("double-split reset slider renders reset, up/down rail, track, and value in that order", () => {
  assert.match(app, /\["Slider Split Left Reset",\s*"left-reset"/);
  assert.ok(input.includes('layout: "left-reset"'));
  assert.match(app, /layout === "left-reset"/);
  assert.match(app, /root\.append\(resetRail, makeRail\("start"\), track, readout\)/);
  assert.ok(css.includes('grid-template-columns:var(--sc-split-rail-track) var(--sc-split-rail-track) minmax(0,1fr) var(--sc-split-rail-track)'));
});

test("double-split reset reuses the exact Library X2 RefreshCw icon and animated reset-to-original behavior", () => {
  assert.ok(railElements.includes('className="vt-studio-side-counter__reset sc-rail-element sc-rail-element--reset"'));
  assert.ok(railElements.includes('class="vt-studio-side-counter__reset-icon sc-rail-element__reset-icon"'));
  assert.ok(railElements.includes('setAttribute("data-vt-studio-counter-reset", "true")'));
  assert.ok(railElements.includes('class="lucide lucide-refresh-cw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)"'));
  assert.ok(railElements.includes('"M21 3v5h-5"'));
  assert.ok(railElements.includes('"M8 16H3v5"'));
  assert.ok(railElements.includes('"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"'));
  assert.ok(railElements.includes('"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"'));
  assert.ok(app.includes('Math.acos(1 - 2 * progress)'));
  assert.ok(app.includes('setValue(resetValue, true, true)'));
  assert.ok(css.includes('.vt-studio-side-counter__reset-icon {'));
  assert.ok(railCss.includes('width:min(var(--sc-icon-size,var(--sc-font-size)),90%);'));
  assert.ok(railCss.includes('height:min(var(--sc-icon-size,var(--sc-font-size)),90%);'));
  assert.ok(railCss.includes('stroke-width:var(--sc-icon-stroke);'));
  assert.ok(css.includes('animation:sc-slider-reset-spin 480ms cubic-bezier(.4,0,.2,1);'));
  assert.ok(css.includes('@keyframes sc-slider-reset-spin'));
  assert.ok(css.includes('from { transform:rotate(0deg); }'));
  assert.ok(css.includes('to { transform:rotate(360deg); }'));
  assert.ok(css.includes('prefers-reduced-motion'));
});

test("reset cell has no secondary fill or circular button background", () => {
  const railStart = css.indexOf('.sc-slider-control[data-layout="left-reset"] > .sc-slider-reset-rail');
  const railEnd = css.indexOf('.sc-slider-control[data-layout="left-reset"] .vt-studio-side-counter__reset', railStart);
  const railCss = css.slice(railStart, railEnd);
  assert.match(railCss, /background:\s*transparent/);
  assert.doesNotMatch(railCss, /background:\s*var\(--sc-secondary\)/);
  const buttonStart = css.indexOf('.sc-slider-control[data-layout="left-reset"] .vt-studio-side-counter__reset');
  const buttonEnd = css.indexOf('.vt-studio-side-counter__reset:focus-visible', buttonStart);
  const buttonCss = css.slice(buttonStart, buttonEnd);
  assert.match(buttonCss, /background:\s*transparent/);
  assert.doesNotMatch(buttonCss, /border-radius:\s*50%/);
});

test("reset layout retains shared counter behavior and keeps all other slider layouts intact", () => {
  assert.ok(app.includes('if (layout === "right") root.append(readout, track, makeRail("end"))'));
  assert.ok(app.includes('else if (layout === "left-reset") root.append(resetRail, makeRail("start"), track, readout)'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(app.includes('resetButton.disabled = disabled || current === resetValue'));
  assert.ok(app.includes('resetButton.addEventListener("click"'));
  assert.ok(app.includes('setValue(resetValue, true, true)'));
  assert.ok(css.includes('.sc-slider-control[data-layout="left"]'));
  assert.ok(css.includes('.sc-slider-control[data-layout="right"]'));
});
