import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioSplitButton retains the ten source Vol IV clip treatments as single native split buttons", async () => {
  const app = await read("../app.js");
  for (const label of [
    "VOL IV CANON", "DARK TRIM PRO", "SPECTRUM MONTAGE", "AUDIO WAVE",
    "CHAPTER CLIP", "THUMBNAIL CLIP", "STATUS CLIP", "RANGE CLIP",
    "KEYFRAME CLIP", "MINIMAL GLASS"
  ]) assert.ok(app.includes(label), `missing source treatment: ${label}`);
  assert.match(app, /const StudioSplitButton = \(split, glassVariant = "01"\)/);
  assert.match(app, /data-glass-variant="\$\{glassVariant\}"/);
  assert.match(app, /aria-pressed="false" data-selected="false"/);
  assert.match(app, /sc-split-glass-rows/);
  assert.doesNotMatch(app, /sc-split-glass-specimen/);
  assert.doesNotMatch(app, /sc-split-glass-layouts/);
});

test("the glass face uses the source 40-percent transparent white overlay without a stroke", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-button\[data-glass-variant\]::before\s*\{[^}]*height:\s*40%/s);
  assert.match(css, /background:\s*rgba\(255,\s*255,\s*255,\s*\.28\)/);
  assert.match(css, /pointer-events:\s*none/);
  assert.doesNotMatch(css, /\.sc-button\[data-glass-variant\]::before\s*\{[^}]*border(?:-bottom)?:/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*border:\s*0(?:;|\s)/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*box-shadow:\s*none/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*overflow:\s*hidden/s);
});

test("each variant is a standalone full-width row and preserves shared split geometry and states", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const doc = await read("../docs/studio-split-button-glass-variants.md");
  const htmlIndex = await read("../reference-html/README.md");
  assert.match(app, /GLASS_BUTTON_VARIANTS\.map\(\(variant\) => `<div class="sc-split-glass-row">/);
  assert.match(app, /make\("right", variant\.id\)/);
  assert.match(css, /\.sc-split-glass-rows\s*\{[^}]*grid-template-columns:\s*minmax\(0,1fr\)/s);
  assert.match(css, /\.sc-split-glass-row\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.sc-split-glass-row\s*\{[^}]*background:\s*transparent/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\[data-selected="true"\]/);
  assert.match(css, /\.sc-split-shell\[data-split="(?:none|left|right|double)"\]/);
  assert.match(doc, /Micro.*Mini.*Compact.*Medium.*Standard.*Supreme.*Macro.*Titanic/s);
  assert.match(htmlIndex, /studio-split-glass-variants\.html/);
});
