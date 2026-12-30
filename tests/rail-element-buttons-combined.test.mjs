import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("StudioRailElements has one owner and is registered as Elements subgroup 03", async () => {
  const app = await read("app.js");
  const groups = await read("library-groups.js");
  const source = await read("studio-rail-elements.js");
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"'));

  assert.doesNotMatch(app, /\["StudioRailElements",\s*"Rail element buttons"/);
  assert.doesNotMatch(app, /data-rail-demo=/);
  assert.match(app, /"StudioSquareIconButtonEffects", "StudioTooltips"/);
  assert.match(elements, /\[data-primitive="StudioRailElements"\]/);
  assert.equal((source.match(/section\.dataset\.railElementsGallery\s*=\s*"true"/g) || []).length, 1);
  assert.match(source, /host\.querySelector\("\[data-rail-elements-gallery\]"\)/);
  assert.match(source, /section\.dataset\.subgroup\s*=\s*"03"/);
  assert.match(source, /section\.dataset\.primitive\s*=\s*"StudioRailElements"/);
});

test("rail gallery includes the four single directions and a combined vertical action", async () => {
  const source = await read("studio-rail-elements.js");
  const singles = source.indexOf('["up", "down", "left", "right"].forEach');
  const vertical = source.indexOf('"vertical-chevron-rail-actions"');
  const doubles = source.indexOf('["left", "right"].forEach', singles);
  assert.ok(singles >= 0 && vertical > singles && doubles > vertical);
  for (const id of [
    "chevron-up-rail-action", "chevron-down-rail-action",
    "chevron-left-rail-action", "chevron-right-rail-action",
    "vertical-chevron-rail-actions", "download-arrow-rail-button",
    "toolbox-transform-toggle-rail-button", "toolbox-transform-spin-rail-button"
  ]) assert.ok(source.includes(id), id);
});

test("download and four-arrow rows are mounted by the canonical rail gallery", async () => {
  const source = await read("studio-rail-elements.js");
  assert.match(source, /addElement\(\s*"download-arrow-rail-button"/);
  assert.match(source, /addElement\(\s*"toolbox-transform-toggle-rail-button"/);
  assert.match(source, /addElement\(\s*"toolbox-transform-spin-rail-button"/);
  assert.match(source, /list\.append\(fragment\);\s*host\.append\(section\)/);
});

test("rail gallery is mounted before library grouping snapshots its specimens", async () => {
  const html = await read("index.html");
  const galleryScript = html.indexOf('src="./studio-rail-elements.js"');
  const appScript = html.indexOf('src="./app.js"');
  const groupsScript = html.indexOf('src="./library-groups.js"');
  assert.ok(galleryScript >= 0 && appScript > galleryScript && groupsScript > appScript);
});

test("rail gallery keeps canonical square border styling without override hacks", async () => {
  const css = await read("studio-rail-elements.css");
  assert.match(css, /\.sc-rail-element-square|\.sc-chevron-button-square/);
  assert.match(css, /border:\s*var\(--sc-stroke\) solid/);
  assert.match(css, /border-radius:\s*var\(--sc-radius\)/);
  assert.doesNotMatch(css, /!important/);
});

test("Rail Elements subgroup restores a complete individual border around every specimen section", async () => {
  const css = await read("studio-rail-elements.css");
  assert.match(css, /\.sc-rail-elements-gallery\s+\.sc-reusable-element\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css, /\.sc-rail-elements-gallery\s+\.sc-reusable-element\s*\{[^}]*padding:\s*var\(--sc-space\)/s);
  assert.match(css, /\.sc-rail-elements-gallery\s+\.sc-reusable-element:last-child\s*\{[^}]*border-bottom:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
});
