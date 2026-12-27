import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("all global and library-group settings mount into one horizontal settings bar", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  assert.match(html, /<nav class="sc-controls sc-settings-bar" id="global-settings-bar"/);
  assert.equal((html.match(/id="global-settings-bar"/g) || []).length, 1);
  for (const label of ["GLOBAL SIZE","TEXT FORMAT","PAIR A / PRIMARY","PAIR B / SECONDARY","FOCUS MODE","STROKE","MODULE HEADER TONE","BUTTONS","TEXT FIELDS","ELEMENTS","MODULES","NUMBER CONTROLS","SWITCHES AND TOGGLES","DROPDOWNS","TAGS AND BADGES","COMPOSITIONS"]) {
    assert.ok(app.includes(label), "missing settings-bar control: " + label);
  }
  assert.match(app, /bar\.innerHTML\s*=\s*\[/);
});

test("global size is built as a Studio split-left dropdown and text format is a right-rail cycling toggle", async () => {
  const app = await read("../app.js");
  assert.match(app, /setting:"size",split:"left"/);
  assert.match(app, /data-setting-trigger="\$\{setting\}"/);
  assert.match(app, /id:"global-size-setting"/);
  assert.match(app, /id="text-format-toggle"/);
  assert.match(app, /data-setting-toggle="text-format"/);
  assert.match(app, /data-split="right"/);
  assert.match(app, /function cycleTextFormat\(toggle\)/);
  assert.match(app, /applyTextFormat\(format\)/);
});

test("remaining settings are Studio dropdowns and library-group menus are populated from live specimens", async () => {
  const app = await read("../app.js");
  for (const setting of ["pair-a","pair-b","focus-mode","stroke","header-tone","buttons","text-fields","elements","modules","number-controls","controls","dropdowns","tags-badges","compositions"]) {
    assert.ok(app.includes('setting:"' + setting + '"') || app.includes('["' + setting + '"'), "missing dropdown setting: " + setting);
  }
  assert.match(app, /role="listbox"/);
  assert.match(app, /role="option"/);
  assert.match(app, /function populateGroupSettingOptions\(dropdown\)/);
  assert.match(app, /\.sc-library-subgroup/);
});

test("settings bar sticks at its natural scroll position and scrolls horizontally without wrapping", async () => {
  const css = await read("../studio-controls.css");
  const rule = css.match(/\.sc-controls\.sc-settings-bar\s*\{([^}]+)\}/);
  assert.ok(rule, "settings bar needs a dedicated layout rule");
  for (const declaration of ["position:sticky","top:0","overflow-x:auto","flex-wrap:nowrap","z-index:620"]) {
    assert.ok(rule[1].includes(declaration), "missing sticky bar declaration: " + declaration);
  }
  assert.match(css, /scroll-margin-top:76px/);
});

test("global settings reuse the existing size, palette, focus and tone systems and scale stroke at every tier", async () => {
  const app = await read("../app.js");
  const tokens = await read("../tokens.css");
  assert.match(app, /applyTier\(value\)/);
  assert.match(app, /applyPalette\(\)/);
  assert.match(app, /applyFocusMode\(value\)/);
  assert.match(app, /applyTone\(value\)/);
  assert.match(app, /function applyStroke\(scale\)/);
  assert.match(app, /--sc-stroke-scale/);
  assert.equal((tokens.match(/--sc-stroke: calc\(var\(--sc-[a-z]+-stroke\) \* var\(--sc-stroke-scale, 1\)\)/g) || []).length, 24);
});
