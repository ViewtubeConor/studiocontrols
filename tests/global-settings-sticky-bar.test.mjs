import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("all global and library-group settings live in one horizontally scrollable settings bar", async () => {
  const html = await read("../index.html");
  const bar = html.match(/<nav class="sc-controls[^"]*"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(bar, "global settings bar should be a single navigation container");
  for (const label of ["GLOBAL SIZE","TEXT FORMAT","PAIR A / PRIMARY","PAIR B / SECONDARY","FOCUS MODE","STROKE","MODULE HEADER TONE","BUTTONS","TEXT FIELDS","ELEMENTS","MODULES","NUMBER CONTROLS","SWITCHES AND TOGGLES","DROPDOWNS","TAGS AND BADGES","COMPOSITIONS"]) {
    assert.ok(bar[1].includes(label), "missing setting control: " + label);
  }
  assert.equal((html.match(/class="sc-controls/g) || []).length, 1);
});

test("global size is a Studio split-left dropdown and text format is a right-rail cycling toggle", async () => {
  const html = await read("../index.html");
  assert.match(html, /id="global-size-setting"[^>]*data-setting="size"[^>]*data-split="left"/);
  assert.match(html, /data-setting-trigger="size"/);
  assert.match(html, /id="text-format-toggle"[^>]*data-setting-toggle="text-format"[^>]*data-split="right"/);
  assert.match(html, /data-text-format-value/);
  assert.match(html, /data-setting-options="size"/);
});

test("every remaining setting is rendered as a Studio dropdown with accessible listbox options", async () => {
  const html = await read("../index.html");
  const controls = ["pair-a","pair-b","focus-mode","stroke","header-tone","buttons","text-fields","elements","modules","number-controls","controls","dropdowns","tags-badges","compositions"];
  for (const setting of controls) {
    assert.match(html, new RegExp('data-setting="' + setting + '"'));
    assert.match(html, new RegExp('data-setting-options="' + setting + '"'));
  }
  assert.match(html, /role="listbox"/);
  assert.match(html, /role="option"/);
});

test("settings bar sticks after its natural position and scrolls horizontally without wrapping", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-controls\s*\{[^}]*position:\s*sticky/);
  assert.match(css, /\.sc-controls\s*\{[^}]*top:\s*0/);
  assert.match(css, /\.sc-controls\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(css, /\.sc-controls\s*\{[^}]*flex-wrap:\s*nowrap/);
  assert.match(css, /\.sc-controls\s*\{[^}]*z-index:/);
});

test("global setting choices update the existing canonical tier, palette, focus, stroke, tone and group navigation contracts", async () => {
  const app = await read("../app.js");
  assert.match(app, /data-setting-trigger/);
  assert.match(app, /applyTier\(/);
  assert.match(app, /applyPalette\(/);
  assert.match(app, /applyFocusMode\(/);
  assert.match(app, /applyTone\(/);
  assert.match(app, /data-setting-toggle="text-format"/);
  assert.match(app, /scrollIntoView/);
  assert.match(app, /--sc-stroke/);
});
