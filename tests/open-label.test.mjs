import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const source = readFileSync(new URL("../open-label.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../open-label.css", import.meta.url), "utf8");
const labelCss = readFileSync(new URL("../field-labels.css", import.meta.url), "utf8");
const labelSource = readFileSync(new URL("../field-labels.js", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");

test("Open Label is a standalone Elements specimen, not a Field Labels variant list", () => {
  assert.match(source, /section\.dataset\.primitive = "StudioOpenLabel"/);
  assert.match(source, /aria-label", "Open label"/);
  assert.match(source, /h2>Open label</);
  assert.match(source, /class="sc-open-label-matrix"/);
  assert.doesNotMatch(source, /data-fl-settings|sc-fl-settings/);
});

test("Open Label shows the three wrap treatments on fixed and floating labels", () => {
  for (const wrap of ["none", "border", "border-focus"]) {
    assert.ok(source.includes('wrap: "' + wrap + '"'), "missing wrap treatment " + wrap);
  }
  assert.match(source, /kind: "fixed"/);
  assert.match(source, /kind: "floating"/);
  assert.match(source, /STATES\.forEach/);
  assert.match(source, /VARIANTS\.forEach/);
});

test("Open Label consumes the canonical Field Labels host factory instead of a second tag", () => {
  assert.match(source, /window\.StudioFieldLabelHost\?\.create/);
  assert.match(source, /appearance: "open"/);
  assert.match(source, /typeof inputField !== "function"/);
  assert.doesNotMatch(source, /createElement\("span"\)|classList\.add\("sc-fl-tag"\)/);
  assert.match(labelSource, /const fieldHost = \(\{ kind, appearance = state\.appearance, wrap = "none"/);
  assert.match(labelSource, /if \(wrap !== "none"\) wrapper\.dataset\.labelWrap = wrap;/);
  assert.match(labelSource, /window\.StudioFieldLabels = Object\.freeze\(\{ createFixedLabel \}\);/);
  assert.match(labelSource, /window\.StudioFieldLabelHost = Object\.freeze\(\{ create: fieldHost \}\);/);
});

test("the wrapped chip shares one stroke with the field instead of doubling it", () => {
  assert.match(labelCss, /\[data-label-wrap="border"\]\[data-label-kind="fixed"\] > \.sc-fl-tag[\s\S]*?border: var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.match(labelCss, /\[data-label-wrap="border-focus"\]\[data-label-kind="fixed"\] > \.sc-fl-tag\[data-placement\^="top"\][\s\S]*?top: var\(--sc-stroke\)/);
  assert.match(labelCss, /\[data-label-wrap="border"\]\[data-label-kind="floating"\]:is\(:focus-within/);
  assert.doesNotMatch(labelCss, /border-width:\s*calc\(var\(--sc-stroke\) \* 2\)/);
  assert.doesNotMatch(labelCss, /border-(top|bottom|left|right):\s*calc\(var\(--sc-stroke\)/);
});

test("the focus ring follows the label box on focus and is clipped at the join", () => {
  assert.match(labelCss, /\[data-label-wrap="border-focus"\] > \.sc-fl-tag::after \{[\s\S]*?inset: calc\(\(var\(--sc-focus\) \+ var\(--sc-stroke\)\) \* -1\)/);
  assert.match(labelCss, /border: var\(--sc-focus\) solid var\(--sc-secondary\)/);
  assert.match(labelCss, /\[data-label-wrap="border-focus"\] > \.sc-fl-tag\[data-placement\^="top"\]::after \{\s*clip-path: inset\(0 0 calc\(var\(--sc-focus\) \+ var\(--sc-stroke\) \* 2\) 0\);/);
  assert.match(labelCss, /\[data-label-wrap="border-focus"\]:focus-within > \.sc-fl-tag::after \{ opacity: 1; \}/);
  assert.match(labelCss, /@media \(prefers-reduced-motion: reduce\) \{\s*\.sc-fl\[data-label-wrap="border-focus"\] > \.sc-fl-tag::after \{ transition: none; \}/);
});

test("Open Label and its wrap treatments stay on global tier and color tokens", () => {
  for (const token of ["--sc-stroke", "--sc-radius", "--sc-border", "--sc-primary", "--sc-secondary", "--sc-focus", "--sc-fl-pad"]) {
    assert.ok(labelCss.includes(token), "missing " + token);
  }
  assert.ok(css.includes("--sc-stroke"));
  assert.match(css, /border-top: var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.doesNotMatch(source, /#[0-9A-Fa-f]{3,6}\b/);
  assert.doesNotMatch(css, /#[0-9A-Fa-f]{3,6}\b/);
  assert.doesNotMatch(css, /font-size:\s*\d/);
});

test("Open Label is registered in the Elements group and loaded before library grouping", () => {
  assert.ok(html.indexOf("field-labels.js") < html.indexOf("open-label.js"));
  assert.ok(html.indexOf("open-label.js") < html.indexOf("library-groups.js"));
  assert.ok(html.indexOf("field-labels.css") < html.indexOf("open-label.css"));
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"'));
  assert.match(elements, /'\[data-primitive="StudioOpenLabel"\]'/);
  assert.match(elements, /StudioOpenLabel: "Open label"/);
});

test("Open Label is documented as its own label design", () => {
  const doc = new URL("../docs/open-label.md", import.meta.url);
  assert.ok(existsSync(doc), "missing docs/open-label.md");
  const text = readFileSync(doc, "utf8");
  assert.match(text, /data-label-wrap/);
  for (const wrap of ["none", "border", "border-focus"]) assert.ok(text.includes(wrap), "doc missing " + wrap);
  assert.match(text, /field-labels\.css/);
});
