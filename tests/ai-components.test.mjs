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

test("index loads the AI component stylesheet and script, and the script parses", async () => {
  const html = await read("../index.html");
  assert.ok(html.indexOf("./ai-components.css") > html.indexOf("./studio-controls.css"));
  assert.ok(html.indexOf("./ai-components.js") > html.indexOf("./app.js"));
  const path = fileURLToPath(new URL("../ai-components.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("26.3 Value Chevron is a disclosure whose Basic / Expert / Genius menu opens under the two right sections", async () => {
  const js = await read("../ai-components.js");
  const css = await read("../ai-components.css");
  assert.ok(js.includes('var MODELS=["Basic","Expert","Genius"]'));
  assert.ok(js.includes("data-ac-vc-toggle"));
  assert.ok(js.includes('aria-haspopup="listbox"'));
  assert.ok(js.includes('aria-controls="ac-vc-menu"'));
  assert.ok(js.includes('role="listbox"') && js.includes('role="option"'));
  assert.ok(js.includes("data-ac-vc-value"), "menu is positioned from the value rail");
  assert.ok(js.includes("getBoundingClientRect"));
  assert.ok(js.includes('e.key==="Escape"'));
  assert.ok(css.includes(".ac-family .ac-vc-menu{position:absolute"));
  assert.ok(css.includes('.ac-family .ac-rail.chev[aria-expanded="true"] svg{transform:rotate(90deg)}'));
  assert.ok(css.includes(".ac-family .ac-vc-menu[hidden]{display:none}"));
});
