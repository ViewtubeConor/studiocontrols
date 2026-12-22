import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioTextArea is a direct primitive with simple, floating and fixed label variants", async () => {
  const app = await read("../app.js");
  const html = await read("../index.html");
  assert.match(app, /const StudioTextArea\s*=/);
  assert.match(app, /data-primitive="StudioTextArea"/);
  for (const variant of ["simple", "floating-label", "fixed-label"]) assert.ok(app.includes(variant));
  assert.match(app, /StudioTextArea.*Text area/s);
  assert.ok(html.includes("StudioTextArea"));
});

test("textarea preserves ViewTube writing-surface sizing and multiline behavior", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /rows="4"/);
  assert.match(app, /spellcheck="false"/i);
  assert.match(app, /data-vt-studio-field-kind="textarea"/);
  assert.match(css, /--sc-textarea-min-height:\s*92px/);
  assert.match(css, /resize:\s*vertical/);
  assert.match(css, /--sc-textarea-standard-font:\s*18px/);
  assert.match(css, /--sc-textarea-supreme-font:\s*24\.55px/);
  assert.match(css, /--sc-textarea-compact-font:\s*14px/);
  assert.match(css, /--sc-textarea-mini-font:\s*17\.5px/);
});

test("textarea labels use ViewTube field hooks and remain full-width", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /vt-studio-floating-field/);
  assert.match(app, /vt-studio-fixed-label-field/);
  assert.match(css, /\.sc-textarea-field/);
  assert.match(css, /width:\s*100%/);
});
