import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Toolbox and SubToolbox reference specimens are mounted before intermodule grouping", async () => {
  const html = await read("../index.html");
  const at = (needle) => html.indexOf(needle);
  assert.ok(at('src="./toolbox-modules.js"') > at('src="./component-grid.js"'));
  assert.ok(at('src="./toolbox-modules.js"') < at('src="./library-groups.js"'));
  assert.ok(at('href="./toolbox-modules.css"') > at('href="./module-header-geometry.css"'));
});

test("the reference recreations use Supreme as their source-matched base tier and remain globally scalable", async () => {
  const script = await read("../toolbox-modules.js");
  for (const primitive of ["StudioToolboxModule", "StudioSubToolboxModule"]) {
    assert.match(script, new RegExp('dataset\\.primitive = "' + primitive + '"'));
  }
  assert.equal((script.match(/dataset\\.sizeTierScope = "composition"/g) || []).length, 2);
  assert.equal((script.match(/dataset\\.sizeTierBase = "supreme"/g) || []).length, 2);
  assert.match(script, /dataset\.sizeTierPolicy = "largest"/);
  assert.doesNotMatch(script, /data-fixed-size/);
});

test("main Toolbox recreates the ViewTube T0 desktop header geometry", async () => {
  const css = await read("../toolbox-modules.css");
  for (const [property, value] of [
    ["--vt-ref-toolbox-height", "80px"],
    ["--vt-ref-toolbox-stroke", "5px"],
    ["--vt-ref-toolbox-radius", "16px"],
    ["--vt-ref-toolbox-shadow", "10px"],
    ["--vt-ref-toolbox-title", "26px"],
    ["--vt-ref-toolbox-icon", "34px"]
  ]) assert.ok(css.includes(property + ":" + value), property + " must match ViewTube T0");
});

test("SubToolbox recreates the ViewTube T1 header geometry and keeps level-specific stroke", async () => {
  const css = await read("../toolbox-modules.css");
  for (const [property, value] of [
    ["--vt-ref-subtoolbox-height", "56px"],
    ["--vt-ref-subtoolbox-stroke", "4px"],
    ["--vt-ref-subtoolbox-radius", "12px"],
    ["--vt-ref-subtoolbox-shadow", "6px"],
    ["--vt-ref-subtoolbox-title", "20px"],
    ["--vt-ref-subtoolbox-icon", "28px"]
  ]) assert.ok(css.includes(property + ":" + value), property + " must match ViewTube T1");
});

test("all toolbox geometry dimensions use the same composition ratio, including type, rails, icons and borders", async () => {
  const css = await read("../toolbox-modules.css");
  assert.match(css, /height:calc\(var\(--vt-ref-toolbox-height\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /border-width:calc\(var\(--vt-ref-toolbox-stroke\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /font-size:calc\(var\(--vt-ref-toolbox-title\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /width:calc\(var\(--vt-ref-toolbox-icon\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /height:calc\(var\(--vt-ref-subtoolbox-height\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /border-width:calc\(var\(--vt-ref-subtoolbox-stroke\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /font-size:calc\(var\(--vt-ref-subtoolbox-title\) \* var\(--sc-composition-scale,1\)\)/);
  assert.match(css, /width:calc\(var\(--vt-ref-subtoolbox-icon\) \* var\(--sc-composition-scale,1\)\)/);
});

test("Toolbox and SubToolbox disclosure controls are keyboard accessible and independently operable", async () => {
  const script = await read("../toolbox-modules.js");
  assert.match(script, /aria-expanded=/);
  assert.match(script, /aria-controls=/);
  assert.match(script, /addEventListener\("click"/);
  assert.match(script, /addEventListener\("keydown"/);
  assert.match(script, /event\.key === "Enter" \|\| event\.key === " "/);
});

test("ViewTube Toolbox reference dimensions and level ownership are documented", async () => {
  const doc = await read("../docs/VIEWTUBE-TOOLBOX-MODULE-REFERENCE.md");
  assert.match(doc, /T0.*80px.*5px.*16px.*10px.*26px/s);
  assert.match(doc, /T1.*56px.*4px.*12px.*6px.*20px/s);
  assert.match(doc, /Supreme/);
  assert.match(doc, /composition scale/);
});
