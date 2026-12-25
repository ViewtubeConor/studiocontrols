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
  assert.match(css, /grid-template-columns:var\(--sc-height\) minmax\(0,1fr\)/);
  assert.match(css, /aspect-ratio:1\/1/);
  assert.match(css, /var\(--sc-focus-ratio\)/);
  assert.ok(html.includes('href="./module-controls.css"'));
});

test("module designs render once as compositions, not four split-button variants", async () => {
  const app = await read("../app.js");
  assert.match(app, /\["StudioMultiSectionModule", "Multi section module"/);
  assert.match(app, /\["StudioPanelModule", "Panel module"/);
  const start = app.indexOf("const variants = name ===");
  const end = app.indexOf("return", start);
  const variants = app.slice(start, end);
  assert.ok(variants.includes('name === "StudioMultiSectionModule"'));
  assert.ok(variants.includes('name === "StudioPanelModule"'));
  assert.ok(variants.includes("SPLITS.map"), "only non-module controls receive split variants");
});