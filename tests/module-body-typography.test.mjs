import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("module body typography scales from the global tier and is shared by non-panel modules", async () => {
  const html = await read("../index.html");
  const shared = await read("../module-body-typography.css");
  const app = await read("../app.js");
  assert.ok(html.includes('href="./module-body-typography.css"'));
  assert.match(shared, /font-size:max\(9px,calc\(var\(--sc-font-size\)\*\.342105\)\)/);
  assert.match(shared, /font-size:max\(10px,calc\(var\(--sc-font-size\)\*\.394737\)\)/);
  assert.match(shared, /--sc-icon-size/);
  assert.match(shared, /stroke-width:var\(--sc-icon-stroke\)/);
  assert.match(app, /class="sc-module-body-title"/);
  assert.match(app, /class="sc-module-body-subtitle"/);
  assert.match(app, /class="sc-ms-panel-inner"[\s\S]*class="sc-module-body-content"/);
  assert.match(app, /class="sc-panel-content"/);
  assert.doesNotMatch(app.match(/const StudioPanelModule =([\s\S]*?)const designs =/)?.[1] || "", /sc-module-body-title|sc-module-body-subtitle/);
});

test("panel icons use global icon defaults and multi-section rail faces are square", async () => {
  const shared = await read("../module-body-typography.css");
  assert.match(shared, /width:min\(var\(--sc-icon-size, var\(--sc-font-size\)\),90%\)/);
  assert.match(shared, /stroke-width:var\(--sc-icon-stroke\)/);
  assert.match(shared, /transform:translateY\(calc\(var\(--sc-height\)\*-.068182\)\)/);
  assert.match(shared, /height:calc\(var\(--sc-ms-height\) - 2 \* var\(--sc-ms-stroke\)\)/);
  assert.match(shared, /width:calc\(var\(--sc-ms-height\) - var\(--sc-ms-stroke\)\)/);
});


test("panel icons use global icon defaults and multi-section rail faces are square", async () => {
  const shared = await read("../module-body-typography.css");
  assert.match(shared, /width:min\(var\(--sc-font-size\),90%\)/);
  assert.match(shared, /stroke-width:var\(--sc-icon-stroke\)/);
  assert.match(shared, /transform:translateY\(-3px\)/);
  assert.match(shared, /height:calc\(var\(--sc-ms-height\) - 2 \* var\(--sc-ms-stroke\)\)/);
  assert.match(shared, /width:calc\(var\(--sc-ms-height\) - var\(--sc-ms-stroke\)\)/);
});
