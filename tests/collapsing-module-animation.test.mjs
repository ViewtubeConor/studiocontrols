import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
const geometry = await readFile(new URL("../module-header-geometry.css", import.meta.url), "utf8");

test("collapsing modules use the StudioMultiSectionModule 220ms ease panel track", () => {
  assert.ok(css.includes("--sc-disclosure-duration:220ms"));
  const start = css.indexOf(".sc-collapsing,");
  assert.notEqual(start, -1, "shared disclosure grid rule exists");
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  const base = css.slice(open + 1, close);
  assert.ok(base.includes("display:grid"));
  assert.ok(base.includes("grid-template-rows:var(--sc-height) 0fr"));
  assert.ok(base.includes("transition:grid-template-rows var(--sc-disclosure-duration) ease"));
  assert.match(geometry, /\.sc-collapsing\s*\{[^}]*grid-template-rows:\s*var\(--sc-rail-size\)\s+0fr/s);
  assert.match(geometry, /\.sc-collapsing\[open\]\s*\{\s*grid-template-rows:\s*var\(--sc-rail-size\)\s+1fr\s*;/s);
});

test("collapsing body remains in the grid and hides only after the closing transition", () => {
  const start = css.indexOf(".sc-collapsing > .sc-module-body,");
  assert.notEqual(start, -1, "shared module body rule exists");
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  const body = css.slice(open + 1, close);
  for (const expected of ["display:block", "min-height:0", "overflow:hidden", "visibility:hidden", "pointer-events:none", "padding:0 var(--sc-module-body-inset)", "transition:visibility 0s var(--sc-disclosure-duration)"]) {
    assert.ok(body.includes(expected), "closed module body includes " + expected);
  }
  const openStart = css.indexOf(".sc-collapsing[open] > .sc-module-body,", start);
  assert.notEqual(openStart, -1, "shared open body rule exists");
  const openBrace = css.indexOf("{", openStart);
  const openClose = css.indexOf("}", openBrace);
  const openBody = css.slice(openBrace + 1, openClose);
  for (const expected of ["visibility:visible", "pointer-events:auto", "padding:var(--sc-module-body-inset)", "transition:visibility 0s"]) {
    assert.ok(openBody.includes(expected), "open module body includes " + expected);
  }
});

test("reduced-motion preference disables collapsing module transitions", () => {
  const reduced = css.slice(css.indexOf("@media(prefers-reduced-motion:reduce)"));
  assert.notEqual(reduced.length, 0, "missing reduced-motion media query");
  assert.ok(reduced.includes("transition:none!important"));
  assert.ok(reduced.includes("animation:none!important"));
});
