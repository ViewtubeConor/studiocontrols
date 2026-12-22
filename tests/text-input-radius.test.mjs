import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");

test("primary inset strokes follow the inner corner radius on every text-input split", () => {
  const rules = [
    ['none', 'calc(var(--sc-radius) - var(--sc-stroke))'],
    ['left', '0 calc(var(--sc-radius) - var(--sc-stroke)) calc(var(--sc-radius) - var(--sc-stroke)) 0'],
    ['right', 'calc(var(--sc-radius) - var(--sc-stroke)) 0 0 calc(var(--sc-radius) - var(--sc-stroke))'],
    ['double', '0']
  ];

  for (const [split, radius] of rules) {
    const selector = `.sc-input-shell.sc-split-control[data-split="${split}"] .sc-input`;
    const selectorIndex = css.lastIndexOf(selector);
    assert.notEqual(selectorIndex, -1, `missing canonical ${split} input corner rule`);
    const declarationEnd = css.indexOf("}", selectorIndex);
    const declaration = css.slice(selectorIndex, declarationEnd);
    assert.match(declaration, new RegExp(`border-radius:\\s*${radius.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}`));
  }

  const finalInputRule = css.lastIndexOf('.sc-input-shell.sc-split-control[data-split="none"] .sc-input');
  const finalFocusOverride = css.lastIndexOf(':root[data-focus-mode] .sc-input:focus');
  assert.ok(finalInputRule > finalFocusOverride, "canonical input radius rules must come after global focus overrides");
});
