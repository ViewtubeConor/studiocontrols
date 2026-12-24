import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioTextArea remains a direct primitive with a simple writing surface", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTextArea\s*=/);
  assert.match(app, /data-primitive="StudioTextArea"/);
  assert.match(app, /StudioTextArea.*Text area/s);
});

test("textarea preserves ViewTube writing-surface sizing and multiline behavior", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /rows="4"/);
  assert.match(app, /spellcheck="false"/i);
  assert.match(app, /data-vt-studio-field-kind="textarea"/);
  assert.match(css, /--sc-textarea-min-height:\s*92px/);
  assert.match(tokens, /--sc-textarea-min-height:\s*calc\(var\(--sc-height\)\*2\.090909\)/);
  assert.match(css, /font-size:\s*var\(--sc-textarea-standard-font-size,18px\)/);
  assert.match(css, /font-size:\s*var\(--sc-textarea-font-size\)/);
  assert.match(css, /-webkit-text-stroke:\s*var\(--sc-textarea-text-stroke\)/);

test("text inputs and text areas remain separate primitives", async () => {
  const app = await read("../app.js");
  const inputFactory = app.slice(app.indexOf("const StudioTextInput ="), app.indexOf("const StudioTextArea ="));
  const inputRenderer = app.slice(app.indexOf("const inputField ="), app.indexOf("const StudioTextInput ="));
  assert.match(inputRenderer, /class="sc-input"/);
  assert.match(inputFactory, /inputField\(/);
  assert.doesNotMatch(inputFactory, /<textarea/);
  assert.match(app, /const StudioTextArea =/);
  assert.match(app, /\["StudioTextInput", "Text input", \(_split, id\) => StudioTextInput\(id\)/);
  assert.match(app, /\["StudioTextArea", "Text area", \(_split, id\) => StudioTextArea\(id\)/);
});

test("text areas use their dedicated multiline typography scale", async () => {
  const css = await read("../studio-controls.css");
  const textareaRule = css.match(/\.sc-textarea\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(textareaRule, /font-size:\s*var\(--sc-textarea-standard-font-size,18px\)/);
  assert.match(textareaRule, /font-size:\s*var\(--sc-textarea-font-size\)/);
  assert.match(textareaRule, /-webkit-text-stroke:\s*var\(--sc-textarea-standard-text-stroke,.5px\)/);
  assert.match(css, /:root\[data-size="compact"\]\s+\.sc-textarea\s*\{[^}]*font-size:var\(--sc-textarea-compact-font-size,14px\)/s);
  assert.match(tokens, /--sc-textarea-font-size:\s*clamp\(7px,calc\(var\(--sc-font-size\)\*\.473684\),24\.6px\)/);

test("text areas receive the shared stroke, glow and combined focus-mode treatment", async () => {
  const css = await read("../studio-controls.css");
  const start = css.indexOf(':root[data-focus-mode] :is(');
  const end = css.indexOf('/* The editable input face', start);
  const focusContract = css.slice(start, end);
  assert.match(css, /:root\[data-focus-mode\] \.sc-textarea:focus/);
  assert.match(css, /:root\[data-focus-mode\] :is\(\.sc-tier-scope,\.sc-scope\) \.sc-textarea:focus/);

test("text areas show no focus outline by default and receive it only in focus mode", async () => {
  const css = await read("../studio-controls.css");
  const rule = css.match(/\.sc-textarea\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(rule, /outline:\s*0/);
  assert.match(rule, /outline-offset:\s*0/);
  assert.match(rule, /border-radius:\s*var\(--sc-radius\)/);
  const focusSelector = css.slice(css.indexOf(":root[data-focus-mode] :is("), css.indexOf("):not(.sc-module-head)", css.indexOf(":root[data-focus-mode] :is(")));
  assert.match(focusSelector, /\.sc-textarea/);
  assert.match(focusSelector, /outline:\s*var\(--sc-focus-outline\)/);
  assert.match(focusSelector, /box-shadow:\s*var\(--sc-focus-halo\)/);
  assert.match(css, /\.sc-textarea:focus,\.sc-textarea:focus-visible\s*\{\s*outline:0/);
});


test("top split textarea module uses its entire body interior as the editable textarea", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioTopSplitTextAreaModule\s*=/);
  const factory = app.slice(app.indexOf("const StudioTopSplitTextAreaModule"), app.indexOf("const StudioCollapsingTopSplitModule"));
  assert.match(factory, /<textarea[^>]*class="[^"]*sc-module-body-textarea[^"]*sc-textarea/);
  assert.doesNotMatch(factory, /<div class="sc-module-body"[^>]*>\s*<div|sc-textarea-family|sc-textarea-specimen/);
  assert.match(app, /\["StudioTopSplitTextAreaModule", "Top split module · text area body"/);
});

test("top split module textarea body inherits the complete StudioTextArea default and focus contract", async () => {
  const css = await read("../studio-controls.css");
  const moduleCss = await read("../module-controls.css");
  const rule = moduleCss.match(/\.sc-top-split-textarea-module > \.sc-module-body-textarea\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(rule, /width:\s*100%/);
  assert.match(rule, /min-width:\s*0/);
  assert.match(rule, /box-sizing:\s*border-box/);
  assert.match(rule, /border-radius:\s*0/);
  assert.match(rule, /border:\s*0/);
  assert.match(rule, /box-shadow:\s*inset 0 0 0 var\(--sc-stroke\) var\(--sc-primary\)/);
  assert.match(moduleCss, /\.sc-top-split-textarea-module > \.sc-module-body-textarea:focus/);
  assert.match(moduleCss, /\.sc-top-split-textarea-module > \.sc-module-body-textarea:focus-visible/);
});
