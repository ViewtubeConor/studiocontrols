import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("pressed group rows use shared-boundary tier geometry and global text defaults", async () => {
  const css = await read("../studio-pressed-group.css");
  assert.match(css, /\.sc-pressed-row\{[^}]*height:var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-pressed-row\+\.sc-pressed-row\{[^}]*height:calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/);
  assert.match(css, /\.sc-pressed-group\{[^}]*display:flex;flex-direction:column/);
  for (const token of ["--sc-font-size", "--sc-weight", "--sc-tracking", "--sc-case", "--sc-line", "--sc-text-stroke", "--sc-stroke", "--sc-radius", "--sc-primary"]) {
    assert.ok(css.includes(token), "missing shared token " + token);
  }
  assert.doesNotMatch(css, /font-size:\s*\d/, "font size must come from the tier");
  assert.doesNotMatch(css, /font-weight:\s*\d/, "weight must come from --sc-weight");
  assert.doesNotMatch(css, /--sc-(titanic|macro|supreme|standard|medium|compact|mini|micro)-height\s*:/);
});

test("pressed shadow is 75% black mixed with 25% of the row's own fill, at 75% opacity", async () => {
  const css = await read("../studio-pressed-group.css");
  assert.ok(css.includes("--sc-pressed-shadow:color-mix(in srgb,color-mix(in srgb,#000 75%,var(--sc-pressed-row-fill) 25%) 75%,transparent)"));
});

test("top shadow overlaps the letters and the pressed label repositions", async () => {
  const css = await read("../studio-pressed-group.css");
  assert.match(css, /--sc-pressed-overlap:\.2/);
  assert.match(css, /--sc-pressed-band:calc\(/);
  assert.match(css, /\.sc-pressed-row::before\{[^}]*height:var\(--sc-pressed-band\)/);
  assert.match(css, /\.sc-pressed-row\[aria-checked="true"\] \.sc-pressed-label\{transform:translate\(var\(--sc-pressed-shift-x\),var\(--sc-pressed-shift-y\)\)\}/);
  assert.match(css, /prefers-reduced-motion/);
});

test("text movement and shadow animate quickly and the shadow is soft and multiplied", async () => {
  const css = await read("../studio-pressed-group.css");
  assert.match(css, /--sc-pressed-ms:220ms/);
  assert.match(css, /\.sc-pressed-label\{[^}]*transition:transform var\(--sc-pressed-ms\)/);
  assert.match(css, /::after\{[^}]*mix-blend-mode:multiply[^}]*transition:opacity var\(--sc-pressed-ms\)[^}]*transform var\(--sc-pressed-ms\)/);
  assert.match(css, /\.sc-pressed-row::before\{[^}]*linear-gradient\(to bottom,var\(--sc-pressed-shadow\)[^}]*transparent 100%\)/);
  assert.match(css, /\.sc-pressed-row::after\{[^}]*linear-gradient\(to right,var\(--sc-pressed-shadow\)[^}]*transparent 100%\)/);
  assert.match(css, /\[aria-checked="true"\]::before,\.sc-pressed-row\[aria-checked="true"\]::after\{opacity:1;transform:none\}/);
});

test("selected row transitions from the primary to the secondary fill", async () => {
  const css = await read("../studio-pressed-group.css");
  assert.ok(css.includes("--sc-pressed-selected:var(--sc-secondary)"));
  assert.match(css, /\.sc-pressed-row\[aria-checked="true"\]\{--sc-pressed-row-fill:var\(--sc-pressed-selected\)\}/);
  assert.match(css, /\.sc-pressed-row\{[^}]*background:var\(--sc-pressed-row-fill\)[^}]*transition:background-color var\(--sc-pressed-ms\)/);
});

test("pressed group is a radiogroup with roving focus and is registered in Buttons", async () => {
  const js = await read("../studio-pressed-group.js");
  assert.ok(js.includes("'radiogroup'"));
  assert.ok(js.includes('role="radio"'));
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End"]) assert.ok(js.includes(key), "missing key " + key);
  assert.ok(js.includes("pressedchange"));
  const path = fileURLToPath(new URL("../studio-pressed-group.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const groups = await read("../library-groups.js");
  const buttons = groups.slice(groups.indexOf('id: "buttons"'), groups.indexOf('id: "text-fields"'));
  assert.ok(buttons.includes('[data-primitive="StudioPressedButtonGroup"]'));
  const html = await read("../index.html");
  assert.ok(html.includes("./studio-pressed-group.css"));
  assert.ok(html.indexOf("./studio-pressed-group.js") < html.indexOf("./library-groups.js"));
});
