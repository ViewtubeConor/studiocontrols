import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Toolbox and SubToolbox specimens mount after rendering and before intermodule grouping", async () => {
  const html = await read("../index.html");
  const at = (needle) => html.indexOf(needle);
  assert.ok(at('src="./toolbox-modules.js"') > at('src="./component-grid.js"'));
  assert.ok(at('src="./toolbox-modules.js"') < at('src="./library-groups.js"'));
  assert.ok(at('href="./toolbox-modules.css"') > at('href="./module-header-geometry.css"'));
});

test("both compositions use Supreme as their source-matched, scalable baseline", async () => {
  const script = await read("../toolbox-modules.js");
  assert.ok(script.includes('main.dataset.primitive = "StudioToolboxModule"'));
  assert.ok(script.includes('sub.dataset.primitive = "StudioSubToolboxModule"'));
  assert.equal((script.match(/dataset\.sizeTierScope = "composition"/g) || []).length, 2);
  assert.equal((script.match(/dataset\.sizeTierBase = "supreme"/g) || []).length, 2);
  assert.equal((script.match(/dataset\.sizeTierPolicy = "largest"/g) || []).length, 2);
  assert.doesNotMatch(script, /data-fixed-size/);
  assert.match(script, /dispatchEvent\(new Event\(['"]change['"]/);
});

test("main Toolbox matches the ViewTube T0 desktop geometry", async () => {
  const css = await read("../toolbox-modules.css");
  for (const declaration of [
    "--vt-ref-toolbox-height:80px",
    "--vt-ref-toolbox-stroke:5px",
    "--vt-ref-toolbox-radius:16px",
    "--vt-ref-toolbox-shadow:10px",
    "--vt-ref-toolbox-title:26px",
    "--vt-ref-toolbox-icon:34px"
  ]) assert.ok(css.includes(declaration), declaration);
});

test("SubToolbox matches the ViewTube T1 desktop geometry", async () => {
  const css = await read("../toolbox-modules.css");
  for (const declaration of [
    "--vt-ref-subtoolbox-height:56px",
    "--vt-ref-subtoolbox-stroke:4px",
    "--vt-ref-subtoolbox-radius:12px",
    "--vt-ref-subtoolbox-shadow:6px",
    "--vt-ref-subtoolbox-title:20px",
    "--vt-ref-subtoolbox-icon:28px"
  ]) assert.ok(css.includes(declaration), declaration);
});

test("height, border, typography and icon dimensions all use the same global composition ratio", async () => {
  const css = await read("../toolbox-modules.css");
  assert.match(css, /--vt-ref-scale:var\(--sc-composition-scale,1\)/);
  for (const expression of [
    /height:calc\(var\(--vt-ref-toolbox-height\) \* var\(--vt-ref-scale\)\)/,
    /border:calc\(var\(--vt-ref-toolbox-stroke\) \* var\(--vt-ref-scale\)\) solid/,
    /font-size:calc\(var\(--vt-ref-toolbox-title\) \* var\(--vt-ref-scale\)\)/,
    /width:calc\(var\(--vt-ref-toolbox-icon\) \* var\(--vt-ref-scale\)\)/,
    /height:calc\(var\(--vt-ref-subtoolbox-height\) \* var\(--vt-ref-scale\)\)/,
    /border:calc\(var\(--vt-ref-subtoolbox-stroke\) \* var\(--vt-ref-scale\)\) solid/,
    /font-size:calc\(var\(--vt-ref-subtoolbox-title\) \* var\(--vt-ref-scale\)\)/,
    /width:calc\(var\(--vt-ref-subtoolbox-icon\) \* var\(--vt-ref-scale\)\)/
  ]) assert.match(css, expression);
});

test("disclosure controls use native keyboard-operable buttons with independent targets", async () => {
  const script = await read("../toolbox-modules.js");
  assert.match(script, /<button class="sc-vt-module-toggle" type="button"/);
  assert.match(script, /aria-expanded=/);
  assert.match(script, /aria-controls=/);
  assert.match(script, /addEventListener\("click"/);
  assert.doesNotMatch(script, /addEventListener\("keydown"/);
});

test("the documented source geometry distinguishes structural shells from inner control tiers", async () => {
  const doc = await read("../docs/VIEWTUBE-TOOLBOX-MODULE-REFERENCE.md");
  assert.match(doc, /T0.*80px.*5px.*16px.*10px.*26px/s);
  assert.match(doc, /T1.*56px.*4px.*12px.*6px.*20px/s);
  assert.match(doc, /Supreme/);
  assert.match(doc, /composition scale/);
});
