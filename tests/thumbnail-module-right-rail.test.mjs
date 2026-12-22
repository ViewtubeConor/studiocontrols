import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("thumbnail module end checkbox inherits canonical split-right rail geometry", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = app.indexOf("const StudioThumbnailSegmentedModule =");
  const end = app.indexOf("\\nconst StudioThumbnailTextInputHeaderModule", start);
  const factory = app.slice(start, end);
  assert.match(factory, /data-split="double"/);
  assert.match(factory, /class="[^"]*sc-split-rail[^"]*sc-binary-choice[^"]*is-color-swap[^"]*sc-thumbnail-x-checkbox/);
  assert.match(factory, /data-rail="end"/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\s*\{[^}]*width:var\(--sc-split-rail-track\)[^}]*height:100%/s);
  assert.doesNotMatch(css, /\.sc-split-shell\[data-split="double"\]\s*>\s*button\.sc-thumbnail-x-checkbox[^}]*width:/s);
});

test("thumbnail X checkbox uses the half-white color-swap off state and saturated selected state", async () => {
  const css = await read("../module-controls.css");
  const shared = await read("../studio-controls.css");
  assert.match(css, /\.sc-thumbnail-x-checkbox[^}]*background:color-mix\(in srgb,var\(--pair-b,#ff7f6b\) 50%,white\)/s);
  assert.match(shared, /\.sc-binary-choice\.is-color-swap\.is-on[^}]*background:var\(--pair-b,#ff7f6b\)/);
  assert.match(shared, /\.sc-binary-choice\.is-color-swap\.is-on \.sc-binary-mark path\s*\{\s*stroke:var\(--pair-a,#36e0f6\)/);
  assert.doesNotMatch(css, /\.sc-thumbnail-x-checkbox[^}]*background:var\(--sc-secondary\)/s);
});
