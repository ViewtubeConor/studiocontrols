import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../stat-grid.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../stat-grid.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const resolver = readFileSync(new URL("../interactive-checklist-sizing.js", import.meta.url), "utf8");

test("C5 is a four-cell composition with an explicit immutable Standard reference", () => {
  assert.match(source, /DEFAULT_STATS[\s\S]*?Total cards[\s\S]*?In production[\s\S]*?Overdue[\s\S]*?Published/);
  assert.match(source, /data-size-tier-scope["']?,\s*["']composition["']/);
  assert.match(source, /data-size-tier-base["']?,\s*["']standard["']/);
  assert.match(source, /data-size-tier-policy["']?,\s*["']preserve-ratios["']/);
  assert.match(source, /data-composition-reference-tier["']?,\s*["']standard["']/);
});

test("C5 preserves immutable Compact value and Micro label child origins", () => {
  assert.match(source, /data-size-tier-origin["']?,\s*["']compact["']/);
  assert.match(source, /data-size-tier-origin["']?,\s*["']micro["']/);
  assert.match(source, /data-size-tier-scaling["']?,\s*["']preserve-ratio["']/);
  assert.match(source, /data-size-tier-scaling["']?,\s*["']follow-base["']/);
  assert.match(resolver, /METRICS\[origin\]\.height\s*\*\s*METRICS\[selected\]\.height/);
  assert.match(resolver, /return\s+TIERS\.reduce/);
});

test("C5 derives its four independent pair zones from the canonical spectrum palette", () => {
  assert.match(source, /StudioSpectrumTag\.VT_SPECTRUM_PALETTE_06/);
  assert.match(source, /\(zone\s*\+\s*6\)\s*%\s*palette\.length/);
  assert.match(source, /zone:\s*7/);
  assert.match(source, /zone:\s*8/);
  assert.match(source, /zone:\s*0/);
  assert.match(source, /zone:\s*5/);
  assert.doesNotMatch(source, /const\s+PALETTE\s*=|#(?:[0-9A-Fa-f]{6})/);
});

test("C5 keeps layout geometry composition-owned and child geometry token-driven", () => {
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-primary", "--sc-secondary", "--sc-font-size", "--sc-text-stroke"]) {
    assert.ok(css.includes(token), "missing " + token);
  }
  assert.match(css, /grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /calc\(var\(--sc-height\)\s*-\s*var\(--sc-stroke\)\s*\*\s*2\)/);
  assert.doesNotMatch(css, /--(?:stat|grid)-(?:height|stroke|radius)\s*:/);
  for (const tier of ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"]) {
    assert.ok(tokens.includes('--sc-' + tier + '-height'), "missing global tier " + tier);
  }
});

test("C5 is registered in Compositions and loaded after its shared dependencies", () => {
  assert.ok(html.indexOf("interactive-checklist-sizing.js") < html.indexOf("stat-grid.js"));
  assert.ok(html.indexOf("spectrum-tags.js") < html.indexOf("stat-grid.js"));
  assert.ok(html.indexOf("stat-grid.js") < html.indexOf("library-groups.js"));
  assert.ok(html.includes("stat-grid.css"));
  const compositions = groups.slice(groups.indexOf('id: "compositions"'));
  assert.match(compositions, /StudioStatGrid/);
});
