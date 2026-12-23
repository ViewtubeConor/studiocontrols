import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Upload Frame is registered in the direct primitive library and exposes native file selection", async () => {
  const app = await read("../app.js");
  const html = await read("../index.html");
  const css = await read("../upload-frame.css");
  assert.match(app, /const StudioUploadFrame\s*=\s*\(/);
  assert.match(app, /data-vt-library-component="StudioUploadFrame"/);
  assert.match(app, /type="file"/);
  assert.match(app, /data-upload-input/);
  assert.match(app, /StudioUploadFrame.*Upload frame/s);
  assert.match(html, /upload-frame\.css/);
  assert.match(css, /aspect-ratio:\s*16\s*\/\s*9/);
  assert.match(css, /data-mode="image"/);
  assert.match(css, /prefers-reduced-motion/);
});

test("Video Catalog Dropdown is registered with searchable, filterable, sortable video rows", async () => {
  const app = await read("../app.js");
  const html = await read("../index.html");
  const css = await read("../video-catalog-dropdown.css");
  assert.match(app, /const StudioVideoCatalogDropdown\s*=\s*\(/);
  assert.match(app, /data-vt-library-component="StudioVideoCatalogDropdown"/);
  assert.match(app, /data-video-search/);
  assert.match(app, /data-video-format/);
  assert.match(app, /data-video-sort/);
  assert.match(app, /data-video-option/);
  assert.match(app, /StudioVideoCatalogDropdown.*Video catalog dropdown/s);
  assert.match(html, /video-catalog-dropdown\.css/);
  assert.match(css, /grid-template-columns:\\s*1fr\\s+1fr/);
  assert.match(css, /\.sc-video-catalog-option/);
});

test("Upload Frame and Video Catalog use the global pair and size tokens", async () => {
  const app = await read("../app.js");
  const uploadCss = await read("../upload-frame.css");
  const catalogCss = await read("../video-catalog-dropdown.css");
  assert.match(app, /data-size="standard"/);
  assert.match(uploadCss, /var\(--pair-a\)/);
  assert.match(uploadCss, /var\(--pair-b\)/);
  assert.match(catalogCss, /var\(--sc-height\)/);
  assert.match(catalogCss, /var\(--sc-stroke\)/);
});
