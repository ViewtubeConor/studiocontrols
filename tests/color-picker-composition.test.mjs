import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../vault-studio-components.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../vault-studio-components.css", import.meta.url), "utf8");
const docs = readFileSync(new URL("../docs/vault-studio-components.md", import.meta.url), "utf8");
const foundation = readFileSync(new URL("../app.js", import.meta.url), "utf8");

test("Color Components includes standard and split-left picker shell designs", () => {
  assert.match(app, /color-picker-composition/);
  assert.match(app, /color-picker-composition-split-left/);
  assert.match(app, /split==="left"/);
  assert.match(app, /StudioIcon\.rail\("eyedropper",\s*"start"\)/);
});

test("picker compositions reuse the original palette swatches in a scrollable standard shell", () => {
  assert.match(app, /createColorPickerShell/);
  assert.match(app, /createColorSwatches/);
  assert.match(app, /data-geometry.*shared-split|dataset\.geometry\s*=\s*"shared-split"/);
  assert.match(css, /\.sc-vault-color-picker-shell[^}]*height:var\(--sc-height\)/);
  assert.match(css, /\.sc-vault-color-picker-shell[^}]*background:#000/);
  assert.match(css, /\.sc-vault-color-picker__viewport[^}]*padding:0/);
  assert.match(css, /\.sc-vault-color-picker__viewport[^}]*background:#000/);
  assert.match(css, /\.sc-vault-color-picker__viewport>\.sc-vault-color-row[^}]*justify-content:space-between/);
  assert.match(css, /\.sc-vault-color-picker__viewport>\.sc-vault-color-row[^}]*overflow-x:auto/);
  assert.match(css, /\.sc-vault-color-picker-shell[^}]*var\(--sc-medium-height\)/);
});

test("picker swatches reach the shell perimeter without white side gutters", () => {
  assert.match(css, /\.sc-vault-color-picker__viewport[^}]*padding:0/);
  assert.doesNotMatch(css, /\.sc-vault-color-picker__viewport[^}]*padding:0\s+var\(--sc-space\)/);
});

test("eyedropper is registered as a local icon and the Color Components guide records both variants", () => {
  assert.match(foundation, /eyedropper:/);
  assert.match(docs, /Color Picker Composition/);
  assert.match(docs, /split-left/);
  assert.match(docs, /eyedropper/);
});
