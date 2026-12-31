import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("snap accordion navigation takes its geometry from the global size-tier tokens", async () => {
  const css = await read("../studio-snap-accordion.css");
  assert.match(css, /\.sc-snap-rail\{[^}]*height:var\(--sc-height\)[^}]*border:var\(--sc-stroke\) solid var\(--sc-border\)[^}]*border-radius:var\(--sc-radius\)/);
  assert.match(css, /\.sc-snap-icon\{[^}]*width:var\(--sc-rail-size\)/);
  for (const token of ["--sc-font-size", "--sc-weight", "--sc-tracking", "--sc-case", "--sc-line", "--sc-text-stroke", "--sc-icon-size", "--sc-icon-stroke", "--sc-secondary"]) {
    assert.ok(css.includes(token), "missing shared token " + token);
  }
  assert.doesNotMatch(css, /font-size:\s*\d+px(?!\))/, "tab text size must come from the tier");
  assert.doesNotMatch(css, /(?:height|border):\s*(?:44|36|28|20|12)px/);
  assert.doesNotMatch(css, /--sc-(titanic|macro|supreme|standard|medium|compact|mini|micro)-height\s*:/);
});

test("snap accordion selectors are namespaced so they cannot collide with other components", async () => {
  const css = await read("../studio-snap-accordion.css");
  const selectors = css.replace(/\/\*[\s\S]*?\*\//g, "").split("{").slice(0, -1).map((chunk) => chunk.split("}").pop().trim()).filter((s) => s && !s.startsWith("@"));
  for (const group of selectors) for (const sel of group.split(",")) assert.match(sel.trim(), /\.sc-snap-/, "unscoped selector: " + sel);
  assert.match(css, /prefers-reduced-motion/);
});

test("snap accordion navigation script is valid, tier-scoped and exposes the engine", async () => {
  const js = await read("../studio-snap-accordion.js");
  const path = fileURLToPath(new URL("../studio-snap-accordion.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.ok(js.includes("StudioSnapAccordionNavigation"));
  assert.ok(js.includes("data-size', 'standard'") || js.includes('data-size", "standard"'));
  assert.ok(js.includes("sizeTierScope"));
  for (const mode of ["hard", "magnet", "spring", "momentum", "paged"]) assert.ok(js.includes("'" + mode + "'"), "missing mode " + mode);
  for (const key of ["ArrowLeft", "ArrowRight"]) assert.ok(js.includes(key));
  assert.ok(js.includes("snapchange"));
  assert.doesNotMatch(js, /window\.(NS|LGM)/);
});

test("snap accordion navigation is registered in Modules and loaded by index.html", async () => {
  const groups = await read("../library-groups.js");
  const modules = groups.slice(groups.indexOf('id: "modules"'), groups.indexOf('id: "number-controls"'));
  assert.ok(modules.includes('[data-primitive="StudioSnapAccordionNavigation"]'));
  assert.ok(modules.includes("StudioSnapAccordionNavigation:"));
  const html = await read("../index.html");
  assert.ok(html.includes("./studio-snap-accordion.css"));
  assert.ok(html.indexOf("./studio-snap-accordion.js") > -1);
  assert.ok(html.indexOf("./studio-snap-accordion.js") < html.indexOf("./library-groups.js"));
});
