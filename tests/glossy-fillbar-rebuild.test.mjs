import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const renderer = readFileSync(new URL("../studio-fillbar.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-fillbar.css", import.meta.url), "utf8");

test("glossy fill bars mount from the canonical StudioFillBar renderer", () => {
  const start = app.indexOf("const StudioGlossyFillBar");
  const end = app.indexOf("const designs", start);
  const component = app.slice(start, end);
  assert.match(component, /data-glossy-fillbar-host/);
  assert.doesNotMatch(component, /<button class="sc-glossy-fillbar"/);
  assert.doesNotMatch(app, /data-glossy-fillbar(?!-host)/);
});

test("each glossy treatment uses the canonical split-button shell and shared Studio rail", () => {
  assert.match(renderer, /createGlossyControl/);
  assert.match(renderer, /sc-control sc-split-shell sc-split-control sc-button sc-fillbar-control/);
  assert.match(renderer, /data-fillbar-treatment/);
  assert.match(renderer, /sc-rail sc-split-rail sc-rail-element/);
  assert.match(renderer, /sc-slider-readout sc-fillbar-value-rail/);
});

test("glossy fill bars use the source play, pause and replay progress interaction", () => {
  assert.match(renderer, /DURATION_MS\\s*=\\s*3000/);
  assert.match(renderer, /requestAnimationFrame/);
  assert.match(renderer, /cancelAnimationFrame/);
  assert.match(renderer, /dataset\\.animating/);
  assert.match(renderer, /dataset\\.fillbarState/);
  assert.match(renderer, /paused/);
  assert.match(renderer, /done/);
  assert.match(renderer, /aria-valuenow/);
  assert.match(renderer, /data-fillbar-play-icon/);
});

test("the four glossy finishes are treatments of one progress primitive", () => {
  for (const treatment of ["prism", "segmented", "liquid", "sweep"]) {
    assert.match(renderer, new RegExp('"' + treatment + '"'));
    assert.match(css, new RegExp('data-fillbar-treatment="' + treatment + '"'));
  }
  assert.doesNotMatch(css, /\\.sc-glossy-fillbar\\s*\\{/);
});

test("glossy fill track follows source HTML proportions and keeps Studio tier ownership", () => {
  assert.match(css, /\\.sc-fillbar-control\\[data-fillbar-treatment\\][^{]*\\{[^}]*background:\\s*#fff/s);
  assert.match(css, /height:\\s*calc\\(var\\(--sc-height\\)\\s*\\*\\s*\\.454545\\)/);
  assert.match(css, /border:\\s*var\\(--sc-stroke\\)\\s+solid\\s+var\\(--sc-border\\)/);
  assert.match(css, /border-radius:\\s*999px/);
  assert.match(css, /background-color:\\s*var\\(--sc-secondary\\)/);
  assert.doesNotMatch(css, /\\.sc-fillbar-control\\[data-fillbar-treatment\\][^{]*\\{[^}]*height:\\s*\\d+px/s);
  assert.doesNotMatch(css, /\\.sc-fillbar-control\\[data-fillbar-treatment\\][^{]*\\{[^}]*border:\\s*2px solid/s);
});

test("source diagonal stripe motion runs only while the glossy fill is active", () => {
  assert.match(css, /repeating-linear-gradient\\(135deg/);
  assert.match(css, /data-fillbar-state="running"[\\s\\S]*?animation:/);
  assert.match(css, /prefers-reduced-motion/);
});
