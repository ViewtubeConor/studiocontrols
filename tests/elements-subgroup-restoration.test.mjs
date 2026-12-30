import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const railCss = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");

test("Rail Elements subgroup restores the AM/PM toggle as a square-framed specimen", () => {
  assert.match(app, /data-rail-demo="ampm"/);
  assert.match(app, /createAmPmToggleRail\(/);
  assert.match(app, /AM\/PM TOGGLE/);
  assert.match(app, /data-rail-square="ampm"/);
});

test("Rail Elements subgroup keeps the newer download and four-arrow specimens", () => {
  assert.match(app, /data-rail-square="download"/);
  assert.match(app, /createDownloadButton\(/);
  assert.match(app, /data-rail-square="four-arrow"/);
  assert.match(app, /createToolboxTransformButton\(/);
  assert.match(app, /data-rail-square="four-arrow-spin"/);
  assert.match(app, /createToolboxTransformSpinButton\(/);
});

test("Rail Elements combined specimen uses the donor square frames", () => {
  assert.match(railCss, /\.sc-rail-element-square/);
  assert.match(railCss, /\.sc-chevron-button-square/);
  assert.match(railCss, /border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.match(railCss, /border-radius:\s*var\(--sc-radius\)/);
});
