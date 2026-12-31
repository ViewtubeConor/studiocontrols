import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioSplitButton exposes ten named glass-face variants without changing split geometry", async () => {
  const app = await read("../app.js");
  assert.match(app, /const GLASS_BUTTON_VARIANTS = Object\.freeze\(\[/);
  assert.equal((app.match(/id: "(?:0[1-9]|10)"/g) || []).length, 10);
  assert.match(app, /const StudioSplitButton = \(split, glassVariant = "01"\)/);
  assert.match(app, /data-glass-variant="\$\{glassVariant\}"/);
  assert.match(app, /make\("right", variant\.id\)/);
  assert.match(app, /sc-split-glass-grid/);
});

test("glass split buttons use one canonical 40-percent translucent top highlight and a hard horizontal face divide", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-button\[data-glass-variant\]::before\s*\{[^}]*height:\s*40%/s);
  assert.match(css, /background:\s*rgba\(255,\s*255,\s*255,\s*\.28\)/);
  assert.match(css, /border-bottom:\s*var\(--sc-stroke\) solid rgba\(0,\s*0,\s*0,\s*\.4\)/);
  assert.match(css, /pointer-events:\s*none/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*overflow:\s*hidden/s);
});

test("glass variants preserve tier geometry, accessible selected state, and all ten gallery labels", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const index = await read("../index.html");
  const doc = await read("../docs/studio-split-button-glass-variants.md");
  const htmlIndex = await read("../reference-html/README.md");
  assert.match(app, /data-size="standard"/);
  assert.match(app, /aria-pressed="false" data-selected="false"/);
  assert.match(css, /data-glass-variant\]\[data-selected="true"\]/);
  assert.match(css, /\.sc-button\[data-glass-variant="03"\]\s*>\s*\.sc-rail\s*\{[^}]*background:\s*#111/s);
  assert.match(css, /\.sc-split-glass-grid\s*\{\s*grid-template-columns:1fr/s);
  assert.match(index, /studio-controls\.css/);
  assert.match(doc, /Micro.*Mini.*Compact.*Medium.*Standard.*Supreme.*Macro.*Titanic/s);
  assert.match(htmlIndex, /studio-split-glass-variants\.html/);
});
