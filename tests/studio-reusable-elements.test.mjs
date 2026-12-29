import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("reusable Elements gallery is registered in the existing Elements intermodule", async () => {
  const groups = await read("library-groups.js");
  const index = await read("index.html");
  const source = await read("studio-reusable-elements.js");
  const slider = await read("slider-controls.js");
  const sliderInput = await read("slider-input-controls.js");
  assert.ok(groups.includes('id: "elements"'));
  assert.ok(groups.includes('[data-primitive="StudioReusableElements"]'));
  assert.ok(index.includes('href="./studio-reusable-elements.css"'));
  assert.ok(index.includes('src="./studio-reusable-elements.js"'));
  assert.ok(index.indexOf("studio-reusable-elements.js") < index.indexOf("library-groups.js"));
  assert.ok(source.includes('section.dataset.primitive = "StudioReusableElements"'));
  assert.ok(source.includes('row.dataset.elementId = id'));
  assert.ok(slider.includes('readout.dataset.studioElement = "slider-value-readout"'));
  assert.ok(slider.includes('readout.dataset.geometryException = "wide-readout-1-75"'));
  assert.ok(sliderInput.includes('field.dataset.studioElement = "slider-value-input-readout"'));
  assert.ok(sliderInput.includes('field.dataset.geometryException = "wide-readout-1-75"'));
  assert.match(source, /element-slider-value-rail"[\s\S]*?value: 100,[\s\S]*?max: 100/);
  assert.match(source, /element-slider-value-input"[\s\S]*?value: 100,[\s\S]*?max: 100/);
});

test("new Elements reuse the canonical production factories", async () => {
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
  assert.ok(source.includes('StudioIcon?.markup?.("chart")'));
  assert.ok(source.includes("StudioBadges?.splitBadgeMarkup"));
  assert.ok(!source.includes("function createStudioSlider"));
  assert.ok(!source.includes("function createChevronRail"));
});

test("the complete slider track retains its outer border, primary background, progress fill and white handle", async () => {
  const source = await read("studio-reusable-elements.js");
  const css = await read("studio-controls.css");
  for (const part of [
    "sc-slider-track",
    "sc-slider-range",
    "outer-border",
    "primary-background",
    "secondary-progress-and-white-handle"
  ]) assert.ok(source.includes(part), "missing canonical track part: " + part);
  for (const token of [
    "--sc-slider-pct",
    "--sc-slider-track-stroke",
    "--sc-slider-track-height",
    "--sc-slider-thumb-height"
  ]) assert.ok(css.includes(token), "missing canonical track token: " + token);
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(css.includes("box-shadow:inset 0 0 0 var(--sc-slider-track-stroke) var(--sc-border)"));
  assert.ok(css.includes(".sc-slider-range::-webkit-slider-thumb"));
  assert.ok(css.includes("background:#fff"));
});

test("reusable Elements gallery remains full-width and responsive", async () => {
  const css = await read("studio-reusable-elements.css");
  assert.ok(css.includes("width:100%"));
  assert.ok(css.includes("grid-template-columns:minmax(0,1fr)"));
  assert.ok(css.includes("@media (max-width:700px)"));
});
