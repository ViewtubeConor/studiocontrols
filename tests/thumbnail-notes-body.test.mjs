import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("thumbnail NOTES textarea uses the full-bleed Top Split textarea body styling", async () => {
  const css = await read("../module-controls.css");
  assert.match(css, /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*>\s*\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*width:\s*100%;[^}]*height:\s*var\(--sc-textarea-min-height\);[^}]*border:\s*0;[^}]*border-radius:\s*0;[^}]*outline:\s*0;[^}]*box-shadow:\s*inset 0 0 0 var\(--sc-stroke\) var\(--sc-primary\);/s);
  assert.match(css, /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*>\s*\.sc-thumbnail-notes\.sc-textarea:focus-visible\s*\{[^}]*outline:\s*0/s);
  assert.match(css, /\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*max-width:\s*none/s);
});
