import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("every library selector is unique and each top-level group is explicitly registered", async () => {
  const source = await read("library-groups.js");
  const registry = source.slice(source.indexOf("const GROUPS = ["), source.indexOf("\n  ];"));
  const ids = [...registry.matchAll(/id:\s*"([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, 12);
  assert.equal(new Set(ids).size, ids.length, "group IDs must be unique");

  const selectors = [...registry.matchAll(/^\s*'([^']+)'|^\s*"(#component-grid)"|^\s*'([^']+)'/gm)]
    .map((match) => match[1] || match[2] || match[3]);
  const counts = new Map();
  selectors.forEach((selector) => counts.set(selector, (counts.get(selector) || 0) + 1));
  assert.deepEqual(
    [...counts].filter(([, count]) => count !== 1),
    [],
    "a specimen selector may belong to only one primary group"
  );
});

test("fixed field-label factory is represented as an individual reusable Element", async () => {
  const reusable = await read("studio-reusable-elements.js");
  const labels = await read("field-labels.js");
  assert.match(labels, /function createFixedLabel\(/);
  assert.match(labels, /StudioFieldLabels\s*=\s*Object\.freeze\(\{\s*createFixedLabel\s*\}\)/);
  assert.match(reusable, /StudioFieldLabels\?\.createFixedLabel/);
  assert.match(reusable, /fixed-field-label/);
});

test("library registry diagnostics identify empty specimens and report the current group count", async () => {
  const registry = await read("library-groups.js");
  assert.match(registry, /eleven primary groups|12 groups/i);
  assert.match(registry, /querySelector\("\.sc-section-head h2"\)|querySelector\('\.sc-section-head h2'\)/);
  assert.match(registry, /empty specimen|empty-specimen/i);
});
