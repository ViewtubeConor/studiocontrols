import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Chevron rails remain part of the combined Rail element buttons subgroup", async () => {
  const app = await read("../app.js");
  const groups = await read("../library-groups.js");
  const js = await read("../studio-rail-elements.js");
  const css = await read("../studio-controls.css");
  const railCss = await read("../studio-rail-elements.css");
  const chevronAdapter = await read("../chevron-buttons.js");
  assert.ok(js.includes('section.dataset.primitive = "StudioRailElements"'));
  assert.ok(groups.includes('[data-primitive="StudioRailElements"]'));
  assert.ok(!groups.includes('[data-primitive="StudioChevronButtons"]'));
  assert.ok(js.includes('directions: ["up", "down"]'));
  assert.ok(chevronAdapter.includes("StudioRailElements.createChevronRail"));
  assert.ok(js.includes("function createChevronRail("));
  assert.ok((css + railCss).includes(".sc-chevron-button-square") || (css + railCss).includes(".sc-rail-element-square"));
  assert.ok((css + railCss).includes("aspect-ratio:1 / 1") || (css + railCss).includes("aspect-ratio: 1 / 1"));
  assert.ok((css + railCss).includes('.sc-chevron-button-rail[data-orientation="horizontal"]'));
});

test("word toggles, counters and sliders all import the same canonical chevron rail source", async () => {
  const word = await read("../word-toggles.js");
  const number = await read("../number-controls.js");
  const slider = await read("../slider-controls.js");
  for (const [name, source] of [["word toggles", word], ["number controls", number], ["sliders", slider]]) {
    assert.ok(source.includes("window.StudioChevronButtons.createRail"), name + " must import canonical rail factory");
  }
  assert.ok(!word.includes("function createControlRail("), "word toggles must not keep a private rail builder");
  assert.ok(!number.includes("function createNumberRail("), "counters must not keep a private rail builder");
  assert.ok(!slider.includes("const makeRail = side => {"), "sliders must not keep a private rail builder");
});

test("canonical chevron rails provide shared click-pop animation and reduced-motion support", async () => {
  const source = await read("../studio-rail-elements.js");
  const css = await read("../studio-controls.css");
  const railCss = await read("../studio-rail-elements.css");
  assert.ok(source.includes("chevronPop"));
  assert.ok(source.includes("pointerdown"));
  assert.ok(source.includes("createChevronRail"));
  assert.ok(railCss.includes("@keyframes sc-rail-chevron-pop"));
  assert.ok(css.includes("prefers-reduced-motion") || railCss.includes("prefers-reduced-motion"));
  assert.ok((css + railCss).includes(".sc-chevron-button-square > .sc-chevron-button-rail") || (css + railCss).includes(".sc-rail-element-square > .sc-chevron-button-rail"));
});

test("canonical chevron source loads before every control family that imports it", async () => {
  const html = await read("../index.html");
  const factory = html.indexOf('<script defer src="./studio-rail-elements.js"></script>');
  const canonical = html.indexOf('<script defer src="./chevron-buttons.js"></script>');
  assert.ok(factory >= 0 && canonical > factory);
  for (const file of ["word-toggles.js", "number-controls.js", "slider-controls.js"]) {
    assert.ok(canonical < html.indexOf('<script defer src="./' + file + '"></script>'), file + " must load after canonical chevron source");
  }
});
