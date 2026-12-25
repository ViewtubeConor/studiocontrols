import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioTextBox is a separate read-only display primitive", async () => {
  const app = await read("../app.js");
  const html = await read("../index.html");
  const start = app.indexOf("const StudioTextBox =");
  assert.notEqual(start, -1, "StudioTextBox factory is registered");
  const end = app.indexOf("\nconst ", start + 1);
  const factory = app.slice(start, end === -1 ? undefined : end);
  assert.match(factory, /<div[^>]*class="[^"]*sc-text-box/);
  assert.match(factory, /contenteditable="false"/i);
  assert.match(factory, /aria-readonly="true"/);
  assert.match(factory, /data-vt-studio-text-box="true"/);
  assert.doesNotMatch(factory, /<(?:input|textarea)\b/i);
  assert.match(app, /\["StudioTextBox",\s*"Text box"/);
});

test("StudioTextBox follows ViewTube's read-only multiline display contract", async () => {
  const css = await read("../text-box-controls.css");
  const rule = css.match(/\.sc-text-box\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(rule, /display:\s*block/);
  assert.match(rule, /width:\s*100%/);
  assert.match(rule, /min-height:\s*var\(--sc-textbox-min-height/);
  assert.match(rule, /white-space:\s*pre-wrap/);
  assert.match(rule, /overflow-wrap:\s*anywhere/);
  assert.match(rule, /user-select:\s*text/);
  assert.match(rule, /cursor:\s*text/);
  assert.match(rule, /font-size:\s*var\(--sc-textbox-font-size\)/);
  assert.match(rule, /-webkit-text-stroke:\s*var\(--sc-text-stroke\)/);
  assert.match(rule, /box-shadow:\s*inset 0 0 0 var\(--sc-stroke\) var\(--sc-primary\)/);
  assert.match(css, /--sc-textbox-min-height:\s*calc\(var\(--sc-height\)\*2\.090909\)/);
});

test("StudioTextBox keeps its own black display glyphs and is not editable focus UI", async () => {
  const css = await read("../text-box-controls.css");
  const app = await read("../app.js");
  assert.match(css, /\.sc-text-box\s*\{[^}]*color:\s*#000/s);
  assert.match(css, /\.sc-text-box\s*\{[^}]*-webkit-text-stroke:\s*var\(--sc-text-stroke\) #000/s);
  assert.doesNotMatch(css, /:root\[data-focus-mode\][^{]*\.sc-text-box/);
  assert.match(app, /READ-ONLY TEXT DISPLAY/);
});

test("Library X2 page loads the dedicated StudioTextBox stylesheet", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('href="./text-box-controls.css"'));
});

test("StudioTextBox keeps its focus-colored outline permanently visible with the canonical radius", async () => {
  const css = await read("../text-box-controls.css");
  const rule = css.match(/\.sc-text-box\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(rule, /outline:\s*var\(--sc-focus\) solid var\(--sc-secondary\)/);
  assert.match(rule, /outline-offset:\s*0/);
  assert.match(rule, /border-radius:\s*var\(--sc-radius\)/);
  assert.doesNotMatch(rule, /outline:0 solid transparent/);
});


test("StudioContainer is an empty text-box-surface primitive classified in the module family", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioContainer =");
  assert.notEqual(start, -1, "StudioContainer factory is registered");
  const end = app.indexOf("\nconst ", start + 1);
  const factory = app.slice(start, end === -1 ? undefined : end);
  assert.match(factory, /class="[^"]*sc-text-box[^"]*sc-container/);
  assert.match(factory, /data-vt-library-component="StudioContainer"/);
  assert.match(factory, /data-vt-studio-control-kind="module"/);
  assert.match(factory, /data-vt-studio-control-family="module"/);
  assert.match(factory, /data-family="module"/);
  assert.match(factory, /aria-label="Container"/);
  assert.doesNotMatch(factory, />\s*[^<\s][^<]*</);
  assert.match(app, /\["StudioContainer",\s*"Container"/);
});
