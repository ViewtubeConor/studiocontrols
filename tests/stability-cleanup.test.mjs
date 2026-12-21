import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");

test("chevron rotation is owned by one base rule at the final 450ms duration", () => {
  const rules = [...css.matchAll(/(?:^|\n)\.sc-chevron\s*\{([^}]*)\}/g)];
  assert.equal(rules.length, 1, "chevron should not need competing base and correction rules");
  assert.match(rules[0][1], /transition:\s*rotate\s+450ms\s+ease/);
});

test("chevron drop-rise animation has one canonical keyframe definition", () => {
  const keyframes = [...css.matchAll(/@keyframes\s+sc-chevron-drop-rise\s*\{/g)];
  assert.equal(keyframes.length, 1, "same-name global keyframes are last-definition-wins; keep only the effective definition");
  const effective = css.slice(keyframes[0].index);
  assert.match(effective, /35%\s*\{\s*translate:0 calc\(var\(--sc-height\)\*\.3409\)/);
});

test("chevron open and press states each have one generic rule while split rails keep their specific timing", () => {
  const openRules = [...css.matchAll(/(?:^|\n)\.sc-dropdown\[data-open="true"\]\s+\.sc-chevron,\s*\.sc-collapsing\[open\]\s+\.sc-chevron\s*\{([^}]*)\}/g)];
  const pressRules = [...css.matchAll(/(?:^|\n)\.sc-dropdown-trigger:active\s+\.sc-chevron,\s*\.sc-collapsing\s*>\s*summary:active\s+\.sc-chevron\s*\{/g)];
  assert.equal(openRules.length, 1, "generic open-state overrides should be consolidated");
  assert.equal(pressRules.length, 1, "duplicate press-state animation rules should be consolidated");
  assert.match(openRules[0][1], /animation:sc-chevron-drop-rise 360ms ease/);
  assert.match(css, /\\.sc-dropdown\[data-open="true"\] \\.sc-dropdown-trigger \[data-chevron-rail="true"\] > svg,[\s\S]*?animation:sc-chevron-drop-rise 180ms ease/);
});


test("text-input rails inherit the shared split-rail corner radii without duplicate family overrides", () => {
  assert.match(css, /\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.match(css, /\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
  assert.doesNotMatch(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.doesNotMatch(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
});
