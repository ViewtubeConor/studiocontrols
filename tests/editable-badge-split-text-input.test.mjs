import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("text input subgroup includes editable badge variants for all four split configurations", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioTextInput =");
  const end = app.indexOf("/* Shared DOM form", start);
  const family = app.slice(start, end);

  assert.match(family, /data-variant-group="editable-badge"/);
  assert.match(app, /const SPLITS = \\["none", "left", "right", "double"\\]/);
  assert.match(family, /SPLITS\\.map\\(\\(split\\)/);
  assert.match(family, /data-split="\\$\\{split\\}"/);
  assert.match(family, /editableBadgeInputField/);
  assert.match(family, /data-editable-badge-input/);
  assert.match(family, /aria-label="STUDIO UI"/);
});

test("editable badge input is left aligned and uses global primary fill with black resting text", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-editable-badge-input[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-editable-badge-input[^}]*color:\s*#000/s);
  assert.match(css, /\.sc-editable-badge-input[^}]*text-align:\s*left/s);
  assert.match(css, /\.sc-editable-badge-input:hover[^}]*background:\s*var\(--sc-field-rest\)/s);
  assert.match(css, /\.sc-editable-badge-input:focus[^}]*background:\s*var\(--sc-field-focus\)/s);
});

test("editable badge input returns to badge state on Enter and blur", async () => {
  const app = await read("../app.js");
  assert.match(app, /data-editable-badge-input/);
  assert.match(app, /event\.key\s*===\s*"Enter"/);
  assert.match(app, /field\.blur\(\)/);
  assert.match(app, /focusin/);
  assert.match(app, /focusout/);
});
