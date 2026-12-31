import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("multi-section module follows ViewTube's vertical independently-open accordion composition", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");
  assert.match(app, /const StudioMultiSectionModule =/);
  assert.match(app, /data-vt-library-component="StudioMultiSectionModule"/);
  assert.match(app, /aria-expanded=/);
  assert.match(app, /data-section-index/);
  assert.match(app, /\.sc-ms-header/);
  assert.match(css, /grid-template-rows:0fr/);
  assert.match(css, /grid-template-rows:1fr/);
  assert.match(css, /var\(--sc-height\)/);
  assert.match(css, /var\(--sc-primary\)/);
  assert.match(css, /var\(--sc-secondary\)/);
});

test("panel module uses square global-tier rails and the read-only StudioTextBox", async () => {
  const app = await read("../app.js");
  const css = await read("../module-controls.css");
  const html = await read("../index.html");
  assert.match(app, /const StudioPanelModule =/);
  assert.match(app, /data-vt-library-component="StudioPanelModule"/);
  assert.match(app, /class="sc-text-box"/);
  assert.match(app, /contenteditable="false"/);
  assert.match(css, /grid-template-columns:var\(--sc-split-rail-track\) minmax\(0,1fr\)/);
  assert.match(css, /height:var\(--sc-split-rail-track\)/);
  assert.match(css, /\.sc-panel-rail:last-child\s*\{[^}]*height:var\(--sc-rail-size\)/s);
  assert.doesNotMatch(css, /\.sc-panel-icon/);
  assert.doesNotMatch(css, /\.sc-ms-rail svg/);
  assert.match(css, /var\(--sc-focus-ratio\)/);
  assert.ok(html.includes('href="./module-controls.css"'));
});

test("module designs render once as compositions, not four split-button variants", async () => {
  const app = await read("../app.js");
  assert.match(app, /const compositionNames = new Set\(/);
  for (const name of [
    "StudioMultiSectionModule", "StudioPanelModule", "StudioThumbnailSegmentedModule",
    "StudioThumbnailTextInputHeaderModule", "StudioTopSplitModule", "StudioTopSplitInputModule",
    "StudioTopSplitTextAreaModule", "StudioCollapsingTopSplitModule"
  ]) assert.ok(app.includes(`"${name}"`), "missing composition registration " + name);
  assert.match(app, /const splitCompositionNames = new Set\(/);
  assert.match(app, /splitCompositionNames\.has\(name\)/);
  assert.ok(app.includes('make("double", `input-${index}`)'));
  assert.ok(app.includes('make(`input-${index}`)'));
});


test("collapsing top-split modules preserve all four split layouts alongside a separate disclosure rail", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /const splitRight = split === "right" \|\| split === "double"/);
  assert.match(app, /data-vt-split-right="true"/);
  assert.match(app, /data-chevron-rail="true"/);
  assert.match(css, /data-split="right"\]\[data-end-rail="true"\][\s\S]*?grid-template-columns/);
  assert.match(css, /data-split="double"\]\[data-end-rail="true"\][\s\S]*?grid-template-columns/);
  assert.match(css, /data-vt-split-right/);
  assert.match(css, /data-chevron-rail/);
});


test("panel and multi-section icon rails use global icon sizing without optical offset hacks", async () => {
  const css = await read("../module-body-typography.css");
  assert.match(css, /\.sc-panel-icon svg\s*\{[^}]*width:min\(var\(--sc-icon-size/);
  assert.match(css, /\.sc-ms-rail svg\s*\{[^}]*width:min\(var\(--sc-icon-size/);
  assert.doesNotMatch(css, /\.sc-panel-icon svg\s*\{[^}]*transform:/s);
  assert.doesNotMatch(css, /\.sc-ms-rail svg\s*\{[^}]*transform:/s);
});

test("panel module rails follow the canonical global split-track geometry", async () => {
  const css = await read("../module-controls.css");
  assert.match(css, /\.sc-panel-module\s*\{[^}]*grid-template-columns:var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.sc-panel-rail\s*\{[^}]*height:var\(--sc-split-rail-track\)/s);
});
