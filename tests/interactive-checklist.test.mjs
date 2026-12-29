import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("interactive checklist composition and standalone progress bar are registered in their primary groups", async () => {
  const groups = await read("../library-groups.js");
  assert.ok(groups.includes('[data-primitive="StudioChecklistProgressBar"]'));
  assert.ok(groups.includes('[data-primitive="StudioInteractiveChecklist"]'));
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "modules"'));
  const compositions = groups.slice(groups.indexOf('id: "compositions"'));
  assert.match(elements, /StudioChecklistProgressBar/);
  assert.match(compositions, /StudioInteractiveChecklist/);
});

test("checklist preserves its Medium subtitle and Supreme checkbox origins, 20px spectrum badges and scalable 32px progress bar", async () => {
  const js = await read("../interactive-checklist.js");
  const css = await read("../interactive-checklist.css");
  assert.match(js, /size: "supreme"/);
  assert.match(js, /data-size="medium" data-size-tier-origin="medium" data-size-tier-scaling="preserve-ratio"/);
  assert.match(js, /size: "20px"/);
  assert.match(css, /height: calc\(32px \* var\(--sc-checklist-scale, 1\)\)/);
  assert.match(css, /font-size: calc\(14\.8px \* var\(--sc-checklist-scale, 1\)\)/);
  assert.match(css, /line-height: \.95/);
  assert.match(css, /transition: width 180ms ease-out/);
});

test("checklist uses the canonical double-split shell, production X checkbox and live progress semantics", async () => {
  const js = await read("../interactive-checklist.js");
  assert.match(js, /data-split="double"/);
  assert.match(js, /StudioXCheckbox\.create/);
  assert.match(js, /setAttribute\("role", "progressbar"\)/);
  assert.match(js, /aria-valuenow/);
  assert.match(js, /StudioRailElements\.createIconButton/);
});

test("interactive checklist script parses and loads after its primitive dependencies", async () => {
  const scriptPath = fileURLToPath(new URL("../interactive-checklist.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const html = await read("../index.html");
  assert.ok(html.indexOf("./binary-controls.js") < html.indexOf("./interactive-checklist.js"));
  assert.ok(html.indexOf("./spectrum-tags.js") < html.indexOf("./interactive-checklist.js"));
  assert.ok(html.indexOf("./interactive-checklist.js") < html.indexOf("./library-groups.js"));
});


test("checklist first row has a tier-scaled inset below the module header divider", async () => {
  const css = await read("../interactive-checklist.css");
  assert.match(css, /\.sc-checklist-list\s*\{[^}]*padding-top:\s*calc\(8px\s*\*\s*var\(--sc-checklist-scale,\s*1\)\)/s);
});
