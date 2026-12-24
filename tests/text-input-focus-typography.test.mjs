import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("text input focus mode preserves the canonical input typography at every size tier", async () => {
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  const marker = css.indexOf("/* Text input focus mode keeps the canonical single-line input scale.");
  const focusStart = css.indexOf(":root[data-focus-mode] :is(", marker);
  const focusEnd = css.indexOf("/* Textarea focus retains its smaller, dedicated writing-surface scale.", focusStart);
  const inputFocus = css.slice(focusStart, focusEnd);

  assert.match(inputFocus, /font-size:\s*var\(--sc-font-size\)\s*!important/);
  assert.match(inputFocus, /font-weight:\s*var\(--sc-weight\)\s*!important/);
  assert.match(inputFocus, /line-height:\s*var\(--sc-line\)\s*!important/);
  assert.match(tokens, /--sc-standard-font:\s*38px/);
  assert.match(tokens, /--sc-compact-font:\s*24px/);
});

test("textarea typography remains independently owned and is not reused by focused text inputs", async () => {
  const css = await read("../studio-controls.css");
  const marker = css.indexOf("/* Text input focus mode keeps the canonical single-line input scale.");
  const focusStart = css.indexOf(":root[data-focus-mode] :is(", marker);
  const focusEnd = css.indexOf("/* Textarea focus retains its smaller", focusStart);
  const inputFocus = css.slice(focusStart, focusEnd);

  assert.doesNotMatch(inputFocus, /sc-textarea|textarea/);
  assert.match(css, /\.sc-textarea\s*\{[^}]*--sc-textarea-font-size:\s*var\(--sc-textarea-standard-font-size,18px\)/s);
  assert.ok(css.includes('[data-size="compact"] .sc-textarea') && css.includes("--sc-textarea-font-size:var(--sc-textarea-compact-font-size,14px)"));
});
