import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("chevron and rail-element buttons share one Elements subgroup", async () => {
  const app = await read("app.js");
  const groups = await read("library-groups.js");
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "modules"'));
  assert.ok(groups.includes('[data-primitive="StudioRailElements"]'));
  assert.doesNotMatch(groups, /StudioChevronButtons/);
  assert.doesNotMatch(elements, /StudioChevronButtons/);
  assert.doesNotMatch(app, /\["StudioChevronButtons", "Chevron buttons"/);
  assert.match(app, /\["StudioRailElements", "Rail element buttons"/);
  for (const demo of ["vertical", "left", "right", "icon", "disclosure", "reset"]) {
    assert.ok(app.includes(`data-rail-demo="${demo}"`) || app.includes(`data-chevron-demo="${demo}"`), demo);
  }
});

test("all six rail-element button specimens share one outer-border square frame", async () => {
  const app = await read("app.js");
  const css = await read("studio-rail-elements.css");
  const specimen = app.slice(app.indexOf('["StudioRailElements"'), app.indexOf('["StudioTooltips"'));
  assert.match(specimen, /sc-rail-element-square|sc-chevron-button-square/);
  assert.equal((specimen.match(/sc-rail-element-square|sc-chevron-button-square/g) || []).length >= 6, true);
  assert.match(css, /\.sc-rail-element-square|\.sc-chevron-button-square/);
  assert.match(css, /border:\s*var\(--sc-stroke\) solid/);
  assert.match(css, /border-radius:\s*var\(--sc-radius\)/);
  assert.doesNotMatch(css, /!important/);
});

test("combined rail-element buttons mount from the canonical StudioRailElements factories", async () => {
  const app = await read("app.js");
  const source = await read("studio-rail-elements.js");
  assert.match(source, /createChevronRail/);
  assert.match(source, /createIconButton/);
  assert.match(source, /createDisclosureButton/);
  assert.match(source, /createResetButton/);
  assert.match(app, /StudioRailElements\.createChevronRail/);
  assert.match(app, /StudioRailElements\.createIconButton/);
  assert.match(app, /StudioRailElements\.createDisclosureButton/);
  assert.match(app, /StudioRailElements\.createResetButton/);
});
