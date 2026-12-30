import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../library-groups.css", import.meta.url), "utf8");

test("primary library group and intermodule headings allow compact two-line titles", () => {
  assert.match(css, /\.vt-studio-inter-module__head[\s\S]*?height:auto/);
  assert.match(css, /\.vt-studio-inter-module__title[\s\S]*?white-space:normal/);
  assert.match(css, /\.sc-library-intermodule-name[\s\S]*?display:-webkit-box/);
  assert.match(css, /\.sc-library-intermodule-name[\s\S]*?-webkit-line-clamp:2/);
  assert.match(css, /\.sc-library-intermodule-name[\s\S]*?overflow-wrap:anywhere/);
});

test("subgroup headings use the same non-clipping two-line title treatment", () => {
  assert.match(css, /\.sc-library-subgroup > \.sc-inner-section-head[\s\S]*?height:auto/);
  assert.match(css, /\.sc-library-subgroup-title[\s\S]*?display:-webkit-box/);
  assert.match(css, /\.sc-library-subgroup-title[\s\S]*?-webkit-line-clamp:2/);
  assert.match(css, /\.sc-library-subgroup-title[\s\S]*?overflow-wrap:anywhere/);
});

test("mobile library headings reduce type size without clipping title text", () => {
  assert.match(css, /@media\(max-width:700px\)[\s\S]*?\.vt-studio-inter-module__title[\s\S]*?font-size/);
  assert.match(css, /@media\(max-width:700px\)[\s\S]*?\.sc-library-subgroup \.sc-inner-section-title[\s\S]*?font-size/);
});
