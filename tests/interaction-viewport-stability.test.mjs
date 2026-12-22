import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
const app = await readFile(new URL("../app.js", import.meta.url), "utf8");

test("the document does not animate the page scroll position during control interaction", () => {
  assert.match(css, /html\s*\{[^}]*scroll-behavior:\s*auto\s*!?important?\s*;?[^}]*\}/s);
  assert.doesNotMatch(css, /html\s*\{[^}]*scroll-behavior:\s*smooth/s);
});

test("mobile text controls use a 16px minimum to prevent iOS focus auto-zoom", () => {
  const mobile = css.match(/@media\s*\(max-width:\s*700px\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(mobile, "mobile breakpoint exists");
  assert.match(mobile[1], /\.sc-input[^}]*font-size:\s*16px/s);
  assert.match(mobile[1], /\.sc-tier\s+select[^}]*font-size:\s*16px/s);
});

test("programmatic focus restoration never scrolls the page", () => {
  assert.doesNotMatch(app, /\?\.focus\(\)/);
  assert.match(app, /focus\(\{\s*preventScroll:\s*true\s*\}\)/);
});
