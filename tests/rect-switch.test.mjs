import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("rect switch retains shared 2:1 rail geometry and defines reverse-right and center layouts", async () => {
  const css = await read("../rect-switch.css");
  const baseRule = css.match(/\\.sc-rect-switch\\s*\\{([^}]+)\\}/)?.[1] ?? "";
  assert.match(css, /--sc-rect-switch-track:\\s*calc\\(var\\(--sc-rail-size\\) \\* 2 \\+ var\\(--sc-stroke\\)\\)/);
  assert.match(css, /--sc-rect-switch-knob:\\s*calc\\(var\\(--sc-rail-size\\) - var\\(--sc-stroke\\) \\* 2\\)/);
  assert.match(css, /\\.sc-split-shell\\.sc-rect-switch\\s*\\{\\s*grid-template-columns:\\s*var\\(--sc-rect-switch-track\\) minmax\\(0, 1fr\\)/);
  assert.match(css, /\\[data-layout="split-right"\\][\\s\\S]*?grid-template-columns:\\s*minmax\\(0, 1fr\\) var\\(--sc-rect-switch-track\\)/);
  assert.match(css, /\\[data-layout="split-right"\\][\\s\\S]*?border-left:\\s*var\\(--sc-stroke\\) solid var\\(--sc-border\\)/);
  assert.match(css, /\\[data-layout="center"\\][\\s\\S]*?grid-template-columns:\\s*minmax\\(0, 1fr\\) var\\(--sc-rect-switch-track\\) minmax\\(0, 1fr\\)/);
  assert.doesNotMatch(baseRule, /var\\(--sc-height\\)/, "track geometry comes from rail-size and stroke only");
});

test("rect switch exposes five requested specimen layouts and accessible switch behavior", async () => {
  const js = await read("../rect-switch.js");
  for (const hook of [
    "sc-control sc-split-shell sc-split-control sc-rect-switch",
    'root.setAttribute("role", "switch")',
    'root.setAttribute("aria-label", label)',
    "aria-checked",
    "switchchange",
    "setChecked",
    "getChecked",
    "window.StudioRectSwitch",
    'layout: "split-left"',
    'layout: "split-right"',
    'layout: "center"',
    'labelKind: "fixed"',
    'labelKind: "floating"',
    "data-rect-switch-examples",
  ]) assert.ok(js.includes(hook), "missing " + hook);
  for (const label of ["TAGS", "NOTES", "CENTER SWITCH", "FIXED CENTER", "FLOATING CENTER"]) {
    assert.ok(js.includes('label: "' + label + '"'), "missing specimen " + label);
  }
  for (const removed of ["SIZE", "LIFECYCLE RIBBON", "STATUS CHIPS", "DIMENSIONS"]) {
    assert.ok(!js.includes('label: "' + removed + '"'), "removed specimen remains: " + removed);
  }
});

test("page loads the rect switch stylesheet and script, and the script parses", async () => {
  const html = await read("../index.html");
  assert.ok(html.indexOf("./rect-switch.css") > html.indexOf("./studio-controls.css"));
  assert.ok(html.indexOf("./rect-switch.js") > html.indexOf("./app.js"));
  const path = fileURLToPath(new URL("../rect-switch.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});


test("fixed and floating center specimens use canonical StudioFieldLabel tags over the center switch layout", async () => {
  const js = await read("../rect-switch.js");
  const css = await read("../rect-switch.css");
  assert.match(js, /sc-fl--rect-switch-center/);
  assert.match(js, /data-label-kind/);
  assert.match(js, /sc-fl-tag/);
  assert.match(js, /placement: "top-center"/);
  assert.match(js, /layout: "center"[\s\S]*?labelKind: "fixed"/);
  assert.match(js, /layout: "center"[\s\S]*?labelKind: "floating"/);
  assert.doesNotMatch(js, /sc-rect-switch__center-label/);
  assert.match(css, /\.sc-fl--rect-switch-center\[data-label-kind="floating"\][\s\S]*?left:\s*50%/);
  assert.match(css, /\.sc-fl--rect-switch-center\[data-label-kind="floating"\]:focus-within[\s\S]*?translate:\s*-50% -50%/);
});


test("center switch aligns endpoint labels toward the rail with tier-scaled gaps and preserves secondary track fill", async () => {
  const css = await read("../rect-switch.css");
  assert.match(css, /endpoint--start\\s*\\{[^}]*justify-content:\\s*flex-end[^}]*padding-right:\\s*calc\\(var\\(--sc-height\\)\\*\\.090909\\)/s);
  assert.match(css, /endpoint--end\\s*\\{[^}]*justify-content:\\s*flex-start[^}]*padding-left:\\s*calc\\(var\\(--sc-height\\)\\*\\.090909\\)/s);
  assert.match(css, /data-layout="center"\\]\\s*>\\s*\\.sc-rect-switch__track\\s*\\{[^}]*background:\\s*var\\(--sc-secondary\\)/s);
  assert.match(css, /data-layout="center"\\]\\[aria-checked="true"\\][^}]*endpoint--start[^}]*background:\\s*color-mix\\(in srgb,\\s*var\\(--sc-primary\\)\\s*50%,\\s*white\\)/s);
  assert.match(css, /data-layout="center"\\]\\[aria-checked="false"\\][^}]*endpoint--end[^}]*background:\\s*color-mix\\(in srgb,\\s*var\\(--sc-primary\\)\\s*50%,\\s*white\\)/s);
});

test("rect switch labels and specimen spacing scale with the selected global tier", async () => {
  const css = await read("../rect-switch.css");
  assert.match(css, /padding-inline:\s*calc\(var\(--sc-height\)\*\.227273\)/);
  assert.match(css, /gap:\s*calc\(var\(--sc-height\)\*\.181818\)/);
  assert.match(css, /padding-inline:\s*calc\(var\(--sc-height\)\*\.181818\)/);
  assert.match(css, /padding-right:\s*calc\(var\(--sc-height\)\*\.090909\)/);
  assert.match(css, /padding-left:\s*calc\(var\(--sc-height\)\*\.090909\)/);
  assert.doesNotMatch(css, /padding-inline:\s*10px|padding-inline:\s*8px|padding-right:\s*4px|padding-left:\s*4px|gap:\s*8px/);
});
