import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source=readFileSync(new URL("../stat-grid.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../stat-grid.css",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const groups=readFileSync(new URL("../library-groups.js",import.meta.url),"utf8");
const tokens=readFileSync(new URL("../tokens.css",import.meta.url),"utf8");
const base=readFileSync(new URL("../studio-controls.css",import.meta.url),"utf8");

test("C5 is classified as a four-badge composition with immutable Standard reference",()=>{
  assert.match(source,/dataset\.sizeTierScope="composition"/);
  assert.match(source,/dataset\.sizeTierBase="standard"/);
  assert.match(source,/dataset\.sizeTierPolicy="preserve-ratios"/);
  assert.match(source,/dataset\.compositionReferenceTier="standard"/);
  assert.match(source,/DEFAULT_STATS[\s\S]*?Total cards[\s\S]*?In production[\s\S]*?Overdue[\s\S]*?Published/);
});

test("every stat cell uses the canonical global badge shell and same-tier typography",()=>{
  assert.match(source,/sc-control sc-button sc-stat-badge/);
  assert.match(source,/dataset\.sizeTierOrigin="standard"/);
  assert.match(source,/dataset\.sizeTierOrigin="compact"/);
  assert.match(source,/dataset\.sizeTierOrigin="micro"/);
  assert.match(source,/dataset\.sizeTierScaling="preserve-ratio"/);
  assert.match(source,/StudioChecklistSizing/);
  assert.match(source,/resolveChildTier\("compact",selectedTier\)/);
  assert.match(source,/resolveChildTier\("micro",selectedTier\)/);
  assert.match(base,/\.sc-control\s*\{[^}]*height:var\(--sc-height\)/s);
  assert.match(base,/\.sc-button\s*\{[^}]*font-size:var\(--sc-font-size\)/s);
  assert.match(css,/font-size:var\(--sc-font-size\)/);
  assert.match(css,/font-weight:var\(--sc-weight\)/);
  assert.match(css,/-webkit-text-stroke:var\(--sc-text-stroke\) currentColor/);
  const badgeRule=css.match(/\.sc-stat-badge\s*\{([^}]*)\}/s)?.[1] || "";
  assert.doesNotMatch(badgeRule,/font-size\s*:|font-weight\s*:|border-radius\s*:/);
  assert.match(badgeRule,/height:\s*var\(--sc-split-rail-track\)/);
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

test("C5 grid owns the only outer perimeter and shares single internal dividers",()=>{
  const gridRule=css.match(/\.sc-stat-grid\s*\{([^}]*)\}/s)?.[1] || "";
  const badgeRule=css.match(/\.sc-stat-badge\s*\{([^}]*)\}/s)?.[1] || "";
  assert.match(gridRule,/border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.match(gridRule,/gap:\s*0/);
  assert.match(badgeRule,/border:\s*0/);
  assert.match(badgeRule,/height:\s*var\(--sc-split-rail-track\)/);
  assert.match(css,/\.sc-stat-badge:nth-last-child\(-n\+4\)\s*\{[^}]*border-bottom:\s*0/s);
  assert.match(css,/@media\(max-width:720px\)\s*\{[\s\S]*?\.sc-stat-badge:nth-last-child\(-n\+4\)\s*\{[^}]*border-bottom:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css,/@media\(max-width:720px\)[\s\S]*?\.sc-stat-badge:nth-last-child\(-n\+2\)\s*\{[^}]*border-bottom:\s*0/s);
  assert.match(css,/@media\(max-width:360px\)[\s\S]*?\.sc-stat-badge:last-child\s*\{[^}]*border-bottom:\s*0/s);
  assert.match(css,/\.sc-stat-badge > \.sc-rail\s*\{[^}]*width:\s*var\(--sc-split-rail-track\)[^}]*height:\s*100%/s);

  // Every badge stays on the same split-track height; only divider ownership changes by row.
  const rowRules=[...css.matchAll(/\.sc-stat-badge:nth-last-child\([^)]*\)\s*\{([^}]*)\}/gs)].map(match=>match[1]);
  const narrowRules=[...css.matchAll(/\.sc-stat-badge:nth-child\(n\)\s*\{([^}]*)\}/gs)].map(match=>match[1]);
  const lastRules=[...css.matchAll(/\.sc-stat-badge:last-child\s*\{([^}]*)\}/gs)].map(match=>match[1]);
  for (const rule of [...rowRules,...narrowRules,...lastRules]) {
    assert.doesNotMatch(rule,/height\s*:|min-height\s*:|max-height\s*:/);
  }
  assert.match(tokens,/--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
});
