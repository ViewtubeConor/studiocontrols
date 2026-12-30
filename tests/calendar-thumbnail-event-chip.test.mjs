import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("calendar thumbnail event chip is catalogued as an all-eight-tier reusable Element", async () => {
  const index = await read("index.html");
  const gallery = await read("studio-reusable-elements.js");
  const testSource = await read("calendar-thumbnail-event-chip.js");
  assert.ok(index.includes('href="./calendar-thumbnail-event-chip.css"'));
  assert.ok(index.includes('src="./calendar-thumbnail-event-chip.js"'));
  assert.ok(index.indexOf("calendar-thumbnail-event-chip.js") < index.indexOf("studio-reusable-elements.js"));
  assert.ok(gallery.includes("StudioCalendarThumbnailEventChip"));
  assert.ok(gallery.includes('"calendar-thumbnail-event-chip"'));
  assert.ok(gallery.includes('"all-eight"'));
  assert.ok(gallery.includes('"thumbnail-media-16:9"'));
  assert.ok(testSource.includes("thumbnailSrc"));
  assert.ok(testSource.includes("thumbnailAlt"));
  assert.ok(testSource.includes("status"));
});

test("calendar chip uses the original shared mountain artwork for its thumbnail split face", async () => {
  const source = await read("calendar-thumbnail-event-chip.js");
  const artwork = await read("studio-thumbnail-container.js");
  const css = await read("calendar-thumbnail-event-chip.css");
  assert.ok(source.includes("StudioThumbnailContainer?.createPlaceholder"));
  assert.ok(source.includes("sc-calendar-thumbnail-event-chip__mountain-art"));
  assert.ok(artwork.includes("function createPlaceholder"));
  assert.ok(css.includes(".sc-calendar-thumbnail-event-chip__mountain-art"));
  assert.ok(css.includes("width:100%"));
  assert.ok(css.includes("height:100%"));
});

test("catalog-row text variant follows the Video Catalog title and metadata hierarchy", async () => {
  const source = await read("calendar-thumbnail-event-chip.js");
  const css = await read("calendar-thumbnail-event-chip.css");
  const gallery = await read("studio-reusable-elements.js");
  assert.ok(source.includes('textStyle = "default"'));
  assert.ok(source.includes('textStyle === "catalog-row"'));
  assert.ok(source.includes("sc-video-catalog-option__title"));
  assert.ok(source.includes("sc-video-catalog-option__tags"));
  assert.ok(css.includes('data-text-style="catalog-row"'));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size) * .42)"));
  assert.ok(css.includes("font-weight:1000"));
  assert.ok(gallery.includes('textStyle: "catalog-row"'));
});

test("thumbnail event chip inherits global tier geometry and retains the scoped 16:9 media exception", async () => {
  const css = await read("calendar-thumbnail-event-chip.css");
  const gallery = await read("studio-reusable-elements.js");
  assert.ok(css.includes("var(--sc-height)"));
  assert.ok(css.includes("var(--sc-stroke)"));
  assert.ok(css.includes("var(--sc-radius)"));
  assert.ok(css.includes("var(--sc-font-size)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
  assert.ok(css.includes("aspect-ratio:16 / 9"));
  assert.ok(css.includes("height:100%"));
  assert.ok(css.includes("width:calc(var(--sc-height) * 16 / 9)"));
  assert.ok(gallery.includes('geometryException: "thumbnail-media-16:9"'));
  assert.ok(css.includes('data-thumbnail-ratio="16:9"'));
  assert.ok(css.includes("flex:0 0 auto"));
  assert.doesNotMatch(css, /color-mix\([^;]*var\(--sc-primary/);
  assert.doesNotMatch(css, /aspect-ratio:\s*1\s*\/\s*1/);
});
