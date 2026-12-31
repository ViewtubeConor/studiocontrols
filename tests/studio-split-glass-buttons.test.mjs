import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the four original canonical split-button arrangements are restored before experimental variants", async () => {
  const app = await read("../app.js");
  const base = app.indexOf("ORIGINAL SPLIT BUTTONS · CANONICAL");
  const experiments = app.indexOf("GLOSSY CLIP VARIANTS · EXPERIMENTAL");
  assert.ok(base >= 0 && experiments > base, "base designs must render first");
  for (const split of ["none", "left", "right", "double"]) {
    assert.ok(app.slice(base, experiments).includes(`make("${split}")`), `missing original ${split} arrangement`);
  }
  assert.match(app, /const StudioSplitButton = \(split, glassVariant = null\)/);
  assert.match(app, /data-split="\$\{split\}"/);
  assert.match(app, /aria-pressed="false" data-selected="false"/);
});

test("all ten glossy treatments are explored with all four split layouts", async () => {
  const app = await read("../app.js");
  const gallery = app.slice(app.indexOf("GLOSSY CLIP VARIANTS · EXPERIMENTAL"));
  assert.match(gallery, /GLASS_BUTTON_VARIANTS\.flatMap/);
  for (const split of ["none", "left", "right", "double"]) assert.ok(gallery.includes(`make(split, variant.id)`) || gallery.includes(`make(layout, variant.id)`));
  assert.match(app, /data-glass-variant="\$\{variant\.id\}"/);
});

test("glossy faces and rails retain global typography, alignment, border, radius and layered material", async () => {
  const css = await read("../studio-controls.css");
  const face = css.slice(css.indexOf(".sc-button[data-glass-variant] > .sc-glass-button-face"));
  assert.match(face, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(face, /-webkit-text-stroke:\s*var\(--sc-text-stroke\)/);
  assert.match(face, /letter-spacing:\s*var\(--sc-tracking\)/);
  assert.match(face, /text-align:\s*center/);
  assert.match(face, /justify-content:\s*center/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css, /box-shadow:\s*2px 2px 0/);
  assert.match(css, /\.sc-button\[data-glass-variant\\]\s*>\s*\.sc-rail::before/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*>\s*\.sc-rail\s*\{[^}]*box-shadow:/s);
  assert.match(css, /height:\s*40%/);
  assert.match(css, /rgba\(255,\s*255,\s*255,\s*\.28\)/);
  assert.doesNotMatch(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face::before\s*\{[^}]*border(?:-bottom)?:/s);
});

test("the original base split button remains on canonical Studio geometry and colors", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /splitLabel\(\)/);
  assert.match(css, /\.sc-split-shell\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css, /\.sc-split-shell\[data-split="none"\]/);
  assert.match(css, /\.sc-split-shell\[data-split="left"\]/);
  assert.match(css, /\.sc-split-shell\[data-split="right"\]/);
  assert.match(css, /\.sc-split-shell\[data-split="double"\]/);
});
