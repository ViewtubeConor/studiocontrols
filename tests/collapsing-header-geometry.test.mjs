import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("collapsing module grid row matches the inner header face height", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-collapsing\s*\{[^}]*grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/s);
  assert.match(css, /\.sc-collapsing\[open\]\s*\{\s*grid-template-rows:\s*var\(--sc-rail-size\)\s+1fr\s*;/s);
  assert.match(css, /\.sc-module-head\.sc-split-control\s*\{[^}]*height:\s*var\(--sc-rail-size\)/s);
});

test("collapsed and expanded headers retain the same fixed inner height", async () => {
  const css = await read("../studio-controls.css");
  const closed = css.match(/\.sc-collapsing\s*\{([^}]*)\}/s)?.[1] ?? "";
  const open = css.match(/\.sc-collapsing\[open\]\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(closed, /grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/);
  assert.match(open, /grid-template-rows:\s*var\(--sc-rail-size\)\s+1fr/);
});
