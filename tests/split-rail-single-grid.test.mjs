import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("bordered split controls use the inner square as their rail track", () => {
  const shell = css.match(/\/\* Canonical split geometry[\s\S]*?\/\* One radius rule/);
  assert.ok(shell, "canonical split shell must exist");
  assert.match(shell[0], /--sc-split-rail-track:\s*var\(--sc-rail-size\)/);
  assert.match(shell[0], /\.sc-split-shell\[data-split="left"\]\s*\{[^}]*var\(--sc-split-rail-track\)/);
  assert.match(shell[0], /\.sc-split-shell\[data-split="right"\]\s*\{[^}]*var\(--sc-split-rail-track\)/);
  assert.match(shell[0], /\.sc-split-shell\[data-split="double"\]\s*\{[^}]*var\(--sc-split-rail-track\)/);
  const rail = shell[0].match(/\.sc-split-shell\s*>\s*\.sc-rail\s*\{([^}]*)\}/);
  assert.ok(rail, "split rails have one sizing rule");
  assert.match(rail[1], /width:var\(--sc-split-rail-track\)/);
  assert.match(rail[1], /height:100%/);
});

test("module headers use their borderless outer height for square rails", () => {
  const header = css.match(/\.sc-module-head\.sc-split-control\s*\{([^}]*)\}/);
  assert.ok(header, "module header split rule must exist");
  assert.match(header[1], /--sc-split-rail-track:\s*var\(--sc-height\)/);
  assert.match(header[1], /flex:\s*0\s+0\s+var\(--sc-height\)/);
  assert.match(header[1], /height:\s*var\(--sc-height\)/);
});

test("split icons fill the rail optically without shrinking to 65 percent", () => {
  const icon = css.match(/\.sc-split-shell\s*>\s*\.sc-rail\s*>\s*svg\s*\{([^}]*)\}/);
  assert.ok(icon, "split icon rule must exist");
  assert.match(icon[1], /width:min\(var\(--sc-font-size\),90%\)/);
  assert.match(icon[1], /height:min\(var\(--sc-font-size\),90%\)/);
  assert.doesNotMatch(icon[1], /\.65/);
  const chevron = css.match(/\.sc-split-shell\s*>\s*\.sc-rail\[data-chevron-rail="true"\]\s*>\s*svg\s*\{([^}]*)\}/);
  assert.ok(chevron, "chevron keeps its dedicated size rule");
  assert.match(chevron[1], /\.82/);
});

test("split shells have one rail-track token and no obsolete inner-height alias", () => {
  assert.equal((tokens.match(/--sc-rail-size\s*:/g) || []).length, 1);
  assert.doesNotMatch(tokens, /--sc-inner-height/);
  assert.doesNotMatch(css, /\.sc-split-control\s*>\s*\.sc-rail\s*\{[^}]*position:absolute/);
});
