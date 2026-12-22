import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../closable-badges.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("closable badge family is loaded by the standalone library", () => {
  assert.match(html, /closable-badges\.js/);
  assert.match(js, /data-family = "closable-badges"/);
  assert.match(js, /Closable Badges/);
});

test("badge specimens include standard, split-left, split-right and double layouts", () => {
  for (const layout of ["standard", "split-left", "split-right", "double"]) {
    assert.match(js, new RegExp('data-layout="' + layout + '"'));
  }
});

test("close controls are accessible and dismiss only their own badge", () => {
  assert.match(js, /aria-label="Remove Standard badge"/);
  assert.match(js, /closest\("\.sc-closable-badge__close"\)/);
  assert.match(js, /badge\.hidden = true/);
});

test("closable badge face has centered text and no perimeter border", () => {
  const start = css.indexOf(".sc-closable-badge {");
  const end = css.indexOf("}", start);
  const rule = css.slice(start, end);
  assert.match(rule, /border:\s*0/);
  assert.match(css, /justify-content:\s*center/);
  assert.match(css, /text-align:\s*center/);
});
