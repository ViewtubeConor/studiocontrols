import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioTextArea is a direct primitive with simple, floating and fixed label variants", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTextArea\s*=/);
  assert.match(app, /data-primitive="StudioTextArea"/);
  for (const variant of ["simple", "floating-label", "fixed-label"]) assert.ok(app.includes(variant));
  assert.match(app, /StudioTextArea.*Text area/s);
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

test("text inputs and text areas remain separate primitives", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTextInput =/);
  assert.match(app, /const StudioTextArea =/);
  assert.match(app, /\["StudioTextInput", "Text input", \(_split, id\) => StudioTextInput\(id\)/);
  assert.match(app, /\["StudioTextArea", "Text area", \(_split, id\) => StudioTextArea\(id\)/);
  assert.match(app, /name === "StudioTextInput" \|\| name === "StudioTextArea"/);
});

test("text areas inherit global tier typography instead of fixed text sizing", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-textarea[^{]*\{[^}]*font-size:\s*var\(--sc-font-size\)/s);
  assert.match(css, /\.sc-textarea[^{]*\{[^}]*-webkit-text-stroke:\s*var\(--sc-text-stroke\)/s);
  assert.doesNotMatch(css, /\.sc-textarea\[data-size="(?:supreme|standard|compact|mini)"\]/);
});

test("text area focus participates in all three shared focus modes", async () => {
  const css = await read("../studio-controls.css");
  const focusContract = css.slice(css.indexOf(':root[data-focus-mode] :is('), css.indexOf('/* The editable input face'));
  assert.match(focusContract, /\.sc-textarea-field/);
  assert.match(css, /:root\[data-focus-mode\] \.sc-textarea:focus/);
  assert.match(css, /\.sc-textarea-field:focus-within/);
});
