import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Dropdowns group registers the six named subgroups in the requested order", async () => {
  const groups = await read("../library-groups.js");
  const start = groups.indexOf('id: "dropdowns"');
  const end = groups.indexOf('id: "tags"', start);
  const dropdowns = groups.slice(start, end);
  const expected = [
    '[data-primitive="StudioDropdown"]',
    '[data-primitive-family="spectrum-tag-dropdowns"]',
    '[data-primitive-family="publish-bar"]',
    '[data-primitive-family="playlist-multi-dropdown"]',
    '[data-primitive-family="legend-multi-dropdown"]',
    '.sc-section:has(.sc-video-catalog)'
  ];
  let cursor = 0;
  for (const selector of expected) {
    const at = dropdowns.indexOf(selector, cursor);
    assert.ok(at >= 0, selector + " must be registered in Dropdowns");
    cursor = at + selector.length;
  }
  for (const title of ["Split dropdown", "Spectrum tags", "Publisher bar", "Playlist menu", "Legend multi", "Video catalog"]) {
    assert.ok(groups.includes('"' + title + '"'), "missing subgroup title " + title);
  }
});

test("spectrum, playlist, and legend dropdowns mount as standalone library sections", async () => {
  const spectrum = await read("../spectrum-tag-dropdowns.js");
  const playlist = await read("../playlist-dropdown.js");
  const app = await read("../app.js");
  assert.match(spectrum, /dataset\.primitiveFamily = "spectrum-tag-dropdowns"/);
  assert.match(playlist, /dataset\.primitiveFamily = "playlist-multi-dropdown"/);
  assert.match(app, /dataset\.primitiveFamily = "legend-multi-dropdown"/);
  assert.doesNotMatch(spectrum, /\[data-primitive="StudioDropdown"\] \.sc-family-container/);
  assert.doesNotMatch(playlist, /\[data-primitive="StudioDropdown"\] \.sc-family-container/);
});
