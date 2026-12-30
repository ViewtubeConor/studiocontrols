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
  assert.ok(sliderInput.includes("window.StudioInputPrimitive.create("));
  assert.ok(sliderInput.includes('fieldShell.classList.add("sc-slider-readout", "sc-slider-input__field-shell")'));
  assert.match(source, /element-slider-value-rail"[\s\S]*?value: 100,[\s\S]*?max: 100/);
  assert.match(source, /element-slider-value-input"[\s\S]*?value: 100,[\s\S]*?max: 100/);
});

test("new Elements reuse canonical production factories and exclude complete compositions", async () => {
  const source = await read("studio-reusable-elements.js");
  for (const id of [
    "slider-value-rail",
    "slider-value-input-rail",
    "bar-toggle-cell",
    "word-toggle-label-cell",
    "counter-value-cell",
    "button-text-body",
    "badge-element"
  ]) assert.ok(source.includes(id), "missing standalone element: " + id);
  for (const api of [
    "StudioSlider.create",
    "StudioSliderInput.create",
    "StudioWordToggles.barToggle",
    "StudioWordToggles.labeledDoubleSideToggle",
    "StudioNumberControls.createNumberControl",
    "StudioButton.create",
    "StudioBadges?.splitBadgeMarkup"
  ]) assert.ok(source.includes(api), "element must reuse canonical source: " + api);
  for (const composition of [
    "double-split-icon-rail",
    "slider-track-section",
    "icon-title-module-body",
    "overlay-surface-element",
    "StudioOverlays.createPopover"
  ]) assert.ok(!source.includes(composition), "composition must not appear as an individual Element: " + composition);
  assert.ok(!source.includes("function createStudioSlider"));
  assert.ok(!source.includes("function createChevronRail"));
});

test("canonical rail primitives are catalogued in the dedicated Rail Elements subgroup", async () => {
  const source = await read("studio-rail-elements.js");
  assert.ok(source.includes('section.dataset.primitive = "StudioRailElements"'));
  for (const id of [
    "icon-rail-cell",
    "disclosure-rail-cell",
    "chevron-",
    "disclosure-rail-button",
    "reset-rail-button",
    "icon-rail-button",
    "download-arrow-rail-button",
    "toolbox-transform-toggle-rail-button",
    "toolbox-transform-spin-rail-button"
  ]) assert.ok(source.includes(id), "missing Rail Elements specimen: " + id);
  for (const factory of [
    "iconRailMarkup",
    "disclosureRailMarkup",
    "createChevronRail",
    "createDisclosureButton",
    "createResetButton",
    "createIconButton",
    "createToolboxTransformButton"
  ]) assert.ok(source.includes(factory), "rail specimen must use canonical factory: " + factory);
});

test("complete slider track composition is excluded from the standalone Elements gallery", async () => {
  const source = await read("studio-reusable-elements.js");
  assert.doesNotMatch(source, /Complete Slider Track Section|slider-track-section|sc-slider-track|sc-slider-range/);
});

test("reusable Elements gallery remains full-width and responsive", async () => {
  const css = await read("studio-reusable-elements.css");
  assert.ok(css.includes("width:100%"));
  assert.ok(css.includes("grid-template-columns:minmax(0,1fr)"));
  assert.ok(css.includes("@media (max-width:700px)"));
});
