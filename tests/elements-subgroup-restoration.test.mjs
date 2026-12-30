import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const railSource = await readFile(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railCss = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");

const galleryStart = railSource.indexOf("function mountRailElementsGallery");
const galleryEnd = railSource.indexOf("window.StudioRailElements =");
const gallery = railSource.slice(galleryStart, galleryEnd);

test("Rail Elements subgroup restores the AM/PM toggle as an individual specimen", () => {
  assert.match(gallery, /addElement\(\s*"ampm-toggle-rail"/);
  assert.match(gallery, /createAmPmToggleRail\(/);
  assert.match(gallery, /AM\/PM Toggle Rail/);
});

test("Rail Elements subgroup keeps the newer download and four-arrow specimens", () => {
  assert.match(gallery, /"download-arrow-rail-button"/);
  assert.match(gallery, /createDownloadButton\(/);
  assert.match(gallery, /"toolbox-transform-toggle-rail-button"/);
  assert.match(gallery, /createToolboxTransformButton\(/);
  assert.match(gallery, /"toolbox-transform-spin-rail-button"/);
  assert.match(gallery, /createToolboxTransformSpinButton\(/);
});

test("Rail Elements subgroup uses complete individual borders for every specimen", () => {
  assert.match(railCss, /\.sc-rail-elements-gallery \.sc-reusable-element\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(railCss, /\.sc-rail-elements-gallery \.sc-reusable-element\s*\{[^}]*padding:\s*var\(--sc-space\)/s);
  assert.match(railCss, /\.sc-rail-elements-gallery \.sc-reusable-element\s*\{[^}]*border-radius:\s*0/s);
});
