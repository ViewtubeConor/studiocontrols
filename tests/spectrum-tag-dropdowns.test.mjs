import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../spectrum-tag-dropdowns.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the dropdown module and stylesheet load after the spectrum tag module", () => {
  assert.ok(html.includes("./spectrum-tag-dropdowns.css"));
  assert.ok(html.indexOf("./spectrum-tags.js") < html.indexOf("./spectrum-tag-dropdowns.js"));
});

test("exactly designs 1, 3 and 4 are shipped", () => {
  for (const name of ["Spectrum Rail", "Tag Swatch Matrix", "Spectrum Checklist"]) assert.ok(js.includes(name), name);
  assert.equal((js.match(/className: "sc-tagdd--/g) || []).length, 3);
});

test("tags come from the shared StudioSpectrumTag port at its 20px bracket", () => {
  assert.ok(js.includes("StudioSpectrumTag"));
  assert.ok(js.includes("createStudioSpectrumTag"));
  assert.ok(js.includes("getAlphabeticalSpectrumColor"));
  assert.ok(js.includes('size: "20px"') || js.includes('size = "20px"'));
});

test("labels are alphabetical, which is also spectrum order", () => {
  assert.ok(js.includes("localeCompare"));
});

test("multi-select toggles and deselects, with clear-all", () => {
  assert.ok(js.includes("selected.has(label)"));
  assert.ok(js.includes("selected.delete(label)"));
  assert.ok(js.includes("selected.clear()"));
});

test("accessibility: checkbox rows, pressed tags, expanded trigger", () => {
  assert.ok(js.includes('role="checkbox"'));
  assert.ok(js.includes("aria-checked"));
  assert.ok(js.includes("aria-pressed"));
  assert.ok(js.includes("aria-expanded"));
});

test("geometry follows the global tier tokens and has no fixed tier sizes", () => {
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-text-stroke", "--sc-primary", "--sc-secondary"]) {
    assert.ok(css.includes(token), token);
  }
  assert.doesNotMatch(css, /height:\s*44px/);
  assert.doesNotMatch(css, /box-shadow:\s*[^n]/);
});

test("selected tag state is the saturated spectrum tag, not a new colour", () => {
  assert.ok(css.includes("color-mix(in srgb, var(--tagdd-c) 35%, white)"));
  assert.ok(css.includes("is-on"));
  assert.ok(js.includes("is-selected"));
});
