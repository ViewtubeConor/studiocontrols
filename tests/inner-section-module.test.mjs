import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("every collapsing split-module specimen contains the ViewTube-style inner section", () => {
  const start = app.indexOf("const StudioCollapsingTopSplitModule");
  const end = app.indexOf("const designs", start);
  assert.ok(start >= 0 && end > start, "collapsing split-module renderer exists");
  const renderer = app.slice(start, end);
  assert.match(renderer, /class="sc-inner-section"/);
  assert.match(renderer, /data-vt-studio-inner-section="true"/);
  assert.match(renderer, /sc-inner-section-head/);
  assert.match(app, /const innerRail = \(kind, side\) => rail\(kind, side\)\.replace/);
  assert.match(renderer, /innerRail\("layers", "start"\)/);
  assert.match(renderer, /innerRail\("layout-dashboard", "end"\)/);
  assert.match(renderer, /sc-inner-section-title/);
  assert.match(renderer, /sc-inner-section-body/);
  assert.match(renderer, /STUDIO UI/);
});

test("inner sections use the shared tier geometry and ViewTube intermodule rail treatment", () => {
  const section = css.match(/\.sc-inner-section\s*\{([^}]+)\}/);
  assert.ok(section, "inner section shell rule exists");
  assert.match(section[1], /width:calc\(100% \+ \(var\(--sc-module-body-inset\) \+ 4px\) \+ \(var\(--sc-module-body-inset\) \+ 4px\)\)/);
  assert.match(section[1], /margin-inline:calc\(0px - \(var\(--sc-module-body-inset\) \+ 4px\)\)/);
  assert.match(section[1], /border:0/);
  assert.doesNotMatch(section[1], /border-(left|right)/);
  assert.match(section[1], /display:flex/);
  const head = css.match(/\.sc-inner-section-head\s*\{([^}]+)\}/);
  assert.ok(head, "inner section header rule exists");
  assert.match(head[1], /height:var\(--sc-height\)/);
  assert.match(head[1], /border-top:var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.match(head[1], /border-bottom:var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.doesNotMatch(head[1], /border-(left|right)/, "header shares the containing module's vertical edges");
  const rail = css.match(/\.sc-inner-section-rail\s*\{([^}]+)\}/);
  assert.ok(rail, "inner section rail rule exists");
  assert.match(rail[1], /width:var\(--sc-inner-section-rail\)/);
  assert.match(rail[1], /height:100%/);
  assert.match(css, /\.sc-inner-section-body\s*\{[^}]*background:#fff/s);
});

test("inner sections bleed to the collapsing module's inner edges without nesting another accordion", () => {
  assert.match(css, /\.sc-collapsing\s*>\s*\.sc-module-body\s*>\s*\.sc-inner-section/);
  assert.match(css, /\.sc-inner-section-body\s*\{[^}]*padding:8px 0/s);
  assert.match(app, /<details class="sc-inner-section"[^>]*open>/);
  assert.match(app, /<summary class="sc-inner-section-head">/);
  assert.match(app, /MODULE CONTENT/);
  assert.match(app, /INNER SECTION CONTENT/);
  assert.match(css, /\.sc-inner-section:not\(\[open\]\)\s*\{[^}]*margin-bottom:calc\(-1 \* \(var\(--sc-module-body-inset\) \+ 4px\)\)/s);
});

test("inner sections share the collapsing module open and close animation instead of display toggling", () => {
  const shell = css.match(/\.sc-inner-section\\[data-vt-studio-inner-section="true"\\]\\s*\\{([^}]+)\\}/);
  assert.ok(shell, "inner section motion shell rule exists");
  assert.match(shell[1], /display:\\s*grid/);
  assert.match(shell[1], /grid-template-rows:\\s*var\\(--sc-height\\)\\s+0fr/);
  assert.match(shell[1], /transition:[^;]*grid-template-rows/);
  assert.match(css, /\\.sc-inner-section\\[data-vt-studio-inner-section="true"\\]\\[open\\]\\s*\\{[^}]*grid-template-rows:\\s*var\\(--sc-height\\)\\s+1fr/s);

  const body = css.match(/\\.sc-inner-section\\[data-vt-studio-inner-section="true"\\]\\s*>\\s*\\.sc-inner-section-body\\s*\\{([^}]+)\\}/);
  assert.ok(body, "inner section body motion rule exists");
  assert.match(body[1], /display:\\s*block/);
  assert.match(body[1], /min-height:\\s*0/);
  assert.match(body[1], /overflow:\\s*hidden/);
  assert.match(body[1], /opacity:/);
  assert.match(body[1], /transform:/);
  assert.match(body[1], /visibility:/);
  assert.match(body[1], /transition:/);
  assert.match(body[1], /padding-block:\\s*0/);
  assert.match(css, /\\.sc-inner-section\\[data-vt-studio-inner-section="true"\\]\\[open\\]\\s*>\\s*\\.sc-inner-section-body\\s*\\{[^}]*opacity:\\s*1/s);
  assert.doesNotMatch(css, /\\.sc-inner-section:not\\(\\[open\\]\\)\\s*>\\s*\\.sc-inner-section-body\\s*\\{\\s*display:\\s*none/);
});
