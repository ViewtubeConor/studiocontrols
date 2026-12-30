import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source=readFileSync(new URL("../kanban-composition.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../kanban-composition.css",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const groups=readFileSync(new URL("../library-groups.js",import.meta.url),"utf8");
const app=readFileSync(new URL("../app.js",import.meta.url),"utf8");
const a10=readFileSync(new URL("../divided-cell-buttons.js",import.meta.url),"utf8");
const c4=readFileSync(new URL("../initials-rail.js",import.meta.url),"utf8");
const c5=readFileSync(new URL("../stat-grid.js",import.meta.url),"utf8");
const sizingSource=readFileSync(new URL("../interactive-checklist-sizing.js",import.meta.url),"utf8");
const moduleGeometry=readFileSync(new URL("../module-header-geometry.css",import.meta.url),"utf8");

test("Kanban composition uses the immutable Standard preserve-ratios contract",()=>{
  assert.match(source,/dataset\.primitive\s*=\s*"StudioKanbanComposition"/);
  assert.match(source,/dataset\.sizeTierScope\s*=\s*"composition"/);
  assert.match(source,/dataset\.sizeTierBase\s*=\s*"standard"/);
  assert.match(source,/dataset\.sizeTierPolicy\s*=\s*"preserve-ratios"/);
});

test("Kanban uses canonical C5 stats, C4 owner badges and A10 priority controls",()=>{
  assert.match(source,/StudioStatGrid\.create/);
  assert.match(source,/StudioInitialsRail\.create/);
  assert.match(source,/StudioDividedCellButtons\.create/);
  assert.ok(source.includes("StudioIcon.rail(stage.icon"));
  assert.ok(source.includes('class="sc-module-head sc-split-control"'));
  assert.ok(source.includes('class="sc-rail sc-kanban-count"'));
  assert.ok(source.includes("VT_SPECTRUM_PALETTE_06"));
  assert.ok(source.includes("palette[stage.zone]"));
  assert.ok(source.includes("getAlphabeticalSpectrumColor(tag)"));
  assert.match(source,/sizeTierOrigin:"mini"/);
  assert.match(source,/resolveChildTier\("mini",compositionTier\)/);
  assert.match(source,/resolveChildTier\("compact",compositionTier\)/);
  assert.ok(source.includes(`data-size="' + compositionTier`));
  assert.ok(source.includes(`data-size="' + miniTier + '" data-size-tier-origin="mini"`));
  assert.match(source,/badge\.dataset\.sizeTierOrigin = "mini"/);
  assert.match(source,/statsFor\(state\.cards\)/);
  assert.match(source,/cellCount:5/);
  assert.match(source,/StudioDividedCellButtons\.bind/);
  assert.match(c4,/function create\(/);
  assert.match(c5,/dataset\.sizeTierOrigin="compact"/);
  assert.match(c5,/dataset\.sizeTierOrigin="micro"/);
});

test("A10 exposes reusable delegated binding with tier metadata and safe labels",()=>{
  assert.match(a10,/function bind\(root\)/);
  assert.match(a10,/\bbind,/);
  assert.match(a10,/studio:change/);
  assert.match(a10,/ArrowRight/);
  assert.match(a10,/data-size-tier-origin/);
  assert.match(a10,/escapeAttribute\(label\)/);
});

test("Kanban uses the global immutable-origin tier resolver for child controls",()=>{
  assert.match(app,/const originTier = node\.dataset\.sizeTierOrigin/);
  assert.match(app,/resolveChildTier\(originTier, owner\.dataset\.size \|\| selected\)/);
  assert.match(source,/event\.altKey/);
  assert.match(source,/ArrowLeft/);
  assert.match(source,/ArrowRight/);
  assert.match(source,/\[data-vt-studio-divided-cells\],button,input/);
});

test("Kanban is registered under Compositions and loads after all three donors",()=>{
  const compositions=groups.slice(groups.indexOf('id: "compositions"'));
  assert.match(compositions,/StudioKanbanComposition/);
  assert.ok(html.indexOf("divided-cell-buttons.js")<html.indexOf("kanban-composition.js"));
  assert.ok(html.indexOf("initials-rail.js")<html.indexOf("kanban-composition.js"));
  assert.ok(html.indexOf("stat-grid.js")<html.indexOf("kanban-composition.js"));
  assert.ok(html.indexOf("interactive-checklist-sizing.js")<html.indexOf("kanban-composition.js"));
  assert.ok(html.indexOf("kanban-composition.js")<html.indexOf("library-groups.js"));
  assert.ok(html.includes("kanban-composition.css"));
});

test("Kanban layout owns board structure but inherits global geometry and text tokens",()=>{
  assert.match(css,/\.sc-kanban-board\s*\{[^}]*display:flex/s);
  assert.match(moduleGeometry,/:root \.sc-module-head\.sc-split-control\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\) minmax\(0,1fr\) var\(--sc-split-rail-track\)/s);
  assert.match(css,/var\(--sc-height\)/);
  assert.match(css,/var\(--sc-stroke\)/);
  assert.match(css,/var\(--sc-radius\)/);
  assert.ok(css.includes("--sc-kanban-zone-primary"));
  assert.ok(css.includes("--sc-kanban-zone-secondary"));
  assert.doesNotMatch(css,/font-size\s*:\s*\d/);
  assert.doesNotMatch(css,/height\s*:\s*\d+px/);
});

test("initial child tiers resolve from immutable origins for all eight composition tiers",()=>{
  const context={};
  runInNewContext(sizingSource,context);
  const resolver=context.StudioChecklistSizing;
  assert.deepEqual(Array.from(resolver.tiers).sort(),["compact","macro","medium","micro","mini","standard","supreme","titanic"].sort());
  for (const tier of resolver.tiers) {
    assert.ok(resolver.tiers.includes(resolver.resolveChildTier("mini",tier)));
    assert.ok(resolver.tiers.includes(resolver.resolveChildTier("compact",tier)));
  }
  assert.equal(resolver.resolveChildTier("mini","standard"),"mini");
  assert.equal(resolver.resolveChildTier("compact","standard"),"compact");
});

test("Kanban and donor JavaScript parse without syntax errors",async()=>{
  const { Script } = await import("node:vm");
  assert.doesNotThrow(()=>new Script(source));
  assert.doesNotThrow(()=>new Script(a10));
  assert.doesNotThrow(()=>new Script(c4));
  assert.doesNotThrow(()=>new Script(c5));
});
