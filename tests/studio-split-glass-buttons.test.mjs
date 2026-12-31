import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the four original canonical split-button arrangements are restored before experimental variants", async () => {
  const app = await read("../app.js");
  const base = app.indexOf("ORIGINAL SPLIT BUTTONS · CANONICAL");
  const experiments = app.indexOf("GLOSSY CLIP VARIANTS · EXPERIMENTAL");
  assert.ok(base >= 0 && experiments > base, "base designs must render first");
  assert.match(app.slice(base, experiments), /SPLITS\.map\(\(split\) =>[\s\S]*?make\(split\)/);
  assert.match(app, /const SPLITS = \["none", "left", "right", "double"\]/);
  assert.match(app, /const StudioSplitButton = \(split, glassVariant = null\)/);
  assert.match(app, /data-split="\$\{split\}"/);
  assert.match(app, /aria-pressed="false" data-selected="false"/)
  assert.match(app, /ariaName: "INTRO\.MP4"/);
  assert.match(app, /aria-description="\$\{variant\.label\}"/);
  assert.match(app, /data-text-base="INTRO\.MP4"/);
});

test("all ten glossy treatments are explored with all four split layouts", async () => {
  const app = await read("../app.js");
  const gallery = app.slice(app.indexOf("GLOSSY CLIP VARIANTS · EXPERIMENTAL"));
  assert.match(gallery, /GLASS_BUTTON_VARIANTS\.flatMap/);
  assert.match(gallery, /SPLITS\.map\(\(split\) =>[\s\S]*?make\(split, variant\.id\)/);
  assert.match(app, /data-glass-variant="\$\{variant\.id\}"/);
});

test("glossy faces and rails retain global typography, alignment, border, radius and layered material", async () => {
  const css = await read("../studio-controls.css");
  const face = css.slice(css.indexOf(".sc-button[data-glass-variant] > .sc-glass-button-face"));
  assert.match(face, /font-family:\s*var\(--sc-font\)/);
  assert.match(face, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(face, /-webkit-text-stroke:\s*var\(--sc-text-stroke\)/);
  assert.match(face, /letter-spacing:\s*var\(--sc-tracking\)/);
  assert.match(face, /text-align:\s*center/);
  assert.match(face, /justify-content:\s*center/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  const canonicalStart = css.indexOf(".sc-split-label {");
  const canonicalEnd = css.indexOf("\n}", canonicalStart) + 2;
  const canonicalFace = css.slice(canonicalStart, canonicalEnd);
  assert.match(canonicalFace, /font-family:\s*var\(--sc-font\)/);
  assert.match(canonicalFace, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(canonicalFace, /line-height:\s*var\(--sc-line\)/);
  assert.match(canonicalFace, /letter-spacing:\s*var\(--sc-tracking\)/);
  assert.match(canonicalFace, /text-transform:\s*var\(--sc-case\)/);
  assert.match(canonicalFace, /-webkit-text-stroke:\s*var\(--sc-text-stroke\)/);
  assert.match(css, /box-shadow:\s*2px 2px 0/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*>\s*\.sc-rail::before/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*>\s*\.sc-rail\s*\{[^}]*box-shadow:/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\[data-split="left"\] > \.sc-glass-button-face,[\s\S]*?grid-column:2/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\[data-split="double"\] > \.sc-glass-button-face/);
  assert.match(css, /\.sc-button\[data-glass-variant\] \.sc-glass-primary\s*\{[^}]*display:flex/s);
  assert.match(css, /\.sc-face\[data-text-format="two-line"\]/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\[data-selected="true"\] > \.sc-rail/);
  assert.match(css, /height:\s*40%/);
  assert.match(css, /rgba\(255,\s*255,\s*255,\s*\.28\)/);
  assert.doesNotMatch(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face::before\s*\{[^}]*border(?:-bottom)?:/s);
});

test("standalone reference mirrors the same four base and forty experimental layouts", async () => {
  const html = await read("../reference-html/buttons/studio-split-glass-variants.html");
  assert.match(html, /id="baseRows"/);
  assert.match(html, /id="glassRows"/);
  assert.match(html, /for\(const split of layouts\)/);
  assert.match(html, /for\(const variant of variants\)for\(const split of layouts\)/);
  assert.match(html, /grid-column:1/);
  assert.match(html, /\.button\[data-split="left"\] \.face,\.button\[data-split="double"\] \.face\{grid-column:2\}/);
  assert.match(html, /border:var\(--stroke\) solid var\(--border\)/);
  assert.match(html, /font:1000 12px/);
});

test("the original base split button remains on canonical Studio geometry and colors", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /splitLabel\(\)/);
  assert.match(css, /\.sc-split-shell\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  for (const split of ["none", "left", "right", "double"]) {
    assert.ok(css.includes(`[data-split="${split}"]`));
  }
});
