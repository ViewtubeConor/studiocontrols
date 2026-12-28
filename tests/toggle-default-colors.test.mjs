import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("word and number toggle faces inherit the lighter primary default", async () => {
  const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
  assert.match(css, /\.sc-word-control,\.sc-bar-toggle\s*\{[^}]*color:color-mix\(in srgb,#fff 50%,var\(--sc-primary\)\)/s);
  assert.match(css, /\.sc-number-control\s*\{[^}]*color:color-mix\(in srgb,#fff 50%,var\(--sc-primary\)\)/s);
  assert.doesNotMatch(css, /\.sc-word-control,\.sc-bar-toggle\s*\{[^}]*--sc-toggle-text:#000/s);
  assert.doesNotMatch(css, /\.sc-number-control\s*\{[^}]*--sc-toggle-text:#000/s);
});

test("word and number arrow glyphs inherit the canonical black color and source geometry", async () => {
  const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
  const buttonStart = css.indexOf(".sc-value-arrow,.sc-side-action {");
  const buttonRule = css.slice(buttonStart, css.indexOf("}", buttonStart));
  const valueStart = css.indexOf(".sc-value-arrow svg {");
  const valueRule = css.slice(valueStart, css.indexOf("}", valueStart));
  const sideStart = css.indexOf(".sc-side-action svg {");
  const sideRule = css.slice(sideStart, css.indexOf("}", sideStart));
  assert.ok(buttonStart >= 0 && buttonRule.includes("color:#000"));
  for (const rule of [valueRule, sideRule]) {
    assert.ok(rule.includes("width:82%") || rule.includes("width:min(var(--sc-icon-size,var(--sc-font-size)),90%)"));
    assert.ok(rule.includes("height:82%") || rule.includes("height:min(var(--sc-icon-size,var(--sc-font-size)),90%)"));
    assert.ok(rule.includes("stroke-width:var(--sc-chevron-stroke)") || rule.includes("stroke-width:calc(var(--sc-chevron-stroke)*2)"));
  }
});
