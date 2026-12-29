import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const railSource = await readFile(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railStyles = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");

test("Rail Elements gallery exposes standalone left and right double-chevron actions", () => {
  assert.match(railSource, /"double-chevron-left-rail-action"/);
  assert.match(railSource, /"double-chevron-right-rail-action"/);
  assert.match(railSource, /createDoubleChevronButton\(\{\s*direction,/);
  assert.match(railSource, /label: firstLast \+ " page"/);
});

test("double-chevron actions share canonical chevron rail button and glyph styling", () => {
  assert.match(railStyles, /\.sc-rail-element--double-chevron,\s*\.sc-rail-chevron\s*\{/);
  assert.match(railStyles, /\.sc-double-chevron__glyph,\s*\.sc-rail-chevron--full > svg/);
  assert.match(railStyles, /\.sc-rail-element--double-chevron:active:not\(:disabled\) > svg/);
  assert.doesNotMatch(railStyles, /\.sc-rail-element--double-chevron:active:not\(:disabled\) \{ background:var\(--sc-secondary\); \}/);
});
