import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("four word-toggle layouts share one source function and Bar Toggle retains numeric state", async () => {
  const js = await read("../word-toggles.js");
  const css = await read("../studio-controls.css");
  const html = await read("../index.html");
  assert.equal((js.match(/function createWordControl\(/g) || []).length, 1);
  for (const label of ["Left Side Toggle", "Right Side Toggle", "Arrow Toggle", "Double Side Toggle", "Bar Toggle"]) assert.ok(js.includes(label), "missing " + label);
  for (const specimen of ['["Left Side Toggle", "left"', '["Right Side Toggle", "right"', '["Arrow Toggle", "arrow"', '["Double Side Toggle", "double"']) assert.ok(js.includes(specimen), "missing " + specimen);
  assert.ok(js.includes("function barToggle("));
  assert.ok(js.includes("aria-valuemin") && js.includes("aria-valuemax") && js.includes("aria-valuenow"));
  assert.ok(js.includes("wordchange") && js.includes("barchange"));
  assert.ok(html.includes('<script defer src="./word-toggles.js"></script>'));
  assert.ok(css.includes(".sc-word-control") && css.includes(".sc-bar-toggle"));
  assert.ok(css.includes("prefers-reduced-motion"));
});
test("toggles inherit the five global tiers, pair colors, focus and chevron motion", async () => {
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) assert.ok(tokens.includes("--sc-" + tier + "-height"));
  for (const value of ["var(--sc-height)", "var(--sc-primary)", "var(--sc-secondary)", "outline:var(--sc-focus) solid var(--sc-secondary)", "transition:transform 450ms ease"]) assert.ok(css.includes(value), "missing " + value);
});
test("toggle source parses as browser JavaScript", async () => {
  const path = fileURLToPath(new URL("../word-toggles.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});