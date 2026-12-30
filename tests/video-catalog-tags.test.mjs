import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const script = readFileSync(new URL("../video-catalog.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../video-catalog-dropdown.css", import.meta.url), "utf8");

test("video catalog tag renderer supports both 16px and 20px icon-spectrum brackets", () => {
  assert.match(script, /const tag = \(iconKind, label, ariaLabel, size = "16px"\)/);
  assert.match(script, /" is-20px"/);
  assert.match(script, /size === "20px"/);
});

test("video catalog dropdown subgroup no longer mounts the tag sizes specimen", () => {
  assert.doesNotMatch(script, /VIDEO CATALOG TAG SIZES/);
  assert.doesNotMatch(script, /createTagSizeSpecimen/);
  assert.doesNotMatch(script, /data-video-catalog-tag-size=/);
  assert.doesNotMatch(css, /sc-video-catalog-tag-size-specimen/);
});

test("20px video catalog tags use the ViewTube icon, padding, gap and radius bracket", () => {
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\.is-20px[\s\S]*?--vt-sl-tag-h:\s*20px/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\.is-20px[\s\S]*?--vt-sl-tag-radius:\s*5px/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\.is-20px[\s\S]*?--vt-sl-tag-font:\s*16px/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\.is-20px[\s\S]*?--vt-sl-tag-icon:\s*14px/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\.is-20px[\s\S]*?--vt-sl-tag-pad:\s*5px/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\.is-20px[\s\S]*?--vt-sl-tag-gap:\s*4px/);
});
