import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("seven-group registry parses as browser JavaScript", async () => {
  const source = await read("library-groups.js");
  assert.doesNotThrow(() => new vm.Script(source, { filename: "library-groups.js" }));
});

test("library registry defines seven ordered groups and assigns each specimen once", async () => {
  const source = await read("library-groups.js");
  const registry = source.match(/const GROUPS = \[([\s\S]*?)\n  \];/)?.[1];
  assert.ok(registry, "GROUPS registry must be present");

  const groupIds = [...registry.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(groupIds, [
    "buttons",
    "text-fields",
    "modules",
    "controls",
    "dropdowns",
    "tags-badges",
    "compositions"
  ]);

  const quotedValues = [
    ...registry.matchAll(/'([^']+)'/g),
    ...registry.matchAll(/"([^"]+)"/g)
  ].map((match) => match[1]);
  const selectors = quotedValues.filter((value) => value.startsWith("[data-") || value === "#component-grid");

  assert.equal(selectors.length, 26, "all 26 specimen sections must be assigned");
  assert.equal(new Set(selectors).size, selectors.length, "a specimen selector must not be assigned twice");
});

test("the registry loads after every specimen factory script", async () => {
  const html = await read("index.html");
  const componentGrid = html.indexOf('<script defer src="./component-grid.js"></script>');
  const registry = html.indexOf('<script defer src="./library-groups.js"></script>');
  assert.notEqual(componentGrid, -1, "component grid script must be present");
  assert.ok(registry > componentGrid, "grouping must run after component-grid.js");
});

test("group ownership keeps the agreed cross-family specimens in their assigned groups", async () => {
  const source = await read("library-groups.js");
  const controls = source.match(/id: "controls",[\s\S]*?\n    \},/)?.[0] || "";
  const dropdowns = source.match(/id: "dropdowns",[\s\S]*?\n    \},/)?.[0] || "";
  const compositions = source.match(/id: "compositions",[\s\S]*?\n    \}/)?.[0] || "";

  assert.match(controls, /StudioSegmentedControls/);
  assert.match(dropdowns, /StudioVideoCatalogDropdown/);
  assert.match(compositions, /StudioUploadFrame/);
  assert.match(compositions, /#component-grid/);
  assert.match(source, /host\.parentNode\.insertBefore\(compositionGroup, host\.nextSibling\)/,
    "component grid must remain outside #direct-primitives to preserve its event boundary");
});


test("specimen resolution is limited to direct library sections", async () => {
  const source = await read("library-groups.js");
  assert.match(source, /\[\.\.\.host\.children\]\.filter\(\(node\) => node\.matches\(selector\)\)/,
    "nested implementation markers must not be mistaken for top-level specimen sections");
});
