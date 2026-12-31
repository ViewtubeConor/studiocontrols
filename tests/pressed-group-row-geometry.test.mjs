import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("pressed-in groups use segmented controls' shared tier-row and border geometry", async () => {
  const [pressed, segmented, icon, tokens] = await Promise.all([
    read("../studio-pressed-group.css"),
    read("../studio-controls.css"),
    read("../studio-pressed-icon-group.css"),
    read("../tokens.css")
  ]);

  // Segmented controls are the geometry donor: the shell owns its perimeter,
  // the first content row is rail-size, and later rows add one shared top stroke.
  assert.match(segmented, /\.sc-segmented-row\s*\{[^}]*height:\s*var\(--sc-rail-size\)/s);
  assert.match(segmented, /\.sc-segmented-row\s*\+\s*\.sc-segmented-row\s*\{[^}]*height:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)[^}]*border-top:\s*var\(--sc-stroke\)/s);

  assert.match(pressed, /\.sc-pressed-row\s*\{[^}]*height:\s*var\(--sc-rail-size\)/s,
    "first pressed row must use the inner rail height so shell perimeter plus row equals one tier height");
  assert.match(pressed, /\.sc-pressed-row\s*\+\.sc-pressed-row\{[^}]*height:calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)[^}]*border-top:var\(--sc-stroke\)/s,
    "subsequent pressed rows must add the shared divider once without reducing their content height");

  assert.match(icon, /\.sc-pressed-icon-row\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\)/s);
  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\) - \(var\(--sc-stroke\) \* 2\)\)/);
  for (const tier of ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"]) {
    assert.match(tokens, new RegExp("--sc-" + tier + "-height\\s*:"));
    assert.match(tokens, new RegExp("--sc-" + tier + "-stroke\\s*:"));
  }
  assert.doesNotMatch(pressed, /\.sc-pressed-row\s*\{[^}]*height:\s*var\(--sc-height\)/s);
});
