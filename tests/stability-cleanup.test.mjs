import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");

test("chevron rotation has one authoritative 450ms override while preserving the base transition", () => {
  const overrides = [...css.matchAll(/\.sc-chevron\s*\{\s*transition:\s*rotate\s+450ms\s+ease;\s*\}/g)];
  assert.equal(overrides.length, 1, "duplicate identical 450ms chevron transition overrides should be consolidated");
  assert.match(css, /\.sc-chevron\s*\{[^}]*transition:\s*rotate\s+150ms\s+ease;/s, "base chevron transition remains defined");
});


test("text-input rails inherit the shared split-rail corner radii without duplicate family overrides", () => {
  assert.match(css, /\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.match(css, /\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
  assert.doesNotMatch(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.doesNotMatch(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
});
