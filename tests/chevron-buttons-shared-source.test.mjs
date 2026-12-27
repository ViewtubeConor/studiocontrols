import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Chevron Buttons is an Elements subgroup specimen with vertical and horizontal square rails", async () => {
  const app = await read("../app.js");
  const groups = await read("../library-groups.js");
  const js = await read("../chevron-buttons.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('["StudioChevronButtons", "Chevron buttons"'));
  assert.ok(groups.includes('[data-primitive="StudioChevronButtons"]'));
  assert.ok(js.includes('createRail({ side:"start", directions:["up","down"]'));
  assert.ok(js.includes('createRail({ side:"start", directions:["left","right"]'));
  assert.ok(css.includes(".sc-chevron-button-element"));
  assert.ok(css.includes("aspect-ratio:1 / 1"));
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
  const source = await read("../chevron-buttons.js");
  const css = await read("../studio-controls.css");
  assert.ok(source.includes("data-chevron-pop"));
  assert.ok(source.includes("createRail"));
  assert.ok(css.includes("@keyframes sc-chevron-button-pop"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(css.includes(".sc-chevron-button-element .sc-split-rail"));
});

test("canonical chevron source loads before every control family that imports it", async () => {
  const html = await read("../index.html");
  const canonical = html.indexOf('<script defer src="./chevron-buttons.js"></script>');
  assert.ok(canonical >= 0);
  for (const file of ["word-toggles.js", "number-controls.js", "slider-controls.js"]) {
    assert.ok(canonical < html.indexOf('<script defer src="./' + file + '"></script>'), file + " must load after canonical chevron source");
  }
});
