import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../divided-cell-buttons.js", import.meta.url), "utf8");
const railSource = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../divided-cell-buttons.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");

test("A10 defaults to five cells and exposes five split variants", () => {
  assert.match(source, /DEFAULT_CELL_COUNT\s*=\s*5/);
  for (const split of ["none", "left", "right", "double", "double-step"]) assert.ok(source.includes('"'+split+'"'));
  assert.match(source, /dataset\.primitive = "StudioDividedCellButtons"/);
});

test("A10 split rails reuse the shared Studio icon rail source", () => {
  assert.match(source, /StudioIcon\.rail/);
  assert.match(source, /data-geometry="shared-split"/);
  assert.match(source, /data-split=/);
});

test("A10 inherits global tier geometry and palette tokens", () => {
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-primary", "--sc-secondary", "--sc-focus"]) {
    assert.ok(css.includes(token), "missing "+token);
  }
  assert.match(source, /sizeTierScope = "specimen"/);
  assert.match(css, /var\(--sc-height\)/);
});

test("A10 is loaded before library grouping and registered in Buttons", () => {
  assert.ok(html.indexOf("divided-cell-buttons.js") < html.indexOf("library-groups.js"));
  assert.ok(html.includes("divided-cell-buttons.css"));
  assert.ok(groups.includes('StudioDividedCellButtons'));
});

test("A10 cells expose selection semantics and keyboard navigation", () => {
  assert.match(source, /aria-pressed/);
  assert.match(source, /tabindex=/);
  assert.match(source, /item\.tabIndex = index \+ 1 === value \? 0 : -1/);
  for (const key of ["ArrowLeft", "ArrowRight", "Home", "End"]) assert.ok(source.includes(key));
});

test("A10 exposes reusable delegated binding and immutable tier metadata", () => {
  assert.ok(source.includes("function bind(root)"));
  assert.ok(source.includes("bind,"));
  assert.ok(source.includes("boundRoots"));
  assert.ok(source.includes("sizeTierOrigin = size"));
  assert.ok(source.includes("data-size-tier-origin"));
  assert.ok(source.includes("data-size-tier-scaling"));
  assert.ok(source.includes("escapeAttribute(label)"));
});

test("A10 filled cells use the full primary pair and not black",()=>{
  assert.match(css,/\.sc-divided-cell\[data-active=["']true["']\]\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.doesNotMatch(css,/\.sc-divided-cell\[data-active=["']true["']\]\s*\{[^}]*background:\s*#000/s);
});
test("A10 double-step variant imports shared plus-minus rails and adjusts filled cells",()=>{
  assert.ok(source.includes('"double-step"'));
  assert.ok(source.includes("StudioRailElements.plusMinusRailMarkup"));
  assert.ok(source.includes("data-divided-step"));
  assert.ok(source.includes("StudioRailElements.popChevron"));
  assert.match(source,/Math\.max\(0,\s*Math\.min\(cells\.length,\s*current\s*\+\s*delta\)\)/);
  assert.match(railSource,/function plusMinusRailMarkup/);
  assert.doesNotMatch(railSource,/data-rail-element="plus-minus" aria-hidden="true"/);
  assert.match(railSource,/stroke-width="var\(--sc-rail-chevron-stroke\)"/);
  assert.match(railSource,/function popChevron/);
  assert.match(railSource,/plusMinusRailMarkup,/);
});
