import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const railSource = await readFile(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railStyles = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const fillbarSource = await readFile(new URL("../studio-fillbar.js", import.meta.url), "utf8");
const fillbarStyles = await readFile(new URL("../studio-fillbar.css", import.meta.url), "utf8");
const librarySource = await readFile(new URL("../library-groups.js", import.meta.url), "utf8");
const docs = await readFile(new URL("../docs/studio-rail-elements.md", import.meta.url), "utf8");

test("Download Arrow is a reusable button built on the canonical icon-button foundation", () => {
  assert.match(railSource, /function createDownloadButton/);
  assert.match(railSource, /createIconButton\(/);
  assert.match(railSource, /dataset\.railElement\s*=\s*"download"/);
  assert.match(railSource, /createDownloadButton,/);
});

test("Download Arrow reuses the Fill Bar arrow paths and three-position cycle timing", () => {
  assert.match(railSource, /data-download-arrow/);
  assert.match(railSource, /translateY\(-3px\)/);
  assert.match(railStyles, /@keyframes sc-rail-download-arrow-cycle/);
  assert.match(railStyles, /3s linear/);
  assert.match(railStyles, /prefers-reduced-motion:\s*reduce/);
  assert.match(fillbarSource, /M12 15V3/);
  assert.match(railStyles, /translateY\(-3px\)[\s\S]*translateY\(0\)[\s\S]*translateY\(3px\)/);
});

test("Download Arrow is catalogued in Elements subgroup 03 using standard rail specimen metadata", () => {
  assert.match(railSource, /section\.dataset\.subgroup\s*=\s*"03"/);
  assert.match(railSource, /"download-arrow-rail-button"/);
  assert.match(railSource, /createDownloadButton\(/);
  assert.match(railSource, /download-arrow-cycle-3000ms/);
  assert.match(librarySource, /window\.StudioRailElements\?\.mountGallery\?\.\(\)/);
  assert.match(docs, /Download Arrow Rail Button/);
  assert.match(docs, /Rail Elements/);
});
