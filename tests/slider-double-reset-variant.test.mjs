import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const slider = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const input = readFileSync(new URL("../slider-input-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("StudioSliderInput renders reset, up/down rail, track and editable value in that order", () => {
  assert.ok(input.includes('heading.textContent = "Slider Input · Reset + Divided Chevrons"'));
  assert.ok(input.includes('layout: "left-reset", resetValue: initialReset'));
  assert.ok(input.includes('id: "studio-slider-input-standard"'));
  assert.match(slider, /else if \(layout === "left-reset"\) root\.append\(resetRail, makeRail\("start"\), track, readout\)/);
  assert.match(css, /\.sc-slider-control\[data-layout="left-reset"\]\s*\{\s*grid-template-columns:var\(--sc-height\) var\(--sc-height\) minmax\(0,1fr\) var\(--sc-height\);/);
});

test("double-split reset reuses the exact Library X2 RefreshCw icon and animated reset-to-original behavior", () => {
  assert.ok(slider.includes('resetButton.className = "vt-studio-side-counter__reset"'));
  assert.ok(slider.includes('class="vt-studio-side-counter__reset-icon"'));
  assert.ok(slider.includes('data-vt-studio-counter-reset'));
  assert.ok(slider.includes('class="lucide lucide-refresh-cw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"'));
  assert.ok(slider.includes('d="M21 3v5h-5"'));
  assert.ok(slider.includes('d="M8 16H3v5"'));
  assert.ok(slider.includes('d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"'));
  assert.ok(slider.includes('d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"'));
  assert.ok(slider.includes("Math.acos(1 - 2 * progress)"));
  assert.ok(slider.includes("setValue(resetValue, true, true)"));
  assert.ok(css.includes(".vt-studio-side-counter__reset-icon {"));
  assert.ok(css.includes("width:min(var(--sc-font-size),90%);"));
  assert.ok(css.includes("height:min(var(--sc-font-size),90%);"));
  assert.ok(css.includes("stroke-width:var(--sc-icon-stroke);"));
  assert.ok(css.includes("animation:sc-slider-reset-spin 480ms cubic-bezier(.4,0,.2,1);"));
  assert.ok(css.includes("@keyframes sc-slider-reset-spin"));
  assert.ok(css.includes("from { transform:rotate(0deg); }"));
  assert.ok(css.includes("to { transform:rotate(360deg); }"));
  assert.ok(css.includes("prefers-reduced-motion"));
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
  assert.ok(slider.includes('if (layout === "right") root.append(readout, track, makeRail("end"));'));
  assert.ok(slider.includes('else if (layout === "left-reset") root.append(resetRail, makeRail("start"), track, readout)'));
  assert.ok(slider.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(slider.includes("button.stopHold = stopHold"));
  assert.ok(css.includes('.sc-slider-control[data-layout="left"]'));
  assert.ok(css.includes('.sc-slider-control[data-layout="right"]'));
});
