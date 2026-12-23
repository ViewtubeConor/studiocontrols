import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

const DESIGNS = ["T02", "T04", "T05", "T07", "T19", "32.1", "31.2", "27.3", "32.3", "26.3", "65.2", "71.1", "73.2", "83.1", "85c.1"];

test("all fifteen AI component designs are registered", async () => {
  const js = await read("../ai-components.js");
  for (const id of DESIGNS) assert.ok(js.includes('id:"' + id + '"'), "missing design " + id);
  assert.match(js, /window\.StudioAiComponents/);
  assert.match(js, /data-primitive-family="ai-'\+key/);
});

test("AI components read the shared tokens and never redefine tier values, weights or the rail track", async () => {
  const css = await read("../ai-components.css");
  assert.doesNotMatch(css, /--sc-(titanic|macro|supreme|standard|medium|compact|mini|micro)-height\s*:/);
  assert.doesNotMatch(css, /--sc-split-rail-track\s*:/);
  assert.doesNotMatch(css, /--sc-rail-size\s*:/);
  assert.doesNotMatch(css, /font-weight:\s*\d/, "weight must come from --sc-weight");
  assert.doesNotMatch(css, /letter-spacing:\s*-/, "tracking must come from --sc-tracking");
  for (const token of ["--sc-weight", "--sc-case", "--sc-tracking", "--sc-line", "--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-text-stroke", "--sc-split-rail-track", "--sc-rail-size", "--sc-focus-ratio", "--sc-primary", "--sc-secondary"]) {
    assert.ok(css.includes(token), "missing shared token " + token);
  }
});

test("every selector is scoped to the ai family wrapper", async () => {
  const css = (await read("../ai-components.css")).replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]*\{/g, "");
  const selectors = css.split("}").map((chunk) => chunk.split("{")[0].trim()).filter(Boolean);
  for (const selector of selectors) {
    for (const part of selector.split(",")) assert.ok(part.trim().startsWith(".ac-family"), "unscoped selector: " + part.trim());
  }
});

test("rectangular switch track is two rail faces wide plus one divider", async () => {
  const css = await read("../ai-components.css");
  assert.match(css, /--rs-track:\s*calc\(var\(--sc-rail-size\)\*2 \+ var\(--sc-stroke\)\)/);
  assert.match(css, /--rs-knob:\s*calc\(var\(--sc-rail-size\) - var\(--sc-stroke\)\*2\)/);
});

test("26.3 model selector exposes Basic, Expert, Genius in ordered cascading positions", async () => {
  const js = await read("../ai-components.js");
  assert.match(js, /data-model-toggle/);
  assert.match(js, /data-model-choice/);
  assert.match(js, /\["Basic","Expert","Genius"\]/);
  assert.match(js, /modelOpen/);
  assert.match(js, /data-model-selector/);
  assert.match(js, /data-model-position/);
  assert.match(js, /data-ac-model/);
});

test("26.3 model selector uses an accessible button and listbox option semantics", async () => {
  const js = await read("../ai-components.js");
  assert.match(js, /aria-expanded=/);
  assert.match(js, /aria-haspopup="listbox"/);
  assert.match(js, /aria-controls="default-model-options"/);
  assert.match(js, /e.key==="Escape"/);
  assert.match(js, /role="listbox"/);
  assert.match(js, /role="option"/);
  assert.match(js, /aria-selected=/);
});

test("AI component stylesheet provides the ordered model menu layout", async () => {
  const css = await read("../ai-components.css");
  assert.match(css, /\.ac-family \.ac-model-selector/);
  assert.match(css, /\.ac-family \.ac-model-option/);
});

test("index loads the AI component stylesheet and script, and the script parses", async () => {
  const html = await read("../index.html");
  assert.ok(html.indexOf("./ai-components.css") > html.indexOf("./studio-controls.css"));
  assert.ok(html.indexOf("./ai-components.js") > html.indexOf("./app.js"));
  const path = fileURLToPath(new URL("../ai-components.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
