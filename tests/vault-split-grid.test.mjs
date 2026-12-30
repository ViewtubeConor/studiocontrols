import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("vault split grid is a new composition registered once in the Compositions group", async () => {
  const [js, groups, index] = await Promise.all([read("../vault-split-grid.js"), read("../library-groups.js"), read("../index.html")]);
  assert.match(js, /data-primitive="StudioVaultSplitGrid"/);
  assert.match(groups, /id: "compositions"[\s\S]*?\[data-primitive="StudioVaultSplitGrid"\]/);
  assert.match(groups, /StudioVaultSplitGrid:\s*"Vault Split Rail Grid"/);
  assert.match(index, /href="\.\/vault-split-grid\.css"/);
  assert.match(index, /vault-asset-grid\.js"><\/script>\s*<script defer src="\.\/vault-split-grid\.js"/);
  assert.equal((index.match(/vault-split-grid\.js/g) || []).length, 1);
});

test("composition is built from the canonical building blocks", async () => {
  const js = await read("../vault-split-grid.js");
  assert.match(js, /StudioXCheckbox\.create\([\s\S]*?size: all \? "standard" : "supreme"/);
  assert.match(js, /sc-square-icon-button sc-square-icon-badge/);
  assert.match(js, /vt-studio-split-left-spectrum-tag/);
  assert.match(js, /StudioSpectrumTag\.createStudioSpectrumTag/);
  assert.match(js, /StudioThumbnailContainer\.create/);
  assert.match(js, /StudioIcon\.rail\("layout-grid", "start"\)/);
});

test("geometry follows the split-rail icon grid contract and global tier tokens", async () => {
  const css = await read("../vault-split-grid.css");
  assert.match(css, /\.vsg__head \{ height: calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/);
  assert.match(css, /grid-template-columns: subgrid/);
  assert.match(css, /--vsg-face: var\(--sc-supreme-height/);
  assert.match(css, /--vsg-badge: var\(--sc-standard-height/);
  assert.match(css, /grid-template-rows: var\(--vsg-badge\) minmax\(0, 1fr\)/);
  assert.doesNotMatch(css, /!important/);
  assert.doesNotMatch(css, /data-size="standard"/);
});

test("pin strip, two-line titles and 16:9 default", async () => {
  const [js, css] = await Promise.all([read("../vault-split-grid.js"), read("../vault-split-grid.css")]);
  assert.match(js, /PIN_PATH = "M21 9v6l-7-1-3 3V7l3 3 7-1zM11 12H3"/);
  assert.match(js, /ratio: "16:9"/);
  assert.match(js, /ratio: "16:9"/);
  assert.match(css, /-webkit-line-clamp: 2/);
  assert.match(css, /\.vsg__pin\[aria-pressed="true"\][^{]*\{ background: #000; color: #fff/);
  assert.match(js, /--vsg-col-title/);
});

test("pinning moves assets to the top without losing stable order", async () => {
  const js = await read("../vault-split-grid.js");
  assert.match(js, /state\.pinned\.has\(y\.a\.id\) - state\.pinned\.has\(x\.a\.id\)\) \|\| \(x\.i - y\.i\)/);
  assert.match(js, /aria-live/);
});

test("composition opts into the existing preserve-ratios resolver with immutable child origins", async () => {
  const js = await read("../vault-split-grid.js");
  assert.match(js, /sizeTierScope: "composition"/);
  assert.match(js, /sizeTierPolicy: "preserve-ratios"/);
  assert.match(js, /sizeTierBase: "standard"/);
  assert.match(js, /sizeTierReference: "standard"/);
  assert.match(js, /size: document\.querySelector\("#size-tier"\)\?\.value \|\| "standard"/);
  assert.match(js, /n\.dataset\.sizeTierOrigin = size/);
  assert.match(js, /n\.dataset\.sizeTierScaling = "preserve-ratio"/);
  assert.match(js, /getPropertyValue\("--sc-height"\)/);
  assert.match(js, /setProperty\("--vsg-face", face\)/);
  assert.match(js, /setProperty\("--vsg-badge", badge\)/);
  assert.doesNotMatch(js, /size:\s*"standard"\s*,\s*vtStudioComposition/);
});

test("the previous Vault Asset Grid source remains separate and is not replaced", async () => {
  const [js, css, index] = await Promise.all([
    read("../vault-asset-grid.js"),
    read("../vault-asset-grid.css"),
    read("../index.html")
  ]);
  assert.match(js, /data-primitive-family.*vault-asset-grid|primitiveFamily:\s*"vault-asset-grid"/);
  assert.match(css, /\.vault-assets/);
  assert.match(index, /href="\.\/vault-asset-grid\.css"/);
  assert.match(index, /src="\.\/vault-asset-grid\.js"/);
});


test("library composition removes the toolbar and retains the fixed 16:9 thumbnail ratio", async () => {
  const [js, css] = await Promise.all([read("../vault-split-grid.js"), read("../vault-split-grid.css")]);
  for (const token of ["vsg__toolbar", "vsg__ratio", "vsg__count"]) {
    assert.doesNotMatch(js, new RegExp(token));
    assert.doesNotMatch(css, new RegExp(token));
  }
  assert.match(js, /ratio: "16:9"/);
  assert.match(js, /root\.dataset\.ratio = state\.ratio/);
  assert.doesNotMatch(css, /\.vsg\[data-ratio="1:1"\]/);
});

test("title fitting waits until the grid is rendered and visibility changes schedule refitting", async () => {
  const js = await read("../vault-split-grid.js");
  const fit = js.match(/const fitTitleColumn = \(\) => \{([\s\S]*?)\n\};/);
  assert.ok(fit, "fitTitleColumn exists");
  assert.match(fit[1], /^\s*if \(!grid\.getClientRects\(\)\.length\) return;/);
  assert.match(js, /new ResizeObserver\(\(\) => \{[\s\S]*?scheduleMetrics\(\);[\s\S]*?\}\)\.observe\(root\)/);
  assert.match(js, /addEventListener\("toggle",[\s\S]*?e\.target\.contains\?\.\(root\)[\s\S]*?scheduleMetrics\(\)/);
});
