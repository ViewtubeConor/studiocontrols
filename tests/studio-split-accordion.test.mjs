import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("split accordion reads the global tier tokens and defines no tier values of its own", async () => {
  const css = await read("../studio-split-accordion.css");
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-text-stroke", "--sc-weight", "--sc-case", "--sc-tracking", "--sc-line", "--sc-primary", "--sc-secondary", "--sc-focus-ratio"]) {
    assert.ok(css.includes(token), "missing shared token " + token);
  }
  assert.doesNotMatch(css, /--vt-/, "React-library tokens must not leak in");
  assert.doesNotMatch(css, /data-size=/, "tiers must come from the global tokens");
  assert.doesNotMatch(css, /font-weight:\s*\d/);
  assert.doesNotMatch(css, /--sc-(titanic|macro|supreme|standard|medium|compact|mini|micro)-height\s*:/);
});

test("every split accordion selector is scoped to .sc-split-accordion", async () => {
  const css = (await read("../studio-split-accordion.css")).replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]*\{/g, "").replace(/@keyframes[^{]*\{/g, "");
  const selectors = css.split("}").map((chunk) => chunk.split("{")[0].trim()).filter((s) => s && !/^\d|^from|^to/.test(s));
  for (const selector of selectors) {
    for (const part of selector.split(",")) assert.ok(part.trim().startsWith(".sc-split-accordion"), "unscoped selector: " + part.trim());
  }
});

test("split accordion keeps the train motion, tab semantics and keyboard contract", async () => {
  const js = await read("../studio-split-accordion.js");
  for (const needle of ["planTrain", "trainWidthsAt", "easeTrainInverse", "openPanelWidth", "role', 'tablist'", 'role="tab"', 'role="tabpanel"', "aria-expanded", "aria-controls", "ArrowRight", "Home", "End", "prefers-reduced-motion", "accordionchange", "pointerType !== 'mouse'"]) {
    assert.ok(js.includes(needle), "missing " + needle);
  }
  const path = fileURLToPath(new URL("../studio-split-accordion.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("split accordion train maths: rightmost default, panel width and departure order", async () => {
  const source = await read("../studio-split-accordion.js");
  globalThis.document = { readyState: "complete", querySelector: () => null, addEventListener() {} };
  (0, eval)(source);
  const api = globalThis.StudioSplitAccordion;
  assert.equal(api.easeTrain(0), 0);
  assert.equal(api.easeTrain(1), 1);
  assert.equal(api.openPanelWidth(300, 3, 38, 3), 300 - 3 * 38 - 6);
  assert.equal(api.openPanelWidth(50, 3, 38, 3), 38);
  const from = [38, 38, 38 + 100];
  const to = [38 + 100, 38, 38];
  const plan = api.planTrain(from, to, 38, 3, 1000);
  assert.equal(plan.delays.length, 3);
  assert.ok(plan.totalDuration >= 1000);
  delete globalThis.document;
  delete globalThis.StudioSplitAccordion;
});

test("split accordion is registered in Modules and loaded before library-groups", async () => {
  const groups = await read("../library-groups.js");
  const modules = groups.slice(groups.indexOf('id: "modules"'), groups.indexOf('id: "number-controls"'));
  assert.ok(modules.includes('[data-primitive="StudioSplitAccordion"]'));
  const html = await read("../index.html");
  assert.ok(html.includes("./studio-split-accordion.css"));
  assert.ok(html.indexOf("./studio-split-accordion.js") < html.indexOf("./library-groups.js"));
});
