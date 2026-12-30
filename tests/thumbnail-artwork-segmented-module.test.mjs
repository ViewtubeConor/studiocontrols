import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (p) => readFile(new URL("../" + p, import.meta.url), "utf8");
test("one shared mountain-and-sun graphic powers every thumbnail placeholder", async () => {
 const art=await read("thumbnail-artwork.js"), index=await read("index.html");
 const container=await read("studio-thumbnail-container.js"), calendar=await read("calendar-thumbnail-event-chip.js");
 const vault=await read("vault-studio-components.js");
 assert.ok(index.indexOf("thumbnail-artwork.js") < index.indexOf("app.js"));
 assert.ok(art.includes('cx="124" cy="24"'));
 assert.ok(container.includes("StudioThumbnailArtwork.createPlaceholder"));
 assert.ok(calendar.includes("StudioThumbnailArtwork.createPlaceholder"));
 assert.ok(vault.includes("StudioThumbnailArtwork.createPlaceholder"));
});
test("thumbnail composition is a segmented collapsible module with a 16:9 mountain header", async () => {
 const app=await read("app.js"), css=await read("module-controls.css");
 assert.ok(app.includes("StudioSegmentedCollapsibleModule"));
 assert.ok(app.includes("sc-thumbnail-module-head-art"));
 assert.ok(app.includes('data-thumbnail-header-ratio="16:9"'));
 assert.ok(css.includes(".sc-thumbnail-module-head"));
 assert.ok(css.includes("aspect-ratio:16 / 9"));
 assert.ok(css.includes(".sc-thumbnail-module-preview-artwork"));
 assert.doesNotMatch(app,/YOUR THUMBNAIL|sc-thumbnail-module-play/);
});
test("shared thumbnail artwork matches the Thumbnail Strip silhouette and contains no playback overlay", async () => {
 const art=await read("thumbnail-artwork.js");
 assert.ok(art.includes('cx="124" cy="24" r="10"'));
 assert.ok(art.includes('M0 90V66L34 38 62 62 92 34 160 80V90Z'));
 assert.doesNotMatch(art, /<circle[^>]+r="17"|play|triangle|<path[^>]+75 37 L90 45/);
 assert.doesNotMatch(art, /opacity="\.78"/);
});
