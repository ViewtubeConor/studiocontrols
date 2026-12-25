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

test("word and number arrow glyphs inherit the lighter secondary default and global icon metrics", async () => {
  const css = await readFile(new URL("../studio-controls.css", import.meta.url), "utf8");
  const buttonRule = css.split("\\n").find((line) => line.startsWith(".sc-value-arrow,.sc-side-action {"));
  const valueArrow = css.split("\\n").find((line) => line.startsWith(".sc-value-arrow svg {"));
  const sideAction = css.split("\\n").find((line) => line.startsWith(".sc-side-action svg {"));
  assert.ok(buttonRule && buttonRule.includes("color:color-mix(in srgb,#fff 50%,var(--sc-secondary))"));
  assert.ok(valueArrow && valueArrow.includes("width:min(var(--sc-font-size),90%)") && valueArrow.includes("height:min(var(--sc-font-size),90%)") && valueArrow.includes("stroke-width:var(--sc-icon-stroke)"));
  assert.ok(sideAction && sideAction.includes("width:min(var(--sc-font-size),90%)") && sideAction.includes("height:min(var(--sc-font-size),90%)") && sideAction.includes("stroke-width:var(--sc-icon-stroke)"));
  assert.ok(!buttonRule.includes("color:#000"));
});
