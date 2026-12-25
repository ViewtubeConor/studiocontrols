import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("split rails and module glyphs preserve consumer icon-size overrides", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-rail-glyph\s*\{[^}]*font-size:var\(--sc-icon-size,\s*var\(--sc-font-size\)\)/s);
  assert.match(css, /\.sc-rail \.sc-icon\s*\{[^}]*width:min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/s);
  assert.match(css, /\.sc-split-shell > \.sc-rail > svg\s*\{[^}]*width:min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/s);
});

test("thumbnail notes and top-split textareas use their own tier-scaled font metrics", async () => {
  const css = await read("../module-controls.css");
  for (const selector of [
    ".sc-thumbnail-module-panel[data-thumbnail-panel=\"notes\"] > .sc-thumbnail-notes.sc-textarea",
    ".sc-top-split-textarea-module > .sc-module-body-textarea"
  ]) {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rule = css.match(new RegExp(escaped + "\\s*\\{([^}]+)\\}"));
    assert.ok(rule, "missing " + selector);
    assert.match(rule[1], /padding:calc\(var\(--sc-textarea-font-size\)\*\.666667\) calc\(var\(--sc-textarea-font-size\)\*\.555556\)/);
  }
});

test("mobile layout does not replace unfocused input tier typography with 16px", async () => {
  const css = await read("../studio-controls.css");
  assert.doesNotMatch(css, /@media\(max-width:700px\)\s*\{\s*\.sc-input\s*\{\s*font-size:16px;/);
  assert.match(css, /\.sc-input:focus[\s\S]*?font-size:16px\s*!important/);
});
