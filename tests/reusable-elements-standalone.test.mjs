import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../studio-reusable-elements.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("../studio-reusable-elements.css", import.meta.url), "utf8");
const canonicalStyles = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const sliderGeometry = readFileSync(new URL("../slider-geometry.css", import.meta.url), "utf8");
const sliderInputStyles = readFileSync(new URL("../studio-slider-input.css", import.meta.url), "utf8");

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

test("standalone element geometry is owned by canonical family styles, not gallery overrides", () => {
  assert.doesNotMatch(styles, /standalone-readout|standalone-bar-cell|standalone-word-label/);
  assert.match(canonicalStyles, /\.sc-bar-cell\[data-standalone-element="true"\]/);
  assert.match(canonicalStyles, /\.sc-number-face\[data-standalone-element="true"\]/);
  assert.match(canonicalStyles, /\.sc-face\[data-standalone-element="true"\]/);
});

test("bar-toggle cells retain canonical tier geometry when rendered without a track", () => {
  assert.match(source, /firstCell\.dataset\.standaloneElement = "true"/);
  assert.match(canonicalStyles, /\.sc-bar-cell\[data-standalone-element="true"\][\s\S]*?--sc-bar-width:calc\(var\(--sc-font-size\)\*\.4\)/);
  assert.match(canonicalStyles, /--sc-bar-height:calc\(var\(--sc-font-size\)\*\.75\)/);
});

test("readout standalone geometry remains owned by canonical slider family styles", () => {
  assert.match(source, /valueRail\.dataset\.standaloneElement = "true"/);
  assert.match(source, /valueField\.dataset\.standaloneElement = "true"/);
  assert.match(sliderGeometry, /\.sc-slider-readout\[data-standalone-element="true"\]/);
  assert.match(sliderInputStyles, /\.sc-slider-input__field-shell\[data-standalone-element="true"\]/);
});

test("detached number and button faces retain source-owned visual contracts", () => {
  assert.match(source, /face\.dataset\.standaloneElement = "true"/);
  assert.match(canonicalStyles, /\.sc-number-face\[data-standalone-element="true"\]/);
  assert.match(canonicalStyles, /\.sc-face\[data-standalone-element="true"\]/);
  assert.match(canonicalStyles, /\.sc-labeled-double-side-toggle__label\[data-standalone-element="true"\]/);
});

test("standalone slider value input displays the canonical input shell, not a detached input node", () => {
  assert.match(source, /input\.querySelector\("\.sc-slider-input__field-shell"\)/);
  assert.match(source, /valueField\.dataset\.standaloneElement = "true"/);
  assert.match(source, /"Slider Value Input"/);
});
