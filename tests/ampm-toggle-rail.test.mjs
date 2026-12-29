import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const railJs = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const specimenJs = readFileSync(new URL("../studio-rail-elements-specimen.js", import.meta.url), "utf8");
const publishJs = readFileSync(new URL("../publish-bar.js", import.meta.url), "utf8");
const publishCss = readFileSync(new URL("../publish-bar.css", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("AM/PM toggle is a canonical rail element with exclusive, accessible options", () => {
  assert.match(railJs, /function createAmPmToggleRail\(/);
  assert.match(railJs, /rail\.dataset\.railElement = "ampm-toggle"/);
  assert.match(railJs, /dataset\\.half = option/);
  assert.match(railJs, /aria-pressed/);
  assert.match(railJs, /createAmPmToggleRail/);
});

test("AM/PM rail uses shared tier geometry and selected-state styling", () => {
  assert.match(railCss, /\.sc-ampm-toggle-rail/);
  assert.match(railCss, /var\(--sc-stroke\)/);
  assert.match(railCss, /var\(--sc-font-size\)/);
  assert.match(railCss, /aria-pressed=["']true["']/);
  assert.doesNotMatch(railCss, /--sc-(micro|mini|compact|medium|standard|supreme|macro|titanic)-/);
});

test("Rail Elements inventory includes a standalone AM/PM element specimen", () => {
  assert.match(specimenJs, /section\\.dataset\\.primitive = "StudioRailElements"/);
  assert.match(specimenJs, /createAmPmToggleRail/);
  assert.match(specimenJs, /AM\/PM TOGGLE RAIL/);
  assert.match(index, /studio-rail-elements-specimen\.js/);
});

test("Publisher Bar consumes the canonical AM/PM rail instead of owning separate buttons", () => {
  assert.match(publishJs, /createAmPmToggleRail/);
  assert.doesNotMatch(publishJs, /<button[^>]+data-half=["']AM["'][^>]*>AM<\/button>/);
  assert.doesNotMatch(publishCss, /\.pb-stack \[data-half\]\[aria-pressed=["']true["']\]/);
});
