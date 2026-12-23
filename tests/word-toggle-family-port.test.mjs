import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("library renders one horizontal and one vertical word-toggle specimen only", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.match(script, /data-horizontal-word-toggle/);
  assert.match(script, /data-vertical-word-toggle/);
  assert.doesNotMatch(script, /tiers\.forEach/);
  assert.doesNotMatch(script, /verticalVariants\.forEach/);
  assert.doesNotMatch(script, /skins\.forEach/);
});

test("both specimens follow the eight-tier global size selector", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  for (const tier of ["titanic","macro","supreme","standard","medium","compact","mini","micro"]) {
    assert.ok(script.includes(tier), "missing size tier " + tier);
    assert.ok(css.includes('data-size="'+tier+'"'), "missing CSS tier " + tier);
  }
  assert.match(script, /#size-tier/);
  assert.match(script, /syncWordToggleTier/);
});

test("horizontal handle uses measured word geometry and the original alternating timing", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  assert.match(script, /getBoundingClientRect/);
  assert.match(script, /source\.width/);
  assert.match(script, /expanded/);
  assert.ok(script.includes("duration=velvet ? 1500 : 1350"));
  assert.ok(script.includes("reachEnd=velvet ? 0.58 : 0.70"));
  assert.ok(script.includes("releaseStart=velvet ? 0.72 : 0.84"));
  assert.match(script, /Late Silk/);
  assert.match(script, /Velvet Release/);
  assert.match(css, /--vt-word-toggle-handle-left/);
  assert.match(css, /--vt-word-toggle-handle-width/);
  assert.match(css, /--wt-pad:20px/);
});

test("vertical handle measures exact word blocks and preserves the source color-wipe variants", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  assert.match(script, /t\.top-r\.top-el\.clientTop/);
  assert.match(script, /height:t\.height/);
  assert.match(script, /overlay\.style\.clipPath/);
  assert.match(script, /overlay\.style\.opacity/);
  for (const variant of ["primary-secondary","black-fill","primary-white-handle","white-fill"]) {
    assert.ok(css.includes(variant), "missing original vertical variant " + variant);
  }
  assert.match(css, /height:auto/);
});

test("typography and color inherit shared tokens while source geometry remains explicit", async () => {
  const css = await read("../word-toggle-controls.css");
  for (const token of ["--sc-font","--sc-weight","--sc-case","--sc-tracking","--sc-primary","--sc-secondary","--sc-focus"]) {
    assert.ok(css.includes(token), "missing global token " + token);
  }
  assert.match(css, /-webkit-text-stroke/);
  assert.match(css, /--vwt-inset/);
  assert.match(css, /--vwt-gap/);
});

test("standalone integration retains the pre-existing legacy toggle family", async () => {
  const script = await read("../word-toggle-controls.js");
  const html = await read("../index.html");
  const legacy = await read("../word-toggles.js");
  assert.ok(html.includes("./word-toggle-controls.css"));
  assert.ok(html.includes("./word-toggle-controls.js"));
  assert.ok(legacy.includes("Left Side Toggle"));
  assert.ok(legacy.includes("Bar Toggle"));
  assert.match(script, /addEventListener\("change",syncWordToggleTier\)/);
  assert.match(script, /ResizeObserver/);
  assert.match(script, /prefers-reduced-motion/);
});


test("primary-color background fades across the full handle-motion duration", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.match(script, /backgroundFrom\s*=\s*getComputedStyle\(rootEl\)\.backgroundColor/);
  assert.match(script, /backgroundTo\s*=\s*getComputedStyle\(rootEl\)\.backgroundColor/);
  assert.match(script, /rootEl\.style\.backgroundColor\s*=\s*blendColors\(backgroundFrom,backgroundTo,smooth\(t\)\)/);
  assert.match(script, /rootEl\.style\.backgroundColor\s*=/);
  assert.ok(script.includes("duration=velvet ? 1500 : 1350"));
});

test("word toggles preserve independent state, keyboard activation, change events and reduced-motion support", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.match(script, /aria-pressed/);
  assert.match(script, /aria-checked/);
  assert.match(script, /addEventListener\("keydown"/);
  assert.match(script, /CustomEvent\("change"/);
  assert.match(script, /setValue\(next\)/);
  assert.match(script, /prefers-reduced-motion/);
});
