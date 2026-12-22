import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../module-controls.css", import.meta.url), "utf8");

test("thumbnail NOTES textarea uses the full-bleed Top Split textarea body styling", () => {
  assert.match(
    css,
    /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*>\s*\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*width:\s*100%;[^}]*height:\s*var\(--sc-textarea-min-height\);[^}]*border:\s*0;[^}]*border-radius:\s*0;[^}]*outline:\s*var\(--sc-focus\) solid var\(--sc-secondary\);[^}]*box-shadow:\s*inset 0 0 0 var\(--sc-stroke\) var\(--sc-primary\);/s
  );
  assert.match(
    css,
    /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*>\s*\.sc-thumbnail-notes\.sc-textarea::placeholder\s*\{[^}]*color:\s*var\(--sc-primary\);/s
  );
  assert.match(
    css,
    /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*>\s*\.sc-thumbnail-notes\.sc-textarea:focus(?:-visible)?\s*\{[^}]*background:\s*var\(--sc-field-focus\);/s
  );
});
