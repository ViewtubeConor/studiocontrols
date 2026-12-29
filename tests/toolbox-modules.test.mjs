import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Toolbox specimens mount after component rendering and before intermodule grouping", async () => {
  const html = await read("../index.html");
  const at = (needle) => html.indexOf(needle);
  assert.ok(at('src="./studio-rail-elements.js"') < at('src="./toolbox-modules.js"'));
  assert.ok(at('src="./toolbox-modules.js"') > at('src="./component-grid.js"'));
  assert.ok(at('src="./toolbox-modules.js"') < at('src="./library-groups.js"'));
  assert.ok(at('href="./toolbox-modules.css"') > at('href="./module-header-geometry.css"'));
});

test("the main Toolbox and nested SubToolboxes declare responsive structural baselines", async () => {
  const script = await read("../toolbox-modules.js");
  const groups = await read("../library-groups.js");
  assert.match(groups, /StudioToolboxModule/);
  assert.match(groups, /StudioSubToolboxModule/);
  assert.match(script, /main\.dataset\.sizeTierBaseDesktop = "titanic"/);
  assert.match(script, /main\.dataset\.sizeTierBaseMobile = "macro"/);
  assert.match(script, /sub\.dataset\.sizeTierBaseDesktop = "macro"/);
  assert.match(script, /sub\.dataset\.sizeTierBaseMobile = "supreme"/);
  assert.match(script, /data-size-tier-base-desktop="macro" data-size-tier-base-mobile="supreme" data-size-tier-offset="-1"/);
  assert.doesNotMatch(script, /data-fixed-size/);
});

test("the global picker exposes all eight tiers and every tier is a composition baseline", async () => {
  const app = await read("../app.js");
  const html = await read("../index.html");
  assert.match(app, /SIZE_TIERS\s*=\s*Object\.freeze\(\["titanic",\s*"macro",\s*"supreme",\s*"standard",\s*"medium",\s*"compact",\s*"mini",\s*"micro"\]\)/);
  assert.match(app, /const SIZE_METRICS = Object.freeze/);
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(html.includes('<option value="' + tier + '"'), "missing global picker tier " + tier);
  }
});
test("global tier offsets cascade down through level one, two and three", async () => {
  const app = await read("../app.js");
  const script = await read("../toolbox-modules.js");
  assert.match(app, /selectedIndex \+ offset/);
  assert.match(app, /Math\.max\(0, Math\.min\(SIZE_TIERS\.length - 1/);
  assert.match(script, /data-size-tier-offset="-1"/);
  assert.match(script, /tierOffset\s*=\s*-2/);
  assert.match(script, /data-size-tier-offset="\$\{tierOffset - 1\}"/);
  assert.match(script, /sub\.dataset\.sizeTierOffset = "-1"/);
  assert.match(script, /tierOffset:-2/);
});
test("all Toolbox header geometry uses the exact active Studio tier tokens", async () => {
  const css = await read("../toolbox-modules.css");
  for (const token of ["--sc-height","--sc-stroke","--sc-radius","--sc-font-size","--sc-text-stroke","--sc-icon-size","--sc-icon-stroke"]) {
    assert.ok(css.includes("var(" + token + ")"), token);
  }
  assert.match(css, /\.sc-vt-toolbox-header,[\s\S]*grid-template-columns:var\(--sc-height\)/);
  assert.match(css, /\.sc-vt-subtoolbox-header[\s\S]*height:var\(--sc-height\)/);
});

test("composition ratios scale custom spacing and shadows rather than replacing tier tokens", async () => {
  const css = await read("../toolbox-modules.css");
  assert.match(css, /--vt-ref-scale:var\(--sc-composition-scale,1\)/);
  assert.match(css, /box-shadow:calc\(10px \* var\(--vt-ref-scale\)\)/);
  assert.match(css, /box-shadow:calc\(6px \* var\(--vt-ref-scale\)\)/);
});

test("main Toolbox and SubToolbox source geometry is documented", async () => {
  const doc = await read("../docs/VIEWTUBE-TOOLBOX-MODULE-REFERENCE.md");
  assert.match(doc, /T0.*80px.*5px.*16px.*10px.*26px/s);
  assert.match(doc, /T1.*56px.*4px.*12px.*6px.*20px/s);
  assert.match(doc, /composition scale/);
});

test("Toolbox and SubToolbox disclosure controls reuse the canonical transform rail Element", async () => {
  const script = await read("../toolbox-modules.js");
  const rail = await read("../studio-rail-elements.js");
  const css = await read("../toolbox-modules.css");
  assert.match(script, /createToolboxTransformButton/);
  assert.match(script, /data-vt-demo-toggle-mount/);
  assert.match(script, /aria-controls/);
  assert.match(script, /getAttribute\("aria-expanded"\)/);
  assert.doesNotMatch(script, /function expandIcon/);
  assert.doesNotMatch(css, /sc-vt-disclosure-stack|sc-vt-disclosure-icon/);
  assert.match(rail, /createToolboxTransformButton/);
  const factory = rail.slice(rail.indexOf("function createToolboxTransformButton"), rail.indexOf("// Canonical two-section AM/PM split rail."));
  assert.doesNotMatch(factory, /aria-pressed/);
});

test("active Studio primary and secondary colors own module faces and strokes", async () => {
  const css = await read("../toolbox-modules.css");
  assert.match(css, /var\(--sc-primary\)/);
  assert.match(css, /var\(--sc-secondary\)/);
  assert.doesNotMatch(css, /border(?:-color)?:[^;]*#000/i);
});

test("two-column Toolbox rows stretch to equal height and preserve header-divider geometry", async () => {
  const css = await read("../toolbox-modules.css");
  assert.match(css, /\.sc-vt-toolbox-grid[\s\S]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /grid-auto-rows:1fr/);
  assert.match(css, /\.sc-vt-toolbox-header::after[\s\S]*height:var\(--sc-stroke\)/);
  assert.match(css, /\.sc-vt-subtoolbox-header::after[\s\S]*height:var\(--sc-stroke\)/);
  assert.match(css, /\.sc-vt-module-content[\s\S]*grid-template-rows:1fr/);
});

test("Level 0 through Level 3 examples include frames, select controls and actions", async () => {
  const script = await read("../toolbox-modules.js");
  const css = await read("../toolbox-modules.css");
  assert.match(script, /LEVEL 0/);
  assert.match(script, /data-vt-demo-level="1"/);
  assert.match(script, /data-vt-demo-level="2"/);
  assert.match(script, /data-vt-demo-level="3"/);
  assert.match(script, /<select/);
  assert.match(script, /sc-vt-action/);
  assert.match(css, /\.sc-vt-level-2[\s\S]*border:var\(--sc-stroke\)/);
  assert.match(css, /\.sc-vt-level-2-actions[\s\S]*height:var\(--sc-height\)/);
});

test("the header divider remains at the same header edge in both disclosure states", async () => {
  const css = await read("../toolbox-modules.css");
  assert.match(css, /\.sc-vt-toolbox-header::after/);
  assert.match(css, /\.sc-vt-subtoolbox-header::after/);
  assert.match(css, /data-open="false"[\s\S]*grid-template-rows:0fr/);
  assert.doesNotMatch(css, /data-open="false"[^}]*border-bottom:\s*0/);
});
