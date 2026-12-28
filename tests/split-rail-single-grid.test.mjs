import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");

const rule = (selector) => {
  const escaped = selector.replace(/[.*+?^\x24{}()|[\]\\]/g, "\\$&");
  return css.match(new RegExp(escaped + "\\s*\\{([^}]*)\\}"))?.[1] ?? "";
};

test("buttons, dropdown triggers and collapsed headers share one 44px outer-height contract", () => {
  assert.match(rule(".sc-control"), /height:\s*var\(--sc-height\)/);
  assert.match(rule(".sc-split-shell"), /height:\s*var\(--sc-height\)/);
  const header = rule(".sc-module-head.sc-split-control");
  assert.match(header, /height:\s*var\(--sc-rail-size\)/);
  assert.match(header, /flex:\s*0\s+0\s+var\(--sc-rail-size\)/);
  assert.match(header, /border:\s*0/);
  assert.match(css, /\.sc-module-head\.sc-split-control::after\s*\{[^}]*bottom:\s*calc\(-1\s*\*\s*var\(--sc-stroke\)\)/s);
  assert.match(rule(".sc-module"), /border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
  assert.doesNotMatch(css, /\.sc-collapsing\[open\]\s*>\s*\.sc-module-head,\s*\.sc-module:not\(\.sc-collapsing\)\s*>\s*\.sc-module-head\s*\{[^}]*border-bottom:\s*var\(--sc-stroke\)/s);
});

test("button, dropdown and collapsed module rails use square visible faces", () => {
  assert.match(tokens, /--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
  assert.doesNotMatch(css, /--sc-split-rail-track\s*:/, "split track token has one global owner");
  assert.match(rule('.sc-split-shell[data-split="left"]'), /var\(--sc-split-rail-track\)/);
  assert.match(rule('.sc-split-shell[data-split="right"]'), /var\(--sc-split-rail-track\)/);
  assert.match(rule('.sc-split-shell[data-split="double"]'), /var\(--sc-split-rail-track\)/);
  const rail = rule(".sc-split-shell > .sc-rail");
  assert.match(rail, /width:\s*var\(--sc-split-rail-track\)/);
  assert.match(rail, /box-sizing:\s*border-box/);
  assert.match(rail, /height:\s*100%/);
  assert.match(rule('.sc-split-shell > .sc-rail[data-rail="start"]'), /border-right:\s*var\(--sc-stroke\)\s+solid/);
  assert.match(rule('.sc-split-shell > .sc-rail[data-rail="end"]'), /border-left:\s*var\(--sc-stroke\)\s+solid/);
  assert.doesNotMatch(rule(".sc-module-head.sc-split-control"), /--sc-split-rail-track:\s*var\(--sc-height\)/);
});

test("all split rail icons, including menu and disclosure chevrons, share one size and stroke", () => {
  const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
  const icon = rule(".sc-split-shell > .sc-rail > svg:not(.sc-chevron)");
  assert.match(icon, /width:\s*min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/);
  assert.match(icon, /height:\s*min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/);
  assert.match(icon, /stroke-width:\s*var\(--sc-icon-stroke\)/);
  assert.match(railCss, /width:var\(--sc-rail-glyph-size\)/);
  assert.match(railCss, /stroke-width:var\(--sc-rail-chevron-stroke\)/);
  assert.match(railCss, /\.sc-dropdown\[data-open="true"\].*\.sc-chevron/);
  assert.match(railCss, /\.sc-collapsing\[open\].*\.sc-chevron/);
});

test("the same split-shell markup powers buttons, menu triggers and collapsed headers", () => {
  assert.match(app, /class="sc-control sc-split-shell sc-button sc-split-control"/);
  assert.match(app, /class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger"/);
  assert.match(app, /<summary class="sc-control sc-split-shell sc-split-control sc-module-head"/);
  assert.match(app, /data-chevron-rail="true"/);
});

test("shared split rail sizing retains the five-tier token and removes the obsolete alias", () => {
  assert.equal((tokens.match(/--sc-rail-size\s*:/g) || []).length, 1);
  assert.doesNotMatch(tokens, /--sc-inner-height/);
  assert.doesNotMatch(css, /\.sc-split-control\s*>\s*\.sc-rail\s*\{[^}]*position:absolute/);
});
