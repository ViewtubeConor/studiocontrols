import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("continuous Toolbox Transform is a distinct subgroup 03 rail specimen", async () => {
  const source = await read("../studio-rail-elements.js");
  assert.match(source, /function createToolboxTransformSpinButton/);
  assert.match(source, /button\.dataset\.spinning\s*=\s*["']true["']/);
  assert.match(source, /toolbox-transform-spin-rail-button/);\n  assert.match(source, /Rotating Four-Arrow Rail Button/);\n  assert.match(source, /createToolboxTransformSpinButton\(/);
  assert.match(source, /Toolbox Transform Spin Rail Button/);
  assert.match(source, /spinning:\s*true/);\n  assert.match(source, /sc-rail-element--toolbox-transform-spin/);
  assert.match(source, /toolbox-spin-fade-loop-1200ms/);
  assert.match(source, /section\.dataset\.subgroup\s*=\s*["']03["']/);
});

test("continuous Toolbox Transform rotates one full turn and cross-fades in both directions", async () => {
  const css = await read("../studio-rail-elements.css");
  assert.match(css, /@keyframes\s+sc-toolbox-transform-spin-fade-stack/);
  assert.match(css, /rotate\(45deg\)[\s\S]*?rotate\(405deg\)/);
  assert.match(css, /@keyframes\s+sc-toolbox-transform-spin-fade-outward/);
  assert.match(css, /@keyframes\s+sc-toolbox-transform-spin-fade-inward/);
  assert.match(css, /animation:\s*sc-toolbox-transform-spin-fade-stack\s+1200ms\s+linear\s+infinite/);
  assert.match(css, /animation:\s*sc-toolbox-transform-spin-fade-outward\s+1200ms\s+ease-in-out\s+infinite/);
  assert.match(css, /animation:\s*sc-toolbox-transform-spin-fade-inward\s+1200ms\s+ease-in-out\s+infinite/);
  assert.match(css, /prefers-reduced-motion:reduce[\s\S]*?data-spinning=["']true["'][\s\S]*?animation:\s*none/);
});

test("continuous specimen preserves canonical rail geometry and shared icon sizing", async () => {
  const css = await read("../studio-rail-elements.css");
  assert.match(css, /\.sc-rail-element--toolbox-transform\s*\{[\s\S]*?aspect-ratio:\s*1\s*\/\s*1/);\n  assert.match(css, /\.sc-rail-element--toolbox-transform-spin\s*\{[\s\S]*?visibility:\s*visible/);
  assert.match(css, /\.sc-toolbox-transform-stack\s*\{[\s\S]*?width:\s*var\(--sc-icon-size\)/);
  assert.match(css, /stroke-width:\s*var\(--sc-icon-stroke\)/);
});
