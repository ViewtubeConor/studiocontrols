import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("slider tracks are 30% shorter and use the shared rounded-rectangle radius", () => {
  const rangeStart = css.indexOf(".sc-slider-range {");
  const rangeEnd = css.indexOf(".sc-slider-range:focus-visible", rangeStart);
  const rangeCss = css.slice(rangeStart, rangeEnd > rangeStart ? rangeEnd : rangeStart + 5000);
  assert.match(rangeCss, /width:\s*70%/);
  assert.match(rangeCss, /max-width:\s*70%/);
  assert.match(rangeCss, /margin-inline:\s*auto/);
  assert.match(rangeCss, /border-radius:\s*var\(--sc-radius\)/);
  assert.doesNotMatch(rangeCss, /border-radius:\s*999px/);
});

test("double-split reset slider renders reset, up/down rail, track, and value in that order", () => {
  assert.match(app, /\["Slider Double Split Reset",\s*"double-reset"/);
  assert.match(app, /layout === "double-reset"/);
  assert.match(app, /root\.append\(resetRail, makeRail\("start"\), track, readout\)/);
  assert.match(css, /grid-template-columns:\s*var\(--sc-height\) var\(--sc-height\) minmax\(0,1fr\) var\(--sc-height\)/);
});

test("double-split reset copies ViewTube's transparent refresh reset rail", () => {
  assert.match(app, /className = "sc-slider-reset-button"/);
  assert.match(app, /M3 12a9 9 0 0 1 15\.36-6\.36L21 8/);
  assert.match(app, /data-vt-studio-counter-reset/);
  assert.match(app, /const resetValue = current/);
  assert.match(app, /Math\.acos\(1 - 2 \* progress\)/);
  assert.match(app, /aria-label.*Reset/);
  assert.match(app, /setValue\(resetValue, true, true\)/);
  assert.match(css, /\.sc-slider-reset-button\s*\{[^}]*width:\s*100%[^}]*height:\s*100%[^}]*background:\s*transparent/s);
  assert.match(css, /\.sc-slider-reset-icon\s*\{[^}]*width:\s*50%[^}]*height:\s*50%/s);
  assert.doesNotMatch(css, /\.sc-slider-reset-button\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-slider-reset-icon[\s\S]*?animation/);
  assert.match(css, /@keyframes sc-slider-reset-spin/);
  assert.match(css, /prefers-reduced-motion/);
});

test("slider track and handle retain the reference height and thumb proportions", () => {
  assert.match(css, /--sc-slider-track-height:\s*max\(24px,calc\(var\(--sc-height\)\*\.624\)\)/);
  assert.match(css, /--sc-slider-thumb-width:\s*calc\(var\(--sc-height\)\*\.3333333 \+ 2px\)/);
  assert.match(css, /--sc-slider-thumb-height:\s*calc\(var\(--sc-height\)\*\.6666667 \+ 4px\)/);
});

test("reset layout retains shared counter behavior and keeps all other slider layouts intact", () => {
  assert.ok(app.includes('if (layout === "left") root.append(makeRail("start"), track)'));
  assert.ok(app.includes('else if (layout === "right") root.append(track, makeRail("end"))'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(css.includes('.sc-slider-control[data-layout="double"]'));
});
