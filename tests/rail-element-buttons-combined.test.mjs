import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("StudioRailElements is registered as the combined Elements subgroup 03 specimen", async () => {
  const app = await read("app.js");
  const groups = await read("library-groups.js");
  const source = await read("studio-rail-elements.js");
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"'));

  assert.match(app, /\["StudioRailElements",\s*"Rail element buttons"/);
  assert.match(app, /data-rail-demo=/);
  assert.match(app, /"StudioRailElements", "StudioTooltips"/);
  assert.match(elements, /\[data-primitive="StudioRailElements"\]/);
  assert.match(source, /host\.querySelector\('\[data-primitive="StudioRailElements"\]'\)/);
  assert.match(app, /railElements\.dataset\.subgroup = "03"/);
});

test("combined rail specimen keeps donor square-framed actions and restores AM/PM", async () => {
  const app = await read("app.js");
  for (const demo of [
    "vertical", "left", "right", "double-left", "double-right",
    "icon", "reset", "x", "disclosure", "ampm"
  ]) assert.match(app, new RegExp('data-rail-demo="' + demo + '"'));
  assert.match(app, /createAmPmToggleRail\(/);
  assert.match(app, /data-ampm-demo-value/);
  assert.match(app, /directions = orientation === "vertical" \? \["up","down"\] : \[orientation\]/);
  assert.match(app, /window\.StudioRailElements\.createChevronRail/);
  assert.match(app, /window\.StudioRailElements\.createDoubleChevronRail/);
});

test("combined rail specimen includes the current download and four-arrow designs", async () => {
  const app = await read("app.js");
  assert.match(app, /data-rail-demo="download"/);
  assert.match(app, /createDownloadButton\(/);
  assert.match(app, /data-rail-demo="four-arrow"/);
  assert.match(app, /createToolboxTransformButton\(/);
  assert.match(app, /data-rail-demo="four-arrow-spin"/);
  assert.match(app, /createToolboxTransformSpinButton\(/);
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

test("combined rail specimen frames download, four-arrow and AM/PM in the donor square shells", async () => {
  const css = await read("studio-rail-elements.css");
  assert.match(css, /\.sc-rail-elements-specimen \.sc-rail-element-square > \.sc-rail-element--download/);
  assert.match(css, /\.sc-rail-elements-specimen \.sc-rail-element-square > \.sc-rail-element--toolbox-transform/);
  assert.match(css, /\.sc-rail-element-square > \.sc-ampm-toggle-rail/);
});
