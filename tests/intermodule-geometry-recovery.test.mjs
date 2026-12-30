import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("primary intermodule rails and icons follow the full responsive header height", async () => {
  const css = await read("../library-groups.css");
  assert.match(css, /\.vt-studio-inter-module__head\s*\{[^}]*height:auto[^}]*min-height:var\(--vt-im-face\)[^}]*max-height:none/s);
  assert.match(css, /\.vt-studio-inter-module__rail\s*\{[^}]*align-self:stretch[^}]*height:auto/s);
  assert.match(css, /\.vt-studio-inter-module__rail\s*>\s*svg\s*\{[^}]*--vt-im-icon-size/s);
});

test("subgroup split rails remain square, contained, and use the same header row height", async () => {
  const css = await read("../library-groups.css");
  assert.match(css, /\.sc-library-subgroup\s*>\s*\.sc-inner-section-head\s*\{[^}]*height:auto[^}]*min-height:var\(--sc-standard-height\)[^}]*max-height:none/s);
  assert.match(css, /\.sc-library-subgroup\s*\.sc-inner-section-rail\s*\{[^}]*height:100%[^}]*max-height:none/s);
  assert.match(css, /\.sc-library-subgroup\s*\.sc-inner-section-rail\s*>\s*\.sc-icon\s*\{[^}]*max-width:calc\(var\(--sc-standard-height\)\s*\*\s*\.56\)/s);
});

test("subgroup disclosure keeps a zero-height closed body and a full-height open body", async () => {
  const css = await read("../library-groups.css");
  assert.match(css, /\.sc-library-subgroup\s*\{[^}]*grid-template-rows:minmax\(var\(--sc-standard-height\),auto\)\s+0fr/s);
  assert.match(css, /\.sc-library-subgroup\[open\]\s*\{[^}]*grid-template-rows:minmax\(var\(--sc-standard-height\),auto\)\s+1fr/s);
  assert.match(css, /\.sc-library-subgroup-body\s*\{[^}]*min-height:0[^}]*overflow:hidden/s);
});

test("composition CSS has no dangling selector lists", async () => {
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.doesNotMatch(css, /,\s*\n\s*\}/);
  assert.doesNotMatch(css, /,\s*\n\s*\n\s*\}/);
});
