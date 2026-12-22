import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
const rule = (selector) => {
  const start = css.indexOf(selector);
  assert.notEqual(start, -1, "missing CSS rule: " + selector);
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  assert.ok(open > start && close > open, "invalid CSS rule: " + selector);
  return css.slice(open + 1, close);
};

test("collapsing modules animate their content track open and closed", () => {
  const base = rule(".sc-collapsing {");
  assert.match(base, /display:\s*grid/);
  assert.match(base, /grid-template-rows:\s*var\(--sc-height\)\s+0fr/);
  assert.match(base, /transition:[^;]*grid-template-rows/);
  const open = rule(".sc-collapsing[open] {");
  assert.match(open, /grid-template-rows:\s*var\(--sc-height\)\s+1fr/);
});

test("collapsing body stays renderable while closed so its closing transition can run", () => {
  const body = rule(".sc-collapsing > .sc-module-body {");
  assert.match(body, /display:\s*block/);
  assert.match(body, /min-height:\s*0/);
  assert.match(body, /overflow:\s*hidden/);
  assert.match(body, /opacity:/);
  assert.match(body, /transform:/);
  assert.match(body, /transition:/);
});

test("reduced-motion preference disables collapsing module transitions", () => {
  const reduced = css.slice(css.indexOf("@media(prefers-reduced-motion:reduce)"));
  assert.notEqual(reduced.length, 0, "missing reduced-motion media query");
  assert.match(reduced, /transition:\s*none\s*!important/);
  assert.match(reduced, /animation:\s*none\s*!important/);
});
