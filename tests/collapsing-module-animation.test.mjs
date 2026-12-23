import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
const geometry = await readFile(new URL("../module-header-geometry.css", import.meta.url), "utf8");
const rule = (selector) => {
  const start = css.indexOf(selector);
  assert.notEqual(start, -1, "missing CSS rule: " + selector);
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  assert.ok(open > start && close > open, "invalid CSS rule: " + selector);
  return css.slice(open + 1, close);
};

test("collapsing modules use the StudioMultiSectionModule 220ms ease panel track", () => {
  assert.ok(css.includes("--sc-disclosure-duration:220ms"));
  const base = rule(".sc-collapsing {");
  assert.ok(base.includes("display:grid"));
  assert.ok(base.includes("transition:grid-template-rows var(--sc-disclosure-duration) ease"));
  // Header row height is owned by module-header-geometry.css (inner rail size in both states).
  assert.match(geometry, /\.sc-collapsing\s*\{[^}]*grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/s);
  assert.match(geometry, /\.sc-collapsing\[open\]\s*\{\s*grid-template-rows:\s*var\(--sc-rail-size\)\s+1fr\s*;/s);
});

test("collapsing body remains in the grid and hides only after the closing transition", () => {
  const body = rule(".sc-collapsing > .sc-module-body {");
  for (const expected of ["display:block", "min-height:0", "overflow:hidden", "visibility:hidden", "pointer-events:none", "transition:visibility 0s var(--sc-disclosure-duration)"]) {
    assert.ok(body.includes(expected), "closed module body includes " + expected);
  }
  const open = rule(".sc-collapsing[open] > .sc-module-body {");
  for (const expected of ["visibility:visible", "pointer-events:auto", "transition:visibility 0s"]) {
    assert.ok(open.includes(expected), "open module body includes " + expected);
  }
});

test("reduced-motion preference disables collapsing module transitions", () => {
  const reduced = css.slice(css.indexOf("@media(prefers-reduced-motion:reduce)"));
  assert.notEqual(reduced.length, 0, "missing reduced-motion media query");
  assert.ok(reduced.includes("transition:none!important"));
  assert.ok(reduced.includes("animation:none!important"));
});
