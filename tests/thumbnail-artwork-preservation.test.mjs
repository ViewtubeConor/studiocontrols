import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("small thumbnail graphics retain their original independent designs", async () => {
  const container = await read("studio-thumbnail-container.js");
  const calendar = await read("calendar-thumbnail-event-chip.js");
  const calendarCss = await read("calendar-thumbnail-event-chip.css");
  const vault = await read("vault-studio-components.js");
  const vaultCss = await read("vault-studio-components.css");

  assert.match(container, /const PALETTE = Object\.freeze\(/);
  assert.match(container, /circle cx="80" cy="45" r="17" fill="#fff"/);
  assert.match(calendar, /StudioThumbnailContainer\.createPlaceholder\(0\)/);
  assert.match(calendarCss, /\.sc-calendar-thumbnail-event-chip__mountain-art/);
  assert.match(calendarCss, /width:\s*100%/);
  assert.match(vault, /sc-vault-sun/);
  assert.match(vault, /sc-vault-hill/);
  assert.match(vaultCss, /\.sc-vault-hill\s*\{/);
  assert.doesNotMatch(vaultCss, /sc-vault-story-artwork/);
});

test("thumbnail module keeps its original split header and horizontal border", async () => {
  const app = await read("app.js");
  const css = await read("module-controls.css");
  const artworkCss = await read("studio-thumbnail-container.css");

  assert.match(app, /rail\("layout-dashboard","start"\).*THUMBNAIL.*rail\("panel-top","end"\)/s);
  assert.doesNotMatch(app, /sc-thumbnail-module-head-art/);
  assert.match(app, /createDetailed\(4,\s*"sc-thumbnail-module-preview-artwork"\)/);
  assert.doesNotMatch(css, /\.sc-thumbnail-module-head\s*\{/);
  assert.doesNotMatch(css, /\.sc-thumbnail-module-preview\s*\{[^}]*border:\s*0/s);
  assert.match(artworkCss, /\.sc-thumbnail-module-preview-artwork\s*\{/);
});

test("large thumbnail artwork scales the original composition without dark mountain recoloring", async () => {
  const artwork = await read("thumbnail-artwork.js");

  assert.match(artwork, /function createDetailed/);
  assert.match(artwork, /viewBox="0 0 640 360"/);
  assert.match(artwork, /cx="496" cy="96" r="40"/);
  assert.match(artwork, /M0 360 L0 264 L136 152 L248 248 L368 136 L640 320 L640 360 Z/);
  assert.match(artwork, /cx="320" cy="180" r="68"/);
  assert.doesNotMatch(artwork, /fill="#000" opacity=/);
});
