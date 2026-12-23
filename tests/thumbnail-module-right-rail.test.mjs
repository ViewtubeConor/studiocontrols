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
  assert.match(factory, /data-thumbnail-x-checkbox/);
  assert.match(factory, /data-rail="end"/);
  assert.match(factory, /<button class="sc-rail sc-split-rail sc-binary-choice is-x-checkbox is-color-swap"[^>]*data-thumbnail-x-checkbox[^>]*role="checkbox"[^>]*aria-checked="false"/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\s*\{[^}]*width:var\(--sc-split-rail-track\)[^}]*height:100%/s);
  assert.match(css, /\.sc-split-rail\[data-rail="end"\]\s*\{\s*border-radius:0 calc\(var\(--sc-radius\) - var\(--sc-stroke\)\) calc\(var\(--sc-radius\) - var\(--sc-stroke\)\) 0/);
});

test("thumbnail header X checkbox toggles the shared binary control state without collapsing the module", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");

  assert.match(app, /event\.target\.closest\("\[data-thumbnail-x-checkbox\]"\)/);
  assert.match(app, /thumbnailCheckbox\.classList\.toggle\("is-on", checked\)/);
  assert.match(app, /thumbnailCheckbox\.setAttribute\("aria-checked", String\(checked\)\)/);
  assert.match(app, /thumbnailCheckbox\.dataset\.state = checked \? "on" : "off"/);
  assert.match(app, /event\.stopPropagation\(\)/);
  assert.match(css, /\.sc-thumbnail-module-head \.sc-binary-choice\.is-color-swap:not\(\.is-on\)/);
  assert.doesNotMatch(app, /data-thumbnail-header-saturation|is-saturated|data-saturation/);
});
