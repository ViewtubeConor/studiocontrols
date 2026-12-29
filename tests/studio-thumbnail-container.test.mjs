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

test("Thumbnail Container reuses the exact Container module shell and places media inside it", async () => {
  const source = await read("studio-thumbnail-container.js");
  const css = await read("studio-thumbnail-container.css");
  assert.ok(source.includes('"sc-text-box sc-container sc-thumbnail-container"'));
  assert.match(css, /background:\s*var\(--sc-field-rest\)/);
  assert.match(css, /outline-offset:\s*0/);
  assert.match(css, /border-radius:\s*calc\(var\(--sc-radius\)\s*-\s*var\(--sc-stroke\)\)/);
  assert.match(css, /\.sc-thumbnail-container__media\s*\{[\s\S]*?inset:\s*0/);
});

test("black perimeter and secondary outline are inherited from the canonical Container shell", async () => {
  const source = await read("studio-thumbnail-container.js");
  const containerCss = await read("text-box-controls.css");
  assert.ok(source.includes("sc-text-box sc-container"));
  assert.match(containerCss, /\.sc-text-box\s*\{[\s\S]*?border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
  assert.match(containerCss, /\.sc-text-box\s*\{[\s\S]*?outline:\s*var\(--sc-focus\)\s+solid\s+var\(--sc-secondary\)/);
});

test("primary inset stroke overlays the image inside the black border", async () => {
  const css = await read("studio-thumbnail-container.css");
  assert.match(css, /\.sc-thumbnail-container::after\s*\{/);
  assert.match(css, /inset:\s*0/);
  assert.match(css, /z-index:\s*2/);
  assert.match(css, /border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-primary\)/);
  assert.match(css, /pointer-events:\s*none/);
  assert.match(css, /object-fit:\s*cover/);
});

test("empty thumbnails use the catalog mountain-and-sun artwork instead of a flat black fill", async () => {
  const source = await read("studio-thumbnail-container.js");
  assert.ok(source.includes("createPlaceholder"));
  assert.match(source, /<circle[^>]+cx=/);
  assert.match(source, /<path[^>]+d=/);
  assert.ok(!source.includes('textContent = "IMAGE"'));
});

test("Video Catalog and Thumbnail Container share one placeholder artwork source", async () => {
  const index = await read("index.html");
  const catalog = await read("video-catalog.js");
  assert.ok(index.indexOf('<script defer src="./studio-thumbnail-container.js"') < index.indexOf('<script defer src="./video-catalog.js"'));
  assert.ok(catalog.includes("StudioThumbnailContainer.createPlaceholder"));
});

test("Thumbnail Container is registered in the Modules group and removed from Elements", async () => {
  const groups = await read("library-groups.js");
  const elements = await read("studio-reusable-elements.js");
  assert.ok(groups.includes('[data-primitive="StudioThumbnailContainer"]'));
  assert.ok(!elements.includes("StudioImageDisplay"));
  assert.ok(!elements.includes("image-display"));
});

test("Thumbnail Container reference documents Container-shell inheritance and all aspect ratios", async () => {
  const guide = await read("docs/skills/studio-controls-intelligence/references/module-thumbnail-container-system.md");
  for (const ratio of ["16:9", "1:1", "9:16"]) assert.ok(guide.includes(ratio));
  assert.ok(guide.includes("Modules"));
  assert.ok(guide.includes("mountain-and-sun"));
  assert.ok(guide.includes("sc-text-box sc-container"));
});


test("Thumbnail Container exposes colored and black side-label variants using the shared side-label treatment", async () => {
  const source = await read("studio-thumbnail-container.js");
  const css = await read("studio-thumbnail-container.css");
  assert.match(source, /dataset\.sideLabel/);
  assert.match(source, /createWithSideLabel:\s*createSideLabelVariant/);
  assert.match(source, /sc-side-label-tag/);
  assert.match(source, /colored/);
  assert.match(source, /black/);
  assert.match(css, /sc-thumbnail-container-side-label/);
});

test("Thumbnail Container renders four top-split and four collapsing top-split module compositions", async () => {
  const source = await read("studio-thumbnail-container.js");
  const app = await read("app.js");
  assert.match(app, /window\.StudioModuleCompositions/);
  assert.match(source, /api\?\.topSplit/);
  assert.match(source, /api\?\.collapsingTopSplit/);
  for (const split of ["none", "left", "right", "double"]) {
    assert.ok(source.includes('"'+split+'"'), "missing split variant "+split);
  }
  assert.match(source, /thumbnailTopSplit/);
  assert.match(source, /thumbnailCollapsingTopSplit/);
  assert.match(source, /module\.open = true/);
  assert.match(source, /\.sc-module-body/);
  assert.match(source, /create\(\{ aspectRatio: "16:9"/);
});


test("side-label variants and thumbnail module variants render as independent gallery sections", async () => {
  const source = await read("studio-thumbnail-container.js");
  assert.match(source, /appendSideLabelVariants\(host\)/);
  assert.match(source, /appendThumbnailModuleVariants\(host\)/);
  assert.match(source, /StudioThumbnailSideLabelVariants/);
  assert.match(source, /StudioThumbnailModuleVariants/);
  assert.ok(source.indexOf("appendSideLabelVariants(host)") < source.indexOf("appendThumbnailModuleVariants(host)"));
  assert.doesNotMatch(source, /appendCompositionVariants/);
  const sideRenderer = source.slice(source.indexOf("function appendSideLabelVariants"), source.indexOf("function appendThumbnailModuleVariants"));
  const moduleRenderer = source.slice(source.indexOf("function appendThumbnailModuleVariants"), source.indexOf("const host"));
  assert.doesNotMatch(sideRenderer, /topSplit|collapsingTopSplit|makeModuleSpecimen/);
  assert.doesNotMatch(moduleRenderer, /createSideLabelVariant\(\{ kind, label, placeholderTone: tone \}\), caption/);
});


test("thumbnail module specimens use plain containers without side labels", async () => {
  const source = await read("studio-thumbnail-container.js");
  const moduleRenderer = source.slice(source.indexOf("function makeModuleSpecimen"), source.indexOf("function makeVariantSection"));
  assert.match(moduleRenderer, /const preview = create\(\{ aspectRatio: "16:9"/);
  assert.doesNotMatch(moduleRenderer, /createSideLabelVariant|sc-side-label/);
  const sideRenderer = source.slice(source.indexOf("function appendSideLabelVariants"), source.indexOf("function appendThumbnailModuleVariants"));
  assert.match(sideRenderer, /createSideLabelVariant/);
});


test("thumbnail module specimens use plain containers without side labels", async () => {
  const source = await read("studio-thumbnail-container.js");
  const moduleRenderer = source.slice(source.indexOf("function makeModuleSpecimen"), source.indexOf("function makeVariantSection"));
  assert.match(moduleRenderer, /const preview = create\(\{ aspectRatio: "16:9"/);
  assert.doesNotMatch(moduleRenderer, /createSideLabelVariant|sc-side-label/);
  const sideRenderer = source.slice(source.indexOf("function appendSideLabelVariants"), source.indexOf("function appendThumbnailModuleVariants"));
  assert.match(sideRenderer, /createSideLabelVariant/);
});


test("thumbnail module variants retain text and share one body perimeter border", async () => {
  const source = await read("studio-thumbnail-container.js");
  const css = await read("studio-thumbnail-container.css");
  const appSource = await read("app.js");
  const moduleRenderer = source.slice(source.indexOf("function makeModuleSpecimen"), source.indexOf("function makeVariantSection"));
  assert.match(appSource, /\$\{splitLabel\(\)\}/);
  assert.match(appSource, /MODULE CONTENT/);
  assert.match(appSource, /Supporting content sits in the outer module body/);
  assert.doesNotMatch(moduleRenderer, /querySelectorAll\("\.sc-split-label"\)/);
  assert.match(moduleRenderer, /body\.append\(preview\)/);
  assert.doesNotMatch(moduleRenderer, /body\.replaceChildren\(preview\)/);
  assert.match(css, /\.sc-thumbnail-container-module-variant > \.sc-module > \.sc-module-body\s*\{[^}]*padding:0/);
  assert.match(css, /\.sc-thumbnail-container-module-variant \.sc-module-body > \.sc-module-body-content\s*\{[^}]*padding:var\(--sc-module-body-inset\)/);
  assert.match(css, /\.sc-thumbnail-container-module-variant \.sc-module-body > \.sc-thumbnail-container-module-preview\s*\{[^}]*border:0/);
  assert.match(css, /\.sc-thumbnail-container-module-variant \.sc-module-body > \.sc-thumbnail-container-module-preview\s*\{[^}]*outline:0/);
  assert.match(css, /\.sc-thumbnail-container-module-variant \.sc-module-body > \.sc-thumbnail-container-module-preview\s*\{[^}]*box-shadow:none/);
  assert.match(css, /single shared black border around the body\/thumbnail/);
});
