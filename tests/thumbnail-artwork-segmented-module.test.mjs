import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("one shared mountain-and-sun artwork factory owns every empty thumbnail", async () => {
  const artwork = await read("thumbnail-artwork.js");
  const index = await read("index.html");
  const container = await read("studio-thumbnail-container.js");
  const calendar = await read("calendar-thumbnail-event-chip.js");
  const vault = await read("vault-studio-components.js");
  assert.ok(index.indexOf("./thumbnail-artwork.js") < index.indexOf("./app.js"));
  assert.ok(artwork.includes("createPlaceholder"));
  assert.ok(artwork.includes("cx=\"124\" cy=\"24\""));
  assert.ok(artwork.includes("mountain"));
  assert.ok(container.includes("StudioThumbnailArtwork.createPlaceholder"));
  assert.ok(calendar.includes("StudioThumbnailArtwork.createPlaceholder"));
  assert.ok(vault.includes("StudioThumbnailArtwork.createPlaceholder"));
});

test("segmented collapsible thumbnail module uses mountain artwork as its 16:9 header", async () => {
  const app = await read("app.js");
  const css = await read("module-controls.css");
  assert.ok(app.includes("StudioSegmentedCollapsibleModule"));
  assert.ok(app.includes("sc-thumbnail-module-head-art"));
  assert.ok(app.includes("thumbnail-header-16:9"));
  assert.ok(css.includes(".sc-thumbnail-module-head"));
  assert.ok(css.includes("aspect-ratio:16 / 9"));
  assert.ok(css.includes(".sc-thumbnail-module-head-art"));
});

test("thumbnail module body previews use the same artwork without text or play overlays", async () => {
  const app = await read("app.js");
  const css = await read("module-controls.css");
  assert.ok(app.includes("sc-thumbnail-module-preview-artwork"));
  assert.doesNotMatch(app, /sc-thumbnail-module-play/);
  assert.doesNotMatch(app, /YOUR THUMBNAIL/);
  assert.ok(css.includes(".sc-thumbnail-module-preview-artwork"));
  assert.ok(css.includes(".sc-thumbnail-module-preview-title"));
  assert.ok(css.includes("display:none"));
});
