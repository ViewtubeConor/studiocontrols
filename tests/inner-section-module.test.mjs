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
  assert.match(renderer, /sc-module-body-title/);
});

test("inner sections use the shared tier geometry and ViewTube intermodule rail treatment", () => {
  const section = css.match(/\.sc-inner-section\s*\{([^}]+)\}/);
  assert.ok(section, "inner section shell rule exists");
  assert.ok(section[1].includes("width:calc(100% + (var(--sc-module-body-inset) + (var(--sc-height)*.090909)) + (var(--sc-module-body-inset) + (var(--sc-height)*.090909)))"));
  assert.ok(section[1].includes("margin-inline:calc(0px - (var(--sc-module-body-inset) + (var(--sc-height)*.090909)))"));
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
  assert.ok(css.includes("padding:max(2px, calc(var(--sc-height) * .181818)) 0;"));
  assert.match(app, /<details class="sc-inner-section"[^>]*open>/);
  assert.match(app, /<summary class="sc-inner-section-head">/);
  assert.match(app, /MODULE CONTENT/);
  assert.match(app, /INNER SECTION CONTENT/);
  assert.ok(css.includes(".sc-inner-section:not([open])") && css.includes("margin-bottom:calc(-1 * (var(--sc-module-body-inset) + (var(--sc-height)*.090909)))"));
});

test("inner sections import the StudioMultiSectionModule 220ms ease disclosure animation", () => {
  assert.ok(css.includes("--sc-disclosure-duration:220ms"));
  assert.ok(css.includes(".sc-collapsing,"));
  assert.ok(css.includes(".sc-collapsing > .sc-module-body,"));

  const shellSelector = '.sc-inner-section[data-vt-studio-inner-section="true"] {';
  const shellStart = css.indexOf(shellSelector);
  assert.notEqual(shellStart, -1, "inner section motion shell rule exists");
  const shell = css.slice(shellStart, css.indexOf("}", shellStart));
  for (const expected of ["display:grid", "grid-template-rows:var(--sc-height) 0fr", "transition:grid-template-rows var(--sc-disclosure-duration) ease"]) {
    assert.ok(shell.includes(expected), "inner section shell includes " + expected);
  }

  const openSelector = '.sc-inner-section[data-vt-studio-inner-section="true"][open] {';
  const openStart = css.indexOf(openSelector);
  assert.notEqual(openStart, -1, "inner section open-state rule exists");
  assert.ok(css.slice(openStart, css.indexOf("}", openStart)).includes("grid-template-rows:var(--sc-height) 1fr"));

  const bodySelector = '.sc-inner-section[data-vt-studio-inner-section="true"] > .sc-inner-section-body {';
  const bodyStart = css.indexOf(bodySelector);
  assert.notEqual(bodyStart, -1, "inner section body motion rule exists");
  const body = css.slice(bodyStart, css.indexOf("}", bodyStart));
  for (const expected of ["display:block", "min-height:0", "overflow:hidden", "visibility:hidden", "pointer-events:none", "transition:visibility 0s var(--sc-disclosure-duration)", "padding:0 var(--sc-module-body-inset"]) {
    assert.ok(body.includes(expected), "inner section closed state includes " + expected);
  }
  assert.equal(css.includes(".sc-inner-section:not([open]) > .sc-inner-section-body { display:none; }"), false);

  const openBodySelector = '.sc-inner-section[data-vt-studio-inner-section="true"][open] > .sc-inner-section-body {';
  const openBodyStart = css.indexOf(openBodySelector);
  assert.notEqual(openBodyStart, -1, "inner section open body motion rule exists");
  const openBody = css.slice(openBodyStart, css.indexOf("}", openBodyStart));
  for (const expected of ["visibility:visible", "pointer-events:auto", "transition:visibility 0s", "padding:var(--sc-module-body-inset"]) {
    assert.ok(openBody.includes(expected), "inner section open state includes " + expected);
  }
});
