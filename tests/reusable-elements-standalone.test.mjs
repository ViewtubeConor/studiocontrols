import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../studio-reusable-elements.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("../studio-reusable-elements.css", import.meta.url), "utf8");
const canonicalStyles = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("Reusable Elements does not catalogue compositions as individual elements", () => {
  assert.doesNotMatch(source, /double-split-icon-rail|Complete Slider Track Section|slider-track-section/);
});

test("standalone previews do not hide siblings inside production controls", () => {
  assert.doesNotMatch(source, /hideSiblings/);
  assert.match(source, /stage\.append\(preview\)/);
  assert.match(source, /preview\.dataset\.elementPreview = id/);
});

test("slider readouts are mounted as their own canonical elements", () => {
  assert.match(source, /elementRow\(\s*"slider-value-rail"[\s\S]*?valueRail[\s\S]*?\);/);
  assert.match(source, /elementRow\(\s*"slider-value-input-rail"[\s\S]*?valueField[\s\S]*?\);/);
  assert.match(source, /inputRow\.append\(inputDescription\)/);
});

test("toggle specimens mount individual cells rather than their parent compositions", () => {
  assert.match(source, /elementRow\(\s*"bar-toggle-cell"[\s\S]*?firstCell[\s\S]*?\);/);
  assert.match(source, /elementRow\(\s*"word-toggle-label-cell"[\s\S]*?label[\s\S]*?\);/);
  assert.match(source, /label\.removeAttribute\("aria-hidden"\)/);
});

test("standalone element geometry is owned by the element preview layer without changing canonical source CSS", () => {
  assert.match(styles, /sc-reusable-element__standalone-readout/);
  assert.match(styles, /sc-reusable-element__standalone-bar-cell/);
  assert.match(styles, /sc-reusable-element__standalone-word-label/);
});

test("bar-toggle cells retain canonical tier geometry when rendered without a track", () => {
  assert.match(source, /firstCell\.dataset\.standaloneElement = "true"/);
  assert.match(canonicalStyles, /\.sc-bar-cell\[data-standalone-element="true"\][\s\S]*?--sc-bar-width:calc\(var\(--sc-font-size\)\*\.4\)/);
  assert.match(canonicalStyles, /--sc-bar-height:calc\(var\(--sc-font-size\)\*\.75\)/);
});
