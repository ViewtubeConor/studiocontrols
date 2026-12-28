import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
const railCss = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");

test("chevron rotation is owned by the unified rail stylesheet at 150ms", () => {
  assert.match(railCss, /transition:rotate 150ms ease/);
  assert.doesNotMatch(css, /transition:rotate 450ms ease/);
});

test("chevron drop-rise animation has one canonical keyframe definition", () => {
  const keyframes = [...railCss.matchAll(/@keyframes\s+sc-chevron-drop-rise\s*\{/g)];
  assert.equal(keyframes.length, 1, "same-name global keyframes are last-definition-wins; keep only the effective definition");
  const effective = railCss.slice(keyframes[0].index);
  assert.match(effective, /35%\s*\{\s*translate:0 2px/);
  assert.doesNotMatch(css, /@keyframes\s+sc-chevron-drop-rise/);
});

test("chevron open and press states each have one generic rule while split rails keep their specific timing", () => {
  assert.match(railCss, /animation:sc-chevron-drop-rise 180ms ease/);
  assert.match(railCss, /\.sc-dropdown-trigger:active \.sc-chevron/);
  assert.doesNotMatch(css, /animation:sc-chevron-drop-rise 360ms ease/);
});


test("text-input rails inherit the shared split-rail corner radii without duplicate family overrides", () => {
  assert.match(css, /\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.match(css, /\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
  assert.doesNotMatch(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.doesNotMatch(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
});
