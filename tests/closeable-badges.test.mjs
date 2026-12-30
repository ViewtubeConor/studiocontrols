import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../closeable-badges.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../closeable-badges.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the module and stylesheet are wired into the library page", () => {
  assert.ok(html.includes("./closeable-badges.css"));
  assert.ok(html.includes("./closeable-badges.js"));
});

test("one canonical VIDEO badge is rendered and follows the selected global size", () => {
  assert.match(js, /const LABEL = "VIDEO"/);
  assert.match(js, /data-size="standard"/);
  assert.match(js, /const specimenMarkup = \(\) => badgeMarkup\(\)/);
  assert.match(js, /\$\{specimenMarkup\(\)\}/);
  assert.doesNotMatch(js, /const TIERS|const LABELS|SLOT \$\{|LABELS\.map/);
  assert.match(css, /--cb-height:\s*var\(--sc-height\)/);
  assert.match(css, /--cb-stroke:\s*var\(--sc-stroke\)/);
  assert.match(css, /--cb-font:\s*var\(--sc-font-size\)/);
  assert.doesNotMatch(css, /data-tier=/);
});

test("badge height is tier height minus two strokes, centered in the full slot", () => {
  assert.match(css, /--cb-rail:\s*calc\(var\(--cb-height\) - \(var\(--cb-stroke\) \* 2\)\)/);
  assert.match(css, /margin-block:\s*var\(--cb-stroke\)/);
  assert.match(css, /\.sc-closeable-badge-slot\s*\{[^}]*height:\s*var\(--cb-height\)/);
});

test("the badge is borderless and shadowless", () => {
  const rule = css.match(/\.sc-closeable-badge\s*\{([^}]+)\}/)[1];
  assert.match(rule, /border:\s*0/);
  assert.match(rule, /box-shadow:\s*none/);
});

test("label uses the global text tokens with no position nudge", () => {
  const rule = css.match(/\.sc-closeable-badge__label\s*\{([^}]+)\}/)[1];
  for (const token of ["--sc-weight", "--sc-line", "--sc-tracking", "--cb-text-stroke"]) assert.ok(rule.includes(token), token);
  assert.match(rule, /transform:\s*none/);
  assert.doesNotMatch(rule, /translateY/);
});

test("close button matches ViewTube X action and glyph ratios and colors", () => {
  assert.match(css, /--cb-close:\s*calc\(var\(--cb-rail\) \* \.8\)/);
  assert.match(css, /--cb-gap:\s*calc\(var\(--cb-rail\) \* \.3\)/);
  assert.match(css, /--cb-inset:\s*calc\(var\(--cb-rail\) \* \.1\)/);
  assert.match(css, /border-radius:\s*50%/);
  assert.match(css, /background:\s*var\(--sc-secondary\);\s*color:\s*var\(--sc-primary\)/);
  assert.match(css, /--cb-icon:\s*calc\(var\(--cb-close\) \* \.75\)/);
  assert.match(css, /--cb-icon-stroke:\s*2\.34/);
  assert.match(css, /width:\s*var\(--cb-icon\);\s*height:\s*var\(--cb-icon\)/);
  assert.match(css, /stroke-width:\s*var\(--cb-icon-stroke\)/);
});

test("click swaps colors three times at 180ms, then fades for 1s and removes", () => {
  assert.match(css, /animation:\s*sc-closeable-badge-swap 180ms linear 3/);
  assert.match(css, /transition:\s*opacity 1s ease-out/);
  assert.ok(js.includes("animationend"));
  assert.ok(js.includes("transitionend"));
  assert.ok(js.includes("sc-badge-remove"));
});

test("close buttons are keyboard accessible with a named action and reduced-motion support", () => {
  assert.match(js, /aria-label="Remove \${LABEL}"/);
  assert.ok(js.includes("prefers-reduced-motion"));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("the base VIDEO badge specimen contains no tier labels or reset controls", () => {
  assert.match(js, /<span class="sc-closeable-badge__label">\$\{LABEL\}<\/span>/);
  assert.doesNotMatch(js, /sc-closeable-badges__label|sc-closeable-badges__reset|RESET BADGES|SUPREME · STANDARD/);
  assert.match(js, /class="sc-closeable-badge-row" data-size="standard"/);
});
