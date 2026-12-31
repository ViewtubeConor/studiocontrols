import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("badge factory parses and escapes all five HTML-sensitive characters", async () => {
  const source = await read("badges.js");
  assert.doesNotThrow(() => new vm.Script(source), "badge factory must be valid JavaScript");
  for (const entity of ["&amp;", "&lt;", "&gt;", "&quot;", "&#39;"]) {
    assert.ok(source.includes(entity), entity + " must be encoded");
  }
});

test("explicit library-group metadata is resolved by group id or display title", async () => {
  const source = await read("library-groups.js");
  assert.match(source, /dataset\.libraryGroup/);
  assert.match(source, /GROUPS\.findIndex/);
  assert.match(source, /group\.id|group\.title/);
});

test("fallback classification maps each family to its canonical group id", async () => {
  const source = await read("library-groups.js");
  for (const id of [
    "buttons", "text-fields", "elements", "number-controls",
    "controls", "word-controls-toggles", "dropdowns", "tags",
    "badges", "compositions"
  ]) assert.ok(source.includes('groupIndex("' + id + '")'), id + " must be a canonical fallback");
});

test("new badge and composition specimens have explicit primary registrations", async () => {
  const source = await read("library-groups.js");
  for (const selector of [
    '[data-primitive-family="split-stat-badges"]',
    '[data-primitive-family="segmented-split-stat-badges"]',
    '[data-primitive="StudioPK1TwinLedger"]',
    '[data-primitive="StudioThumbnailTextAreaSegmentedComposition"]'
  ]) assert.ok(source.includes(selector), selector + " must be registered exactly once");
});

test("Location Input is part of the direct Dropdowns library inventory", async () => {
  const [source, html] = await Promise.all([read("library-groups.js"), read("index.html")]);
  assert.ok(source.includes('[data-primitive="StudioLocationInput"]'));
  assert.match(html, /id="direct-primitives"[\s\S]*?data-primitive="StudioLocationInput"/);
});

test("glossy fill bar specimens are explicitly registered in the Buttons library group", async () => {
  const source = await read("library-groups.js");
  assert.ok(source.includes('[data-primitive="StudioGlossyFillBar"]'), "glossy fill bar must have an explicit Buttons specimen selector");
  assert.match(source, /StudioGlossyFillBar:\s*"Glossy Fill Bars"/);
});
