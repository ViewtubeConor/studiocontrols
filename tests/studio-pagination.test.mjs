import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../studio-pagination.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-pagination.css", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const referenceIndex = readFileSync(new URL("../reference-html/README.md", import.meta.url), "utf8");

function api() {
  const sandbox = { document: { readyState: "loading", addEventListener() {}, querySelector() { return null; } } };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(source, sandbox);
  return sandbox.StudioPagination;
}

test("page window normalizes zero, invalid and out-of-range inputs", () => {
  const p = api();
  assert.deepEqual(Array.from(p.pageItems(0, 1)), []);
  assert.deepEqual(Array.from(p.pageItems(5, 0)), []);
  assert.deepEqual(Array.from(p.pageItems(-3, 9)), [1, 2, 3, 4, "…", 9]);
  assert.deepEqual(Array.from(p.pageItems(99, 5)), [1, 2, 3, 4, 5]);
  assert.deepEqual(Array.from(p.pageItems(2.8, 5)), [1, 2, 3, 4, 5]);
  assert.deepEqual(Array.from(p.pageItems(NaN, 5)), [1, 2, 3, 4, 5]);
});

test("compact totals show every page without ellipses", () => {
  const p = api();
  assert.deepEqual(Array.from(p.pageItems(3, 7)), [1, 2, 3, 4, 5, 6, 7]);
});

test("beginning, middle and end windows preserve endpoints without adjacent ellipses", () => {
  const p = api();
  assert.deepEqual(Array.from(p.pageItems(2, 99)), [1, 2, 3, 4, "…", 99]);
  assert.deepEqual(Array.from(p.pageItems(50, 99)), [1, "…", 49, 50, 51, "…", 99]);
  assert.deepEqual(Array.from(p.pageItems(98, 99)), [1, "…", 96, 97, 98, 99]);
  for (const page of [1, 2, 4, 5, 20, 50, 95, 98, 99]) {
    const items = Array.from(p.pageItems(page, 99));
    const numbers = items.filter(Number.isInteger);
    assert.equal(new Set(numbers).size, numbers.length);
    assert.equal(numbers[0], 1);
    assert.equal(numbers.at(-1), 99);
    assert.ok(!items.some((x, i) => x === "…" && items[i + 1] === "…"));
  }
});

test("pagination composition exposes a native accessible single-row segmented control", () => {
  assert.match(source, /createElement\("nav"\)/);
  assert.match(source, /aria-label/);
  assert.match(source, /aria-current/);
  assert.match(source, /First page/);
  assert.match(source, /Previous page/);
  assert.match(source, /Next page/);
  assert.match(source, /Last page/);
  assert.match(source, /pagechange/);
  assert.match(source, /createDoubleChevronButton/);
  assert.match(source, /createChevronRail/);
  assert.match(source, /pointercancel/);
  assert.match(source, /lostpointercapture/);
});

test("Pagination is registered once in Buttons and loaded after its rail donors", () => {
  assert.match(groups, /id: "buttons"[\s\S]*?StudioPagination/);
  assert.match(groups, /specimenTitles:\s*{\s*StudioPagination:\s*"Pagination"\s*}/);
  assert.ok(index.indexOf("./studio-rail-elements.js") < index.indexOf("./studio-pagination.js"));
  assert.ok(index.indexOf("./segmented-controls.js") < index.indexOf("./studio-pagination.js"));
  assert.ok(index.includes("./studio-pagination.css"));
  assert.ok(index.includes("./studio-pagination.js"));
});

test("Pagination CSS inherits global typography and tier geometry without local font sizing", () => {
  assert.match(css, /font-size:\s*var\(--sc-font-size\)/);
  assert.match(css, /height:\s*var\(--sc-rail-size\)/);
  assert.match(css, /background:\s*var\(--sc-secondary\)/);
  assert.match(css, /white-space:\s*nowrap/);
  assert.match(css, /overflow-x:\s*auto/);
  assert.doesNotMatch(css, /font-size:\s*\d+(?:px|rem)/);
});

test("numbered page sections expand to fit every digit while navigation rails stay square", () => {
  const pageRule = css.match(/\.sc-pagination__page\s*\{([^}]*)\}/s)?.[1] || "";
  assert.match(pageRule, /width:\s*auto/);
  assert.match(pageRule, /min-width:\s*var\(--sc-rail-size\)/);
  assert.match(pageRule, /padding-inline:\s*[^;]+/);
  assert.match(pageRule, /white-space:\s*nowrap/);
  assert.match(css, /\.sc-pagination__nav-button\s*\{[^}]*width:\s*var\(--sc-rail-size\)/s);
});

test("standalone Pagination reference is indexed under Buttons", () => {
  assert.match(referenceIndex, /buttons\/studio-pagination-control-v2\.html/);
});
