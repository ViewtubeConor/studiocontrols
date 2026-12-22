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
  assert.match(css, /font-size:\s*var\(--sc-textarea-standard-font-size,18px\)/);
  assert.match(css, /-webkit-text-stroke:\s*var\(--sc-textarea-standard-text-stroke,.5px\)/);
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
  assert.match(textareaRule, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(textareaRule, /-webkit-text-stroke:\s*var\(--sc-textarea-standard-text-stroke,.5px\)/);
  assert.match(css, /:root\[data-size="compact"\]\s+\.sc-textarea\s*\{[^}]*font-size:var\(--sc-textarea-compact-font-size,14px\)/s);
});

test("text areas receive the shared stroke, glow and combined focus-mode treatment", async () => {
  const css = await read("../studio-controls.css");
  const start = css.indexOf(':root[data-focus-mode] :is(');
  const end = css.indexOf('/* The editable input face', start);
  const focusContract = css.slice(start, end);
  assert.match(focusContract, /\.sc-textarea-field/);
  assert.match(css, /:root\[data-focus-mode\] \.sc-textarea:focus/);
});

test("all text areas keep the canonical focus outline visible by default with the size-tier radius", async () => {
  const css = await read("../studio-controls.css");
  const rule = css.match(/\.sc-textarea\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(rule, /outline:\s*var\(--sc-focus\) solid var\(--sc-secondary\)/);
  assert.match(rule, /outline-offset:\s*0/);
  assert.match(rule, /border-radius:\s*var\(--sc-radius\)/);
  assert.doesNotMatch(css, /:root\[data-focus-mode\] \.sc-textarea:focus(?:-visible)?\s*\{[^}]*outline:0/i);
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
