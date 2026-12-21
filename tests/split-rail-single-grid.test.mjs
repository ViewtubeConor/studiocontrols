import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("one grid shell owns split layout and uses the inner square for every rail track", () => {
  const shell = css.match(/\/\* Canonical ViewTube split geometry[\s\S]*?\/\* One radius rule/);
  assert.ok(shell, "canonical split shell must exist");
  assert.match(shell[0], /\.sc-split-shell\[data-split="left"\]\s*\{\s*grid-template-columns:var\(--sc-rail-size\)/);
  assert.match(shell[0], /\.sc-split-shell\[data-split="right"\]\s*\{\s*grid-template-columns:minmax\(0,1fr\)\s+var\(--sc-rail-size\)/);
  assert.match(shell[0], /\.sc-split-shell\[data-split="double"\]\s*\{\s*grid-template-columns:var\(--sc-rail-size\)\s+minmax\(0,1fr\)\s+var\(--sc-rail-size\)/);
  const rail = css.match(/\.sc-rail\s*\{([^}]*)\}/);
  assert.ok(rail, "shared rail rule must exist");
  assert.match(rail[1], /width:var\(--sc-rail-size\)/);
  assert.match(rail[1], /height:100%/);
});

test("split controls stay in the same grid flow; no absolute overlay correction remains", () => {
  assert.doesNotMatch(css, /\.sc-split-control\s*\{[^}]*display:flex/);
  assert.doesNotMatch(css, /\.sc-split-control\s*>\s*\.sc-rail\s*\{[^}]*position:absolute/);
});

test("split glyph size is defined once from the inner square", () => {
  const splitSvg = css.match(/\.sc-split-shell\s*>\s*\.sc-rail\s*>\s*svg\s*\{([^}]*)\}/);
  assert.ok(splitSvg, "split rail SVG rule must exist");
  assert.match(splitSvg[1], /width:calc\(var\(--sc-rail-size\)\*\.65\)/);
  assert.match(splitSvg[1], /height:calc\(var\(--sc-rail-size\)\*\.65\)/);
  assert.doesNotMatch(css, /\/\* Split rails are square inside the outer perimeter/);
});

test("the obsolete inner-height alias is removed", () => {
  assert.doesNotMatch(tokens, /--sc-inner-height/);
  assert.equal((tokens.match(/--sc-rail-size\s*:/g) || []).length, 1);
});


test("higher-specificity dropdown and labeled-toggle rules use the same inner rail size", () => {
  assert.doesNotMatch(css, /\.sc-dropdown\[data-split="(?:none|left|right|double)"\]\s+\.sc-dropdown-trigger\s*\{/);
  assert.doesNotMatch(css, /\.sc-labeled-double-side-toggle\s+\.sc-word-control\[data-layout="side"\]/);
  assert.doesNotMatch(css, /\.sc-input-shell\[data-input-split="(?:left|right|double)"\]\s*\{[^}]*grid-template-columns/);
  assert.doesNotMatch(css, /^\.sc-module-head\[data-split="(?:left|right|double)"\]\s*\{[^}]*grid-template-columns/m);
  assert.match(css, /^\.sc-collapsing \.sc-module-head\[data-split="none"\]\s*\{[^}]*var\(--sc-rail-size\)/m);
});

test("module header flex basis matches the inner square rail height", () => {
  const header = css.match(/\.sc-module-head\.sc-split-control\s*\{([^}]*)\}/);
  assert.ok(header, "module header split rule must exist");
  assert.match(header[1], /flex:\s*0\s+0\s+var\(--sc-rail-size\)/);
  assert.match(header[1], /height:\s*var\(--sc-rail-size\)/);
});

test("word and bar toggles use the same square rail token without late overrides", () => {
  assert.match(css, /\.sc-word-control\[data-layout="arrow"\]\[data-arrow-side="left"\]\s*\{[^}]*var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-word-rail\s*\{[^}]*width:var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-bar-toggle\s*\{[^}]*grid-template-columns:var\(--sc-rail-size\)/);
  assert.doesNotMatch(css, /\.sc-labeled-double-side-toggle\s+\.sc-word-control.*grid-template-columns/);
});

test("all split geometry declarations use the inner rail token rather than the outer height", () => {
  assert.doesNotMatch(css, /\.sc-button\[data-split=.*var\(--sc-height\)/);
  assert.doesNotMatch(css, /\.sc-module-head\[data-split=.*var\(--sc-height\)/);
  assert.doesNotMatch(css, /\.sc-input-shell\[data-input-split=.*var\(--sc-height\)/);
  assert.doesNotMatch(css, /\.sc-collapsing\s+\.sc-module-head\[data-split=.*var\(--sc-height\)/);
  assert.doesNotMatch(css, /--sc-inner-height/);
});

test("unused dropdown option split grids and aliases are removed", () => {
  assert.doesNotMatch(css, /\.sc-option-split/);
  assert.doesNotMatch(css, /\.sc-option\[data-menu-split=.*grid-template-columns/);
  assert.doesNotMatch(css, /\.sc-menu\[data-menu-split=.*grid-template-columns/);
});
