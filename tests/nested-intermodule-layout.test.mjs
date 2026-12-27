import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("nested library intermodules reserve the full Standard header height", async () => {
  const css = await read("../studio-controls.css");
  const disclosureRule = css.match(
    /\/\* Shared 220ms ease disclosure motion for nested inner sections\. \*\/([\s\S]*?)(?=\/\* Square icon button primitive)/
  )?.[1] || "";

  assert.match(disclosureRule, /\.sc-inner-section\[data-vt-studio-inner-section="true"\]\s*\{[\s\S]*?grid-template-rows:\s*var\(--sc-height\)\s+0fr;/);
  assert.match(disclosureRule, /\.sc-inner-section\[data-vt-studio-inner-section="true"\]\[open\]\s*\{[\s\S]*?grid-template-rows:\s*var\(--sc-height\)\s+1fr;/);
  assert.doesNotMatch(disclosureRule, /grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/);
});

test("library subgroups keep their own Standard sizing contract", async () => {
  const css = await read("../library-groups.css");
  const subgroup = css.match(/\.sc-library-subgroup\s*\{([\s\S]*?)\n\}/)?.[1] || "";

  assert.match(subgroup, /--sc-height:\s*var\(--sc-standard-height\)/);
  assert.match(subgroup, /--sc-stroke:\s*var\(--sc-standard-stroke\)/);
  assert.match(subgroup, /--sc-inner-section-rail:\s*var\(--sc-standard-height\)/);
});
