import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source=readFileSync(new URL("../stat-grid.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../stat-grid.css",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const groups=readFileSync(new URL("../library-groups.js",import.meta.url),"utf8");
const tokens=readFileSync(new URL("../tokens.css",import.meta.url),"utf8");
const app=readFileSync(new URL("../app.js",import.meta.url),"utf8");
const sizing=readFileSync(new URL("../interactive-checklist-sizing.js",import.meta.url),"utf8");
const base=readFileSync(new URL("../studio-controls.css",import.meta.url),"utf8");

test("C5 is classified as a four-badge composition with immutable Standard reference",()=>{
  assert.match(source,/dataset\.sizeTierScope="composition"/);
  assert.match(source,/dataset\.sizeTierBase="standard"/);
  assert.match(source,/dataset\.sizeTierPolicy="preserve-ratios"/);
  assert.match(source,/dataset\.compositionReferenceTier="standard"/);
  assert.match(source,/DEFAULT_STATS[\s\S]*?Total cards[\s\S]*?In production[\s\S]*?Overdue[\s\S]*?Published/);
});

test("every stat badge uses global geometry and immutable child-tier typography",()=>{
  assert.match(source,/sc-control sc-button sc-stat-badge/);
  assert.match(source,/dataset\.sizeTierOrigin="standard"/);
  assert.match(source,/dataset\.sizeTierOrigin="compact"/);
  assert.match(source,/dataset\.sizeTierOrigin="micro"/);
  assert.match(source,/dataset\.sizeTierScaling="preserve-ratio"/);
  assert.match(source,/StudioChecklistSizing/);
  assert.match(source,/resolveChildTier\("compact",selectedTier\)/);
  assert.match(source,/resolveChildTier\("micro",selectedTier\)/);
  assert.match(app,/const originTier = node\.dataset\.sizeTierOrigin \|\| node\.dataset\.fixedSize \|\| node\.dataset\.size \|\| "standard"/);
  assert.match(app,/resolveChildTier\(originTier, owner\.dataset\.size \|\| selected\)/);
  assert.match(sizing,/function resolveChildTier\(originTier, selectedCompositionTier\)/);
  assert.match(sizing,/METRICS\[origin\]\.height \* METRICS\[selected\]\.height \/ METRICS\[REFERENCE_TIER\]\.height/);
  assert.match(base,/\.sc-control\s*\{[^}]*height:var\(--sc-height\)/s);
  assert.match(base,/\.sc-button\s*\{[^}]*font-size:var\(--sc-font-size\)/s);
  assert.match(css,/font-size:var\(--sc-font-size\)/);
  assert.match(css,/font-weight:var\(--sc-weight\)/);
  assert.match(css,/-webkit-text-stroke:var\(--sc-text-stroke\) currentColor/);
  const badgeRule=css.match(/\.sc-stat-badge\s*\{([^}]*)\}/s)?.[1] || "";
  assert.doesNotMatch(badgeRule,/font-size\s*:|font-weight\s*:|height\s*:|min-height\s*:|border-radius\s*:/);
});

test("C5 uses canonical spectrum palette and shared icon rail factory",()=>{
  assert.match(source,/StudioSpectrumTag\?\.VT_SPECTRUM_PALETTE_06/);
  assert.match(source,/\(stat\.zone\+6\)%palette\.length/);
  assert.match(source,/StudioIcon\?\.rail/);
  assert.doesNotMatch(source,/const\s+PALETTE\s*=|#[0-9A-Fa-f]{6}/);
});

test("C5 responsive layout and badge registration are loaded",()=>{
  assert.match(css,/grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css,/grid-template-columns:minmax\(0,1fr\)/);
  assert.ok(html.indexOf("spectrum-tags.js")<html.indexOf("stat-grid.js"));
  assert.ok(html.indexOf("stat-grid.js")<html.indexOf("library-groups.js"));
  assert.ok(html.includes("stat-grid.css"));
  const badges=groups.slice(groups.indexOf('id: "badges"'),groups.indexOf('id: "compositions"'));
  assert.match(badges,/StudioStatGrid/);
});
