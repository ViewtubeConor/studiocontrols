import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");

test("mobile page canvas explicitly occupies the available viewport width", () => {
  const page = css.match(/\.sc-page\s*\{([^}]+)\}/);
  assert.ok(page, "page wrapper rule exists");
  assert.match(page[1], /width:\s*100%/);
  assert.match(page[1], /min-width:\s*0/);
});

test("segmented examples collapse to one full-width column on mobile", () => {
  const mobile = css.match(/@media\s*\(max-width:\s*700px\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(mobile, "mobile breakpoint exists");
  assert.match(mobile[1], /\.sc-segmented-examples\s*\{[^}]*grid-template-columns:\s*(?:1fr|minmax\(0,1fr\))/s);
  assert.match(mobile[1], /\.sc-segmented-examples\s*\{[^}]*gap:\s*8px/s);
});
