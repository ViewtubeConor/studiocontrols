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


test("every main group uses the full-width StudioInterModule Supreme design", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.match(source, /className = "vt-studio-inter-module sc-library-group sc-library-intermodule"/);
  assert.match(source, /dataset\.vtStudioInterModule = "true"/);
  assert.match(source, /setAttribute\("data-size", "supreme"\)/);
  assert.match(source, /className = "vt-studio-inter-module__head"/);
  assert.match(source, /className = "vt-studio-inter-module__rail"/);
  assert.match(source, /startRail\.dataset\.rail = "start"/);
  assert.match(source, /endRail\.dataset\.rail = "end"/);
  assert.match(source, /className = "vt-studio-inter-module__title"/);
  assert.match(source, /className = "vt-studio-inter-module__body sc-library-intermodule-body"/);
  assert.match(css, /\.vt-studio-inter-module\s*\{[^}]*width:\s*100%/s);
  assert.match(css, /\.vt-studio-inter-module__head\s*\{[^}]*grid-template-columns:\s*var\(--vt-im-rail\) minmax\(0,1fr\) var\(--vt-im-rail\)/s);
  assert.match(source, /resolved\.forEach\(\(group, groupIndex\) =>/);
  assert.match(source, /host\.parentNode\.insertBefore\(compositionGroup, host\.nextSibling\)/);
});

test("every specimen subgroup is nested in a collapsible Standard inner section", async () => {
  const source = await read("library-groups.js");
  assert.match(source, /className = "sc-library-subgroup sc-inner-section"/);
  assert.match(source, /dataset\.vtStudioInnerSection = "true"/);
  assert.match(source, /setAttribute\("data-size", "standard"\)/);
  assert.match(source, /className = "sc-inner-section-head"/);
  assert.match(source, /className = "sc-inner-section-body sc-library-subgroup-body"/);
  assert.match(source, /subgroupBody\.append\(node\)/);
});

test("library intermodules occupy the full available viewport width and retain fixed size tiers", async () => {
  const css = await read("library-groups.css");
  assert.match(css, /\.sc-page\s*\{[^}]*max-width:\s*none/s);
  assert.match(css, /\.vt-studio-inter-module\s*\{[^}]*--vt-im-face:\s*var\(--sc-supreme-height\)/s);
  assert.match(css, /\.sc-library-subgroup\s*\{[^}]*--sc-height:\s*var\(--sc-standard-height\)/s);
});


test("the library does not substitute miniature widget shells for Studio intermodules", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.doesNotMatch(source, /createLibraryX2IntermoduleDesigns/);
  assert.doesNotMatch(source, /Community Post|Comment Responder/);
  assert.doesNotMatch(css, /\.sc-library-x2-intermodule/);
});
