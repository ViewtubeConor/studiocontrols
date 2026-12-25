import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioSquareIconButton is registered as a standalone direct primitive", async () => {
  const app = await read("../app.js");
  assert.match(app, /const StudioSquareIconButtons = \(\) =>/);
  assert.match(app, /\["StudioSquareIconButton", "Square Icon Button"/);
  assert.ok(app.includes('"StudioSquareIconButton"'));
  assert.ok(app.includes("compositionNames.has(name)"));
  assert.match(app, /data-vt-library-component="StudioSquareIconButton"/);
});

test("square icon buttons use available Lucide icons and the existing accessible selected-button behavior", async () => {
  const app = await read("../app.js");
  for (const icon of ["search", "list-filter", "layers", "settings"]) {
    assert.match(app, new RegExp(`icon:"${icon}"`));
  }
  assert.match(app, /data-vt-studio-button="true" data-selected="false"/);
  assert.match(app, /aria-pressed="false"/);
  assert.match(app, /const studioButton = event\.target\.closest\("\[data-vt-studio-button\]"\)/);
  assert.match(app, /studioButton\.setAttribute\("aria-pressed", String\(selected\)\)/);
});

test("square icon button geometry follows the global tier and selected colors use the shared palette pair", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-square-icon-button\s*\{[^}]*aspect-ratio:1 \/ 1/s);
  assert.match(css, /width:var\(--sc-height\)/);
  assert.match(css, /height:var\(--sc-height\)/);
  assert.match(css, /background:var\(--pair-a\)/);
  assert.match(css, /\.sc-square-icon-button\[data-selected="true"\]\s*\{[^}]*background:var\(--pair-b\)/s);
});
