import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("rect switch track is a 2:1 split-left rail built from the shared tier tokens", async () => {
  const css = await read("../rect-switch.css");
  assert.match(css, /--sc-rect-switch-track:\s*calc\(var\(--sc-rail-size\) \* 2 \+ var\(--sc-stroke\)\)/);
  assert.match(css, /--sc-rect-switch-knob:\s*calc\(var\(--sc-rail-size\) - var\(--sc-stroke\) \* 2\)/);
  assert.match(css, /\.sc-split-shell\.sc-rect-switch\s*\{\s*grid-template-columns:\s*var\(--sc-rect-switch-track\) minmax\(0, 1fr\)/);
  assert.match(css, /\.sc-rect-switch__track\s*\{[^}]*border-right:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.doesNotMatch(css, /var\(--sc-height\)/, "geometry comes from rail-size and stroke only");
});

test("rect switch exposes split-left, centered, fixed-center and floating-center layouts", async () => {
  const js = await read("../rect-switch.js");
  for (const hook of ["role", "switchchange", "setChecked", "getChecked", "window.StudioRectSwitch", "dataset.layout", "startText", "endText", "fixed-center", "floating-center"]) {
    assert.ok(js.includes(hook), "missing " + hook);
  }
  for (const label of ["TAGS", "NOTES", "CENTERED SWITCH", "FIXED CENTER LABEL", "FLOATING FIXED CENTER LABEL"]) {
    assert.ok(js.includes('"' + label + '"'), "missing specimen " + label);
  }
  assert.doesNotMatch(js, /"SIZE"|"LIFECYCLE RIBBON"|"STATUS CHIPS"|"DIMENSIONS"/);
});

test("rect switch styles include centered switch and centered label treatments", async () => {
  const css = await read("../rect-switch.css");
  assert.match(css, /data-layout="center"/);
  assert.match(css, /data-layout="fixed-center"/);
  assert.match(css, /data-layout="floating-center"/);
  assert.match(css, /\.sc-rect-switch__center-label/);
});

test("page loads the rect switch stylesheet and script, and the script parses", async () => {
  const html = await read("../index.html");
  assert.ok(html.indexOf("./rect-switch.css") > html.indexOf("./studio-controls.css"));
  assert.ok(html.indexOf("./rect-switch.js") > html.indexOf("./app.js"));
  const path = fileURLToPath(new URL("../rect-switch.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
