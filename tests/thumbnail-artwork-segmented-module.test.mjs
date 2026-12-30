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
 assert.ok(app.includes("createDetailedPlaceholder(2, \"sc-thumbnail-module-head-artwork"));
 assert.ok(app.includes("createDetailedPlaceholder(4, \"sc-thumbnail-module-preview-artwork"));
});
test("small thumbnail placeholder retains its original geometry and palette mapping", async () => {
 const art=await read("thumbnail-artwork.js");
 assert.ok(art.includes('circle cx="124" cy="24" r="12"'));
 assert.ok(art.includes('M0 90V68L35 34 61 60 91 25 160 76V90Z'));
 assert.ok(art.includes('M0 90V73L33 49 55 68 91 42 124 68 145 54 160 68V90Z'));
 assert.ok(art.includes('fill="#000" opacity=".78"'));
});
test("detailed large artwork preserves the exact scaled composition in module headers and previews", async () => {
 const art=await read("thumbnail-artwork.js"), container=await read("studio-thumbnail-container.js");
 assert.ok(art.includes('viewBox="0 0 640 360"'));
 assert.ok(art.includes('cx="496" cy="96" r="48"'));
 assert.ok(art.includes('M0 360V272L140 136 244 240 364 100 640 304V360Z'));
 assert.ok(art.includes('M0 360V292L132 196 220 272 364 168 496 272 580 216 640 272V360Z'));
 assert.ok(container.includes('detailedPlaceholder: true'));
 assert.match(container,/detailedPlaceholder && window\.StudioThumbnailArtwork\.createDetailedPlaceholder/);
 assert.ok(container.includes('createPlaceholder(placeholderTone)'));
});

