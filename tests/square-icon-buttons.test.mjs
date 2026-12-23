import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioSquareIconButton is registered as a direct primitive and renders accessible square icon controls", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /const StudioSquareIconButtons = \(\) =>/);
  assert.match(app, /\["StudioSquareIconButton", "Square icon buttons"/);
  assert.match(app, /data-icon-button data-selected="false" aria-label=/);
  assert.match(app, /aria-pressed="false"/);
  assert.match(css, /\.sc-square-icon-button\s*\{[^}]*aspect-ratio:1 \/ 1/s);
  assert.match(css, /\.sc-square-icon-button\[data-selected="true"\]/);
});

test("square icon button activation toggles the selected color-pair state and accessible pressed state", async () => {
  const app = await read("../app.js");
  assert.match(app, /const iconButton = event\.target\.closest\("\[data-icon-button\]"\)/);
  assert.match(app, /iconButton\.dataset\.selected = String\(selected\)/);
  assert.match(app, /iconButton\.setAttribute\("aria-pressed", String\(selected\)\)/);
});
