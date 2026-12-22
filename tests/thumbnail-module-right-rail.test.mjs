import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("thumbnail text-input header uses the top-split input module structure and geometry", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = app.indexOf("const StudioThumbnailSegmentedModule =");
  const end = app.indexOf("const StudioThumbnailTextInputHeaderModule", start);
  const factory = app.slice(start, end);

  assert.match(factory, /inputField\(\x60\$\{id\}-header\x60, "simple", "double"\)/);
  assert.match(factory, /\.replace\("<label class=", "<summary class="\)/);
  assert.match(factory, /sc-input-shell sc-module-head sc-module-head-input sc-thumbnail-module-head/);
  assert.match(factory, /data-thumbnail-header-saturation/);
  assert.match(factory, /data-rail="end"/);
  assert.match(factory, /<button class="sc-rail sc-split-rail sc-thumbnail-header-saturation"[^>]*><\/button>/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\s*\{[^}]*width:var\(--sc-split-rail-track\)[^}]*height:100%/s);
  assert.match(css, /\.sc-split-rail\[data-rail="end"\]\s*\{\s*border-radius:0 calc\(var\(--sc-radius\) - var\(--sc-stroke\)\) calc\(var\(--sc-radius\) - var\(--sc-stroke\)\) 0/);
});

test("thumbnail header saturation control toggles between mixed and fully saturated secondary", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");

  assert.match(app, /const thumbnailSaturation = event\.target\.closest\("\[data-thumbnail-header-saturation\]"\)/);
  assert.match(app, /thumbnailSaturation\.dataset\.saturation = saturated \? "saturated" : "mixed"/);
  assert.match(css, /\.sc-thumbnail-module-head \.sc-thumbnail-header-saturation\s*\{[^}]*background:color-mix\(in srgb,var\(--sc-secondary\) 50%,white\)/s);
  assert.match(css, /\.sc-thumbnail-module-head \.sc-thumbnail-header-saturation\.is-saturated\s*\{\s*background:var\(--sc-secondary\)/);
  assert.doesNotMatch(app, /data-thumbnail-x-checkbox/);
});
