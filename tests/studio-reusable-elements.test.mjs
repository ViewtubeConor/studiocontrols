import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("reusable element gallery is registered exactly once in the Elements intermodule", async () => {
  const groups = await read("library-groups.js");
  const index = await read("index.html");
  const source = await read("studio-reusable-elements.js");
  assert.equal((groups.match(/StudioReusableElements/g) || []).length, 1);
  assert.match(groups, /id: "elements"[\s\S]*?StudioReusableElements/);
  assert.match(index, /studio-reusable-elements\.css/);
  assert.match(index, /studio-reusable-elements\.js/);
  assert.ok(index.indexOf("studio-reusable-elements.js") < index.indexOf("library-groups.js"));
  assert.match(source, /section\.dataset\.primitive = "StudioReusableElements"/);
});

test("the gallery exposes the requested new elements without recreating existing rail, label or overlay primitives", async () => {
  const source = await read("studio-reusable-elements.js");
  for (const id of [
    "split-icon-rail-cell",
    "double-split-icon-rail",
    "slider-value-rail",
    "slider-value-input-rail",
    "slider-track-section",
    "bar-toggle-cell",
    "word-toggle-label-cell",
    "counter-value-cell",
    "button-text-body",
    "icon-title-module-body",
    "badge-element",
    "overlay-surface-element"
  ]) assert.ok(source.includes(id), "missing element: " + id);
  for (const api of [
    "StudioIcon.rail",
    "StudioSlider.create",
    "StudioSliderInput.create",
    "StudioWordToggles.barToggle",
    "StudioWordToggles.labeledDoubleSideToggle",
    "StudioNumberControls.createNumberControl",
    "StudioButton.create",
    "StudioOverlays.createPopover"
  ]) assert.ok(source.includes(api), "element must reuse canonical source: " + api);
  assert.doesNotMatch(source, /createChevronRail\s*\(/);
  assert.doesNotMatch(source, /function createStudioSlider/);
  assert.match(source, /StudioIcon\?\.markup\?\.\("chart"\)/);
  assert.match(source, /mountCloseableBadges\?\.\(\) \|\| host\.querySelector/);
  assert.match(source, /label\.style\.gridColumn = "1"/);\n  assert.match(source, /face\.style\.gridColumn = "1"/);\n});

test("the complete slider track retains its outer border, primary background, progress fill and white handle", async () => {
  const source = await read("studio-reusable-elements.js");
  const css = await read("studio-controls.css");
  for (const part of ["sc-slider-track", "sc-slider-range", "outer-border", "primary-background", "secondary-progress-and-white-handle"]) {
    assert.ok(source.includes(part), "missing canonical track part: " + part);
  }
  for (const token of ["--sc-slider-pct", "--sc-slider-track-stroke", "--sc-slider-track-height", "--sc-slider-thumb-height"]) {
    assert.ok(css.includes(token), "missing canonical track token: " + token);
  }
  assert.match(css, /\.sc-slider-track\s*\{[^}]*background:var\(--sc-primary\)/s);
  assert.match(css, /\.sc-slider-range\s*\{[^}]*box-shadow:inset 0 0 0 var\(--sc-slider-track-stroke\) var\(--sc-border\)/s);
  assert.match(css, /\.sc-slider-range::-webkit-slider-thumb\s*\{[^}]*background:#fff/s);
});

test("reusable element gallery remains full-width and responsive", async () => {
  const css = await read("studio-reusable-elements.css");
  assert.match(css, /\.sc-reusable-elements\s*\{[^}]*width:\s*100%/s);
  assert.match(css, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(css, /@media\s*\(max-width:\s*700px\)/);
});
