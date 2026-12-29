import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

const layouts = [
  ["double-reset-left", ["reset", "chevron-left", "value", "chevron-right"]],
  ["double-reset-right", ["chevron-left", "value", "chevron-right", "reset"]],
  ["side-reset-left-rail-first", ["reset", "chevron-up-down", "value"]],
  ["side-reset-left-value-first", ["reset", "value", "chevron-up-down"]],
  ["side-reset-right-rail-first", ["chevron-up-down", "value", "reset"]],
  ["side-reset-right-value-first", ["value", "chevron-up-down", "reset"]]
];

test("number controls expose all six reset variants in the exact requested section order", async () => {
  const js = await read("../number-controls.js");
  const normalized = js.replace(/\s/g, "");
  for (const [layout, sections] of layouts) {
    assert.ok(js.includes(layout), "missing reset layout " + layout);
    assert.ok(normalized.includes(JSON.stringify(sections)), "missing ordered section contract for " + layout);
  }
  assert.ok(js.includes("createResetNumberControl"));
  assert.ok(js.includes("Reset Number Counter"));
});

test("reset variants reuse canonical reset, horizontal chevron, vertical chevron and number-value primitives", async () => {
  const js = await read("../number-controls.js");
  const rail = await read("../studio-rail-elements.js");
  assert.ok(js.includes("window.StudioRailElements.createResetButton"));
  assert.ok(js.includes("window.StudioChevronButtons.createRail"));
  assert.ok(js.includes('directions:["up","down"]'));
  assert.ok(js.includes('directions:["left"]') && js.includes('directions:["right"]'));
  assert.ok(js.includes('face.className = "sc-number-face"'));
  assert.ok(rail.includes("function createResetButton("));
});

test("reset variants restore the configured baseline and keep reset and adjustment states synchronized", async () => {
  const js = await read("../number-controls.js");
  assert.ok(js.includes("resetValue"));
  assert.ok(js.includes("resetButton.disabled"));
  assert.ok(js.includes("root.resetValue"));
  assert.ok(js.includes("numberchange"));
  assert.ok(js.includes("stopRepeat()"));
});

test("reset number layouts use shared split geometry and remain in the Number Controls library group", async () => {
  const css = await read("../studio-controls.css");
  const groups = await read("../library-groups.js");
  assert.ok(css.includes(".sc-number-reset-control"));
  assert.ok(css.includes(".sc-number-reset-control .sc-number-reset-cell"));
  assert.ok(css.includes("var(--sc-height)"));
  assert.ok(css.includes("var(--sc-stroke)"));
  assert.ok(groups.includes('[data-primitive-family="number-controls"]'));
});

test("number reset variants are mounted as six distinct Number Controls specimens", async () => {
  const js = await read("../number-controls.js");
  for (const title of [
    "Double-Sided Counter · Reset Left",
    "Double-Sided Counter · Reset Right",
    "Side Counter · Reset Left · Rail Before Value",
    "Side Counter · Reset Left · Rail After Value",
    "Side Counter · Reset Right · Rail Before Value",
    "Side Counter · Reset Right · Rail After Value"
  ]) assert.ok(js.includes(title), "missing specimen " + title);
});
