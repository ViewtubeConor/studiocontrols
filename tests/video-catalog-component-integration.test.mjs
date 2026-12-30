import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Video Catalog trigger thumbnail occupies its full dedicated 16:9 split column", async () => {
  const source = await read("video-catalog.js");
  const css = await read("video-catalog-dropdown.css");
  assert.match(source, /class="sc-video-thumb-rail"[^>]*data-vc-trigger-thumb/);
  assert.doesNotMatch(source, /class="[^"]*sc-video-thumb-rail[^"]*(?:sc-rail|sc-split-rail)/);
  assert.match(css, /--sc-vc-thumb-track:[^;]*16\s*\/\s*9/);
  assert.match(css, /\.sc-video-catalog \.sc-video-trigger\.sc-split-shell\s*\{[\s\S]*?grid-template-columns:\s*var\(--sc-vc-thumb-track\)/);
  assert.match(css, /\.sc-video-catalog \.sc-video-trigger > \.sc-video-thumb-rail\s*\{[\s\S]*?width:\s*var\(--sc-vc-thumb-track\)[\s\S]*?height:\s*100%/);
  assert.ok(source.includes('$("[data-vc-trigger-thumb]").innerHTML = standIn('));
});

test("Video Catalog uses the shared canonical labeled double-side toggle primitive", async () => {
  const source = await read("video-catalog.js");
  assert.match(source, /StudioWordToggles\.labeledDoubleSideToggle\(/);
  assert.match(source, /left:\s*\{[\s\S]*?options:\s*FORMATS[\s\S]*?value:\s*FORMATS\[0\]/);
  assert.match(source, /right:\s*\{[\s\S]*?options:\s*SORTS[\s\S]*?value:\s*SORTS\[0\]/);
  assert.match(source, /addEventListener\(["']wordchange["']/);
  assert.doesNotMatch(source, /const\s+(?:glyph|sideToggle|labeledFilterToggle)\s*=/);
});

test("Video Catalog imports the primitive dependencies once and before its own module", async () => {
  const index = await read("index.html");
  const wordToggles = index.indexOf('<script defer src="./word-toggles.js">');
  const thumbnail = index.indexOf('<script defer src="./studio-thumbnail-container.js">');
  const catalog = index.indexOf('<script defer src="./video-catalog.js">');
  assert.ok(wordToggles >= 0 && wordToggles < catalog);
  assert.ok(thumbnail >= 0 && thumbnail < catalog);
  assert.equal(index.match(/<script defer src="\.\/studio-thumbnail-container\.js">/g)?.length, 1);
});

test("Video Catalog filmstrip displays five 16:9 thumbnail slots from the shared strip element", async () => {
  const source = await read("video-catalog.js");
  const css = await read("video-catalog-dropdown.css");
  const strip = await read("studio-scroll-strip.js");
  const stripCss = await read("studio-scroll-strip.css");
  assert.doesNotMatch(source, /MAX_PINS/);
  assert.ok(source.includes("StudioScrollStrip"));
  assert.ok(source.includes("VISIBLE_PIN_SLOTS - pinned.length"));
  assert.ok(strip.includes("const VISIBLE_SLOTS = 5;"));
  assert.ok(css.includes("--sc-vc-per: 5;"));
  assert.ok(stripCss.includes("--sc-scroll-strip-per: 5;"));
  assert.ok(stripCss.includes("flex: 0 0 calc((100% - (var(--sc-scroll-strip-per) - 1) * var(--sc-scroll-strip-gap)) / var(--sc-scroll-strip-per));"));
  assert.ok(stripCss.includes("aspect-ratio: 16 / 9;"));
});


test("Video Catalog trigger separates the thumbnail and fits complete titles in up to four rows", async () => {
  const source = await read("video-catalog.js");
  const css = await read("video-catalog-dropdown.css");
  assert.match(css, /sc-video-thumb-rail[\s\S]*?border-right:\s*var\(--sc-vc-divider-width\)/);
  assert.match(css, /\.sc-video-trigger-title[\s\S]*?white-space:\s*normal/);
  assert.match(css, /max-height:\s*100%/);
  assert.match(css, /text-overflow:\s*clip/);
  assert.doesNotMatch(css, /\.sc-video-trigger-title[^}]*text-overflow:\s*ellipsis/);
  assert.match(source, /function measureTitle\(\)[\s\S]*?--sc-vc-title-scale/);
  assert.match(source, /range\.getClientRects\(\)\.length/);
  assert.match(source, /lineCount\(\) > 4/);
  assert.match(source, /measureTitle\(\)[\s\S]*?clientHeight/);
});
