import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Thumbnail Container exposes 16:9, 1:1 and 9:16 ratios with a 16:9 default", async () => {
  const source = await read("studio-thumbnail-container.js");
  for (const ratio of ['"16:9"', '"1:1"', '"9:16"']) assert.ok(source.includes(ratio));
  assert.match(source, /aspectRatio\s*=\s*"16:9"/);
  assert.ok(source.includes("Unsupported Thumbnail Container aspect ratio"));
});

test("Thumbnail Container keeps the black perimeter, primary inset stroke and secondary outside outline", async () => {
  const css = await read("studio-thumbnail-container.css");
  assert.match(css, /\.sc-thumbnail-container\s*\{/);
  assert.match(css, /border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
  assert.match(css, /outline:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-secondary\)/);
  assert.match(css, /\.sc-thumbnail-container::after\s*\{/);
  assert.match(css, /border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-primary\)/);
  assert.match(css, /object-fit:\s*cover/);
});

test("empty thumbnails use the catalog mountain-and-sun artwork instead of a flat black fill", async () => {
  const source = await read("studio-thumbnail-container.js");
  assert.ok(source.includes("createPlaceholder"));
  assert.match(source, /<circle[^>]+cx=/);
  assert.match(source, /<path[^>]+d=/);
  assert.ok(!source.includes('textContent = "IMAGE"'));
});

test("video catalog and Thumbnail Container share one placeholder artwork source", async () => {
  const index = await read("index.html");
  const catalog = await read("video-catalog.js");
  const source = await read("studio-thumbnail-container.js");
  assert.ok(index.indexOf("studio-thumbnail-container.js") < index.indexOf("video-catalog.js"));
  assert.ok(catalog.includes("StudioThumbnailContainer.createPlaceholder"));
  assert.ok(source.includes("window.StudioThumbnailContainer"));
});

test("Thumbnail Container is registered in the Modules group and removed from Elements", async () => {
  const groups = await read("library-groups.js");
  const elements = await read("studio-reusable-elements.js");
  assert.ok(groups.includes('[data-primitive="StudioThumbnailContainer"]'));
  assert.ok(!groups.includes('[data-primitive="StudioImageDisplay"]'));
  assert.ok(!elements.includes("StudioImageDisplay"));
  assert.ok(!elements.includes("image-display"));
});

test("Thumbnail Container reference documents standalone module ownership and all aspect ratios", async () => {
  const guide = await read("docs/skills/studio-controls-intelligence/references/module-thumbnail-container-system.md");
  for (const ratio of ["16:9", "1:1", "9:16"]) assert.ok(guide.includes(ratio));
  assert.ok(guide.includes("Modules"));
  assert.ok(guide.includes("mountain-and-sun"));
});
