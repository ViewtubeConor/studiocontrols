import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../initials-rail.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../initials-rail.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("C4 Initials Rail is a semantic, non-interactive owner marker", () => {
  assert.match(source, /role["']?,\s*["']img["']/);
  assert.match(source, /aria-label/);
  assert.match(source, /Owner/);
  assert.doesNotMatch(source, /createElement\(["']button["']\)/);
});

test("C4 accepts one to three initials and normalizes their display", () => {
  assert.match(source, /MAX_INITIALS\s*=\s*3/);
  assert.match(source, /trim\(\)/);
  assert.match(source, /toUpperCase\(\)/);
  assert.match(source, /Array\.from\(initials\)\.length/);
});

test("C4 inherits canonical global size, typography, pair and geometry tokens", () => {
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-secondary", "--sc-font-size", "--sc-text-stroke"]) {
    assert.ok(css.includes(token), "missing " + token);
  }
  for (const tier of ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"]) {
    assert.ok(tokens.includes('--sc-' + tier + '-height'), "missing global tier " + tier);
  }
  assert.match(source, /data-size=["']standard["']/);
  assert.match(css, /var\(--sc-height\)/);
});

test("C4 is registered as an Elements subgroup and loaded before library grouping", () => {
  assert.ok(html.indexOf("initials-rail.js") < html.indexOf("library-groups.js"));
  assert.ok(html.includes("initials-rail.css"));
  assert.match(groups, /StudioInitialsRail/);
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"'));
  assert.match(elements, /StudioInitialsRail/);
});

test("C4 uses one canonical secondary pair, without per-owner hue variants", () => {
  assert.match(css, /background:\s*var\(--sc-secondary\)/);
  assert.doesNotMatch(css, /data-zone|--c[0-9]|data-owner-color/);
});
