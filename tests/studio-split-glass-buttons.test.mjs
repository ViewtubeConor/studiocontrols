import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioSplitButton preserves all ten named Vol IV clip designs", async () => {
  const app = await read("../app.js");
  const labels = [
    "VOL IV CANON", "DARK TRIM PRO", "SPECTRUM MONTAGE", "AUDIO WAVE",
    "CHAPTER CLIP", "THUMBNAIL CLIP", "STATUS CLIP", "RANGE CLIP",
    "KEYFRAME CLIP", "MINIMAL GLASS"
  ];
  for (const label of labels) assert.ok(app.includes(label), `missing source treatment: ${label}`);
  assert.equal((app.match(/id: "0[1-9]|id: "10"/g) || []).length, 10);
  assert.match(app, /const StudioSplitButton = \(split, glassVariant = "01"\)/);
  assert.match(app, /data-glass-variant="\$\{variant\.id\}"/);
});

test("the gloss is a transparent white 40-percent top face with no stroke", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face::before\s*\{[^}]*height:\s*40%/s);
  assert.match(css, /background:\s*rgba\(255,\s*255,\s*255,\s*\.28\)/);
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face::before\s*\{[^}]*pointer-events:\s*none/s);
  assert.doesNotMatch(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face::before\s*\{[^}]*border(?:-bottom)?:/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*box-shadow:\s*none/s);
});

test("variants render one standalone button per row without card or stage containers", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const html = await read("../reference-html/buttons/studio-split-glass-variants.html");
  const doc = await read("../docs/studio-split-button-glass-variants.md");
  assert.match(app, /<div class="sc-split-glass-row"><div class="sc-family-versions">\$\{variant\.label\}<\/div>\$\{make\("right", variant\.id\)\}<\/div>/);
  assert.match(app, /isGlassSplitFamily \? variants/);
  assert.doesNotMatch(app, /sc-split-glass-specimen|sc-split-glass-layouts/);
  assert.match(css, /\.sc-split-glass-rows\s*\{[^}]*grid-template-columns:\s*minmax\(0,1fr\)/s);
  assert.match(css, /\.sc-split-glass-row\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.sc-split-glass-row\s*\{[^}]*background:\s*transparent/s);
  assert.match(html, /<section class="rows"/);
  assert.doesNotMatch(html, /class="card"|class="specimen"|class="stage"/);
  assert.match(doc, /one standalone StudioSplitButton per row/i);
  assert.match(doc, /no border, no border-bottom/i);
});
