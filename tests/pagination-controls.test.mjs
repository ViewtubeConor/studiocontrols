import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../pagination-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../pagination-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const context = { document: { querySelector: () => null }, window: {}, globalThis: {} };
vm.runInNewContext(source, context);
const pagination = context.globalThis.StudioPagination;

test("page window covers every page when the range is small", () => {
  assert.deepEqual(Array.from(pagination.getPageItems(3, 5)), [1, 2, 3, 4, 5]);
  assert.deepEqual(Array.from(pagination.getPageItems(1, 1)), [1]);
});

test("first pages keep a leading run and only show a real trailing gap", () => {
  assert.deepEqual(Array.from(pagination.getPageItems(1, 99)), [1, 2, 3, 4, "ellipsis", 99]);
  assert.deepEqual(Array.from(pagination.getPageItems(3, 99)), [1, 2, 3, 4, "ellipsis", 99]);
});

test("middle pages center a three-page window between endpoints", () => {
  assert.deepEqual(Array.from(pagination.getPageItems(50, 99)), [1, "ellipsis", 49, 50, 51, "ellipsis", 99]);
});

test("last pages keep a trailing run and only show a real leading gap", () => {
  assert.deepEqual(Array.from(pagination.getPageItems(98, 99)), [1, "ellipsis", 96, 97, 98, 99]);
  assert.deepEqual(Array.from(pagination.getPageItems(99, 99)), [1, "ellipsis", 96, 97, 98, 99]);
});

test("invalid inputs are normalized and never produce duplicate or out-of-range pages", () => {
  assert.deepEqual(Array.from(pagination.getPageItems(0, 4)), [1, 2, 3, 4]);
  assert.deepEqual(Array.from(pagination.getPageItems(500, 7)), [1, 2, 3, 4, 5, 6, 7]);
  for (let total = 1; total <= 120; total += 1) {
    for (let current = 1; current <= total; current += 1) {
      const items = pagination.getPageItems(current, total).filter(Number.isInteger);
      assert.equal(new Set(items).size, items.length);
      assert.ok(items.every(page => page >= 1 && page <= total));
      assert.ok(items.includes(current));
    }
  }
});

test("component markup exposes semantic page selection and disabled boundary navigation", () => {
  const markup = pagination.createPaginationMarkup({ currentPage: 1, totalPages: 99, id: "test-pagination" });
  assert.match(markup, /aria-current="page"/);
  assert.match(markup, /data-page-action="first"[^>]*disabled/);
  assert.match(markup, /data-page-action="previous"[^>]*disabled/);
  assert.match(markup, /data-page-action="next"/);
  const finalMarkup = pagination.createPaginationMarkup({ currentPage: 99, totalPages: 99, id: "final-pagination" });
  assert.match(finalMarkup, /data-page-action="next"[^>]*disabled/);
  assert.match(finalMarkup, /data-page-action="last"[^>]*disabled/);
  assert.match(markup, /data-page-action="last"/);
  assert.match(markup, /data-pagination-ellipsis/);
});

test("pagination loads in the library and is inventoried in Buttons", () => {
  assert.ok(html.includes("./pagination-controls.css"));
  assert.ok(html.includes("./pagination-controls.js"));
  assert.ok(groups.includes('[data-primitive="StudioPagination"]'));
});

test("pagination styling inherits canonical tier geometry and palette tokens", () => {
  for (const token of ["--sc-height", "--sc-rail-size", "--sc-stroke", "--sc-border", "--sc-primary", "--sc-secondary", "--sc-focus"]) {
    assert.ok(css.includes(token), `missing ${token}`);
  }
  assert.ok(css.includes("data-current=\"true\""));
  assert.ok(css.includes("data-page-action"));
  assert.ok(css.includes("width:var(--sc-split-rail-track)"));
  assert.ok(css.includes("outline:var(--sc-focus) solid var(--sc-secondary)"));
});
