import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("split rails and module glyphs preserve consumer icon-size overrides", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes("font-size:var(--sc-icon-size, var(--sc-font-size))"));
  assert.ok(css.includes("width:min(var(--sc-icon-size, var(--sc-font-size)),90%)"));
  assert.ok(css.includes("height:min(var(--sc-icon-size, var(--sc-font-size)),90%)"));
});

test("thumbnail notes and top-split textareas use their own tier-scaled font metrics", async () => {
  const css = await read("../module-controls.css");
  const expected = "padding:calc(var(--sc-textarea-font-size)*.666667) calc(var(--sc-textarea-font-size)*.555556)";
  assert.equal(css.split(expected).length - 1, 2);
});

test("mobile layout does not replace unfocused input tier typography with 16px", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(!css.includes("@media(max-width:700px) { .sc-input { font-size:16px; } }"));
  assert.ok(css.includes("font-size:16px !important"));
});
