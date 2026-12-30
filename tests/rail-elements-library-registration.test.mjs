import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const railSource = await readFile(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const librarySource = await readFile(new URL("../library-groups.js", import.meta.url), "utf8");

test("Rail Elements gallery is registered before the library snapshots its specimens", () => {
  assert.match(railSource, /mountGallery:\s*mountRailElementsGallery/);
  assert.match(librarySource, /window\.StudioRailElements\?\.mountGallery\?\.\(\)/);
  assert.ok(
    librarySource.indexOf("window.StudioRailElements?.mountGallery?.()") <
    librarySource.indexOf('const originalSections = [...host.children]'),
    "gallery registration must run before originalSections is collected"
  );
});

test("the spinning four-arrow button is a specimen in subgroup 03", () => {
  assert.match(railSource, /section\.dataset\.subgroup\s*=\s*"03"/);
  assert.match(railSource, /"toolbox-transform-spin-rail-button"/);
  assert.match(railSource, /spinning:\s*true/);
  assert.match(railSource, /toolbox-spin-fade-loop-1200ms/);
});
