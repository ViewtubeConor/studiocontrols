import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("calendar chip is registered as an all-eight-tier Element and both variants are shown", async () => {
  const index = await read("index.html");
  const gallery = await read("studio-reusable-elements.js");
  assert.ok(index.includes('href="./calendar-thumbnail-event-chip.css"'));
  assert.ok(index.includes('src="./calendar-thumbnail-event-chip.js"'));
  assert.ok(gallery.includes("StudioCalendarThumbnailEventChip"));
  assert.ok(gallery.includes('textStyle: "catalog-row"'));
  assert.ok(gallery.includes('tierSupport: "all-eight"'));
});

test("mountain artwork is self-contained, scenic, and fills the media split without an icon fallback", async () => {
  const source = await read("calendar-thumbnail-event-chip.js");
  const css = await read("calendar-thumbnail-event-chip.css");
  assert.match(source, /<svg[^>]+viewBox="0 0 160 90"/);
  assert.match(source, /<circle cx="124" cy="24" r="10" fill="#C0F240"/);
  assert.match(source, /M0 90 L0 66 L34 38 L62 62 L92 34 L160 80 L160 90 Z/);
  assert.doesNotMatch(source, /StudioThumbnailContainer\?\.createPlaceholder/);
  assert.doesNotMatch(source, /viewBox="0 0 32 32"/);
  assert.match(css, /\.sc-calendar-thumbnail-event-chip__mountain-art[\s\S]*?width:\s*100%[\s\S]*?height:\s*100%/);
  assert.match(css, /\.sc-calendar-thumbnail-event-chip__media[\s\S]*?overflow:\s*hidden/);
});

test("catalog variant has its own white title-and-badge surface", async () => {
  const source = await read("calendar-thumbnail-event-chip.js");
  const css = await read("calendar-thumbnail-event-chip.css");
  assert.ok(source.includes("badges = []"));
  assert.ok(source.includes("sc-calendar-thumbnail-event-chip__catalog-surface"));
  assert.ok(source.includes("sc-calendar-thumbnail-event-chip__catalog-title"));
  assert.ok(source.includes("sc-calendar-thumbnail-event-chip__catalog-badges"));
  assert.ok(css.includes("background:#fff"));
  assert.ok(css.includes("grid-template-rows:minmax(0,1fr) auto"));
  assert.ok(css.includes("sc-calendar-thumbnail-event-chip__catalog-badge"));
  assert.ok(css.includes("color:#000"));
});

test("catalog row content remains legible within all eight global tiers", async () => {
  const css = await read("calendar-thumbnail-event-chip.css");
  assert.ok(css.includes("var(--sc-height)"));
  assert.ok(css.includes("var(--sc-font-size)"));
  assert.ok(css.includes("var(--sc-stroke)"));
  assert.ok(css.includes("thumbnail-media-16:9"));
  assert.ok(css.includes("clamp("));
  assert.doesNotMatch(css, /height:\s*16px/);
  assert.doesNotMatch(css, /padding:\s*4px 8px/);
});
