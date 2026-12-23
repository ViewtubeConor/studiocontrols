import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("StudioSplitButton exposes an accessible unselected state and toggles it on activation", () => {
  assert.match(app, /data-vt-studio-button="true"[^>]*aria-pressed="false" data-selected="false"/);
  assert.match(app, /event\.target\.closest\("\[data-vt-studio-button\]"\)/);
  assert.match(app, /studioButton\.dataset\.selected = String\(selected\)/);
  assert.match(app, /studioButton\.setAttribute\("aria-pressed", String\(selected\)\)/);
});

test("selected StudioSplitButton swaps the label and icon-rail background tokens", () => {
  assert.match(css, /\.sc-button\[data-vt-studio-button="true"\]\s+\.sc-split-label\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-button\[data-vt-studio-button="true"\]\[data-selected="true"\]\s+\.sc-split-label\s*\{[^}]*background:\s*var\(--sc-secondary\)/s);
  assert.match(css, /\.sc-button\[data-vt-studio-button="true"\]\[data-selected="true"\]\s*>\s*\.sc-rail\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
});
