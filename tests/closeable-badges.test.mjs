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

test("one design is rendered in all five size tiers", () => {
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    assert.ok(js.includes(`"${tier}"`), tier);
    assert.ok(css.includes(`data-tier="${tier}"`), tier);
  }
  assert.doesNotMatch(css, /sc-closeable-badge--|sc-closeable-badge\[data-variant/);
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

test("close button follows the Library X2 ratios and colors", () => {
  assert.match(css, /--cb-close:\s*calc\(var\(--cb-rail\) \* \.8\)/);
  assert.match(css, /--cb-gap:\s*calc\(var\(--cb-rail\) \* \.3\)/);
  assert.match(css, /--cb-inset:\s*calc\(var\(--cb-rail\) \* \.1\)/);
  assert.match(css, /border-radius:\s*50%/);
  assert.match(css, /background:\s*var\(--sc-secondary\);\s*color:\s*var\(--sc-primary\)/);
  assert.match(css, /width:\s*60%;\s*height:\s*60%/);
  assert.match(css, /stroke-width:\s*2\.5/);
});

test("click swaps colors three times at 180ms, then fades for 1s and removes", () => {
  assert.match(css, /animation:\s*sc-closeable-badge-swap 180ms linear 3/);
  assert.match(css, /transition:\s*opacity 1s ease-out/);
  assert.ok(js.includes("animationend"));
  assert.ok(js.includes("transitionend"));
  assert.ok(js.includes("sc-badge-remove"));
});

test("close buttons are keyboard accessible with a named action and reduced-motion support", () => {
  assert.ok(js.includes('aria-label="Remove ${label}"'));
  assert.ok(js.includes("prefers-reduced-motion"));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
