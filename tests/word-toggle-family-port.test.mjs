import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("library renders exactly one live horizontal and one live vertical word toggle", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.match(script, /data-horizontal-word-toggle/);
  assert.match(script, /data-vertical-word-toggle/);
  assert.match(script, /createHorizontalWordToggle/);
  assert.match(script, /createVerticalWordToggle/);
  assert.doesNotMatch(script, /tiers\.forEach/);
  assert.doesNotMatch(script, /verticalVariants\.forEach/);
  assert.doesNotMatch(script, /skins\.forEach/);
});

test("word toggles follow the single global size-tier selector, including expanded tiers", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(script.includes(tier), "missing global tier " + tier);
  }
  assert.match(script, /#size-tier/);
  assert.match(script, /data-size/);
  assert.match(css, /--sc-font-size/);
  assert.match(css, /--sc-stroke/);
  assert.match(css, /--sc-radius/);
});

test("horizontal handle uses measured word bounds and original alternating motion contracts", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  assert.match(script, /getBoundingClientRect/);
  assert.match(script, /handleWidthScale/);
  assert.match(script, /reachEnd = velvet \? 0\.58 : 0\.70/);
  assert.match(script, /releaseStart = velvet \? 0\.72 : 0\.84/);
  assert.match(script, /duration = velvet \? 1500 : 1350/);
  assert.match(script, /Late Silk/);
  assert.match(script, /Velvet Release/);
  assert.match(css, /--vt-word-font-size/);
  assert.match(css, /-webkit-text-stroke/);
});

test("vertical handle measures exact word blocks and retains source color-wipe variants", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  assert.match(script, /wordRect\.top/);
  assert.match(script, /wordRect\.height/);
  assert.match(script, /overlay\.style\.clipPath/);
  assert.match(script, /overlay\.style\.opacity/);
  for (const variant of ["primary-secondary", "black-fill", "primary-white-handle", "white-fill"]) {
    assert.ok(css.includes(variant), "missing original vertical variant " + variant);
  }
  assert.match(css, /content-driven/);
  assert.match(css, /prefers-reduced-motion/);
});

test("global typography and geometry inherit shared tokens while original motion geometry remains explicit", async () => {
  const css = await read("../word-toggle-controls.css");
  for (const token of ["--sc-font", "--sc-weight", "--sc-case", "--sc-tracking", "--sc-line", "--sc-primary", "--sc-secondary", "--sc-focus"]) {
    assert.ok(css.includes(token), "missing shared global token " + token);
  }
  assert.match(css, /--vt-word-toggle-handle-left/);
  assert.match(css, /--vt-word-toggle-handle-width/);
  assert.match(css, /--vt-studio-vertical-word-handle-inset/);
});

test("library integration keeps the legacy toggle family intact and listens for tier changes", async () => {
  const script = await read("../word-toggle-controls.js");
  const html = await read("../index.html");
  const legacy = await read("../word-toggles.js");
  assert.ok(html.includes("./word-toggle-controls.css"));
  assert.ok(html.includes("./word-toggle-controls.js"));
  assert.ok(legacy.includes("Left Side Toggle"));
  assert.ok(legacy.includes("Bar Toggle"));
  assert.match(script, /addEventListener\(["']change["']/);
  assert.match(script, /onValueChange/);
  assert.match(script, /ResizeObserver/);
  assert.match(script, /prefers-reduced-motion/);
});


test("library renders exactly one specimen per word-toggle family and follows the global tier selector", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.ok(script.includes('document.querySelector("#size-tier")'));
  assert.ok(script.includes("syncWordToggleTier"));
  assert.ok(script.includes("data-horizontal-word-toggle-family"));
  assert.ok(script.includes("data-vertical-word-toggle-family"));
  assert.ok(!script.includes('tiers.forEach(size =>'));
  assert.ok(!script.includes('verticalVariants.forEach'));
  assert.ok(!script.includes('skins.forEach'));
});

test("word-toggle motion preserves the ViewTube measured expansion and original timing curves", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.ok(script.includes('const duration = velvet ? 1500 : 1350'));
  assert.ok(script.includes('const reachEnd = velvet ? 0.58 : 0.70'));
  assert.ok(script.includes('const releaseStart = velvet ? 0.72 : 0.84'));
  assert.ok(script.includes('mix(source.left, expandedLeft, reach)'));
  assert.ok(script.includes('mix(expandedLeft, destination.left, release)'));
  assert.ok(script.includes('root.dataset.motion = velvet ? "Velvet Release" : "Late Silk"'));
  assert.ok(script.includes('document.fonts?.ready'));
});

test("word-toggle styling uses the ViewTube source geometry while inheriting library typography and color tokens", async () => {
  const css = await read("../word-toggle-controls.css");
  assert.ok(css.includes("--vt-word-toggle-handle-left"));
  assert.ok(css.includes("--vt-word-toggle-handle-width"));
  assert.ok(css.includes("--wt-pad:20px"));
  assert.ok(css.includes("-webkit-text-stroke:var(--sc-text-stroke) currentColor"));
  assert.ok(css.includes("--vt-studio-vertical-word-font-size"));
  assert.ok(css.includes("height:auto"));
  assert.ok(css.includes("var(--sc-primary)"));
  assert.ok(css.includes("var(--sc-secondary)"));
});
