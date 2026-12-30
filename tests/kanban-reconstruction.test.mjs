import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../reference-html/studio-controls-kanban-reconstruction.html", import.meta.url), "utf8");

test("Kanban reconstruction specimen contains exactly the requested A/B/C inventory", () => {
  const selected = ["A4", "A5", "A8", "A9", "A10", "A12", "B6", "C1", "C2", "C3", "C4", "C5", "C7"];
  const inventory = html.match(/const SELECTED=\[([^\]]+)\]/);
  assert.ok(inventory, "selected inventory declaration is missing");
  const ids = [...inventory[1].matchAll(/'([ABC][0-9]+)'/g)].map((match) => match[1]);
  assert.deepEqual(ids, selected);
  assert.match(html, /REG\.splice\(0,REG\.length,\.\.\.REG\.filter\(s=>SELECTED\.includes\(s\.id\)\)\)/);
});

test("standalone specimen uses the canonical eight global size tiers", () => {
  assert.match(html, /const ALL=\['micro','mini','compact','medium','standard','supreme','macro','titanic'\]/);
  for (const tier of ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"]) {
    assert.match(html, new RegExp("data-size=" + tier));
  }
  assert.doesNotMatch(html, /const ALL=\['supreme','standard','compact','mini','micro'\]/);
  assert.match(html, /const TIER_METRICS=Object\.freeze/);
  assert.match(html, /function scaledTier\(childOriginTier,compositionTier,referenceTier='standard'\)/);
  for (const [tier,px] of Object.entries({micro:12,mini:20,compact:28,medium:36,standard:44,supreme:60,macro:76,titanic:92})) assert.match(html,new RegExp(tier+":"+px));
});

test("immutable child-origin tiers resolve to canonical Studio tiers across all eight composition sizes", () => {
  const metrics = { micro: 12, mini: 20, compact: 28, medium: 36, standard: 44, supreme: 60, macro: 76, titanic: 92 };
  const tiers = Object.keys(metrics);
  const source = html.match(/function scaledTier\(childOriginTier,compositionTier,referenceTier='standard'\)\{[^}]+\}/)?.[0];
  assert.ok(source, "canonical child-tier resolver is missing");
  const resolve = new Function("TIER_METRICS", "ALL", `${source}; return scaledTier;`)(metrics, tiers);
  const expected = {
    micro: ["micro", "micro", "micro", "micro", "micro", "mini", "mini", "compact"],
    mini: ["micro", "micro", "micro", "mini", "mini", "compact", "medium", "standard"],
    compact: ["micro", "micro", "mini", "mini", "compact", "medium", "standard", "supreme"],
  };
  for (const origin of Object.keys(expected)) {
    assert.deepEqual(tiers.map(composition => resolve(origin, composition)), expected[origin], origin);
  }
  assert.match(html.slice(html.indexOf("function initKanbanTagEditor"), html.indexOf("function initKanbanChecklist")), /scaledTier\('compact',size(?:,referenceTier)?\)/);
  assert.match(html.slice(html.indexOf("function initKanbanChecklist"), html.indexOf("function initTagEditor")), /scaledTier\('compact',size(?:,referenceTier)?\)/);
  assert.match(html.slice(html.indexOf("function statGrid("), html.indexOf("function slot(")), /scaledTier\('compact',size(?:,referenceTier)?\).*scaledTier\('micro',size(?:,referenceTier)?\)/);
});

test("A12 is a separate Kanban checklist composition, not the existing Interactive Checklist", () => {
  const a12 = html.slice(html.indexOf("add({id:'A12'"), html.indexOf("add({id:'A13'"));
  assert.match(a12, /new standalone Kanban checklist composition/i);
  assert.doesNotMatch(a12, /interactive-checklist\.js|interactive-checklist\.css/i);
  assert.match(a12, /status:'PROVISIONAL'/);
  assert.match(a12, /compositionRefTier:'standard',scalingPolicy:'preserve-ratios'/);
  assert.match(a12, /initKanbanChecklist/);
  const composition = html.slice(html.indexOf("function initKanbanChecklist"), html.indexOf("function initTagEditor"));
  assert.match(composition, /sv-kcl-row/);
  assert.match(composition, /module\(/);
  assert.match(composition, /scaledTier\('compact',size(?:,referenceTier)?\)/);
  assert.match(composition, /size:controlTier/);
  assert.match(html, /data-size="\$\{size\}"/);
  assert.match(composition, /--kcl-control-h:/);
  assert.match(composition, /countLabel:'tasks'/);
  assert.match(html, /\.sv-mod-body\{padding:var\(--pad\)/);
  assert.match(html, /\.sv-mod-title\{display:flex;align-items:center;padding:0 var\(--pad\)/);
  assert.match(composition, /squareIconButton\(\{icon:'check'/);
  assert.match(composition, /role:'checkbox'/);
  assert.match(composition, /squareIconButton\(\{icon:'x'/);
});

test("A8 builds a fresh tag editor from closeable tags, square icon buttons and a container module", () => {
  const a8 = html.slice(html.indexOf("add({id:'A8'"), html.indexOf("add({id:'A9'"));
  assert.match(a8, /New Kanban tag-editor composition/i);
  assert.match(a8, /status:'PROVISIONAL'/);
  assert.match(a8, /compositionRefTier:'standard',scalingPolicy:'preserve-ratios'/);
  assert.match(a8, /initKanbanTagEditor/);
  const editor = html.slice(html.indexOf("function initKanbanTagEditor"), html.indexOf("function initKanbanChecklist"));
  assert.match(editor, /module\(/);
  assert.match(editor, /closeable\(/);
  assert.match(html, /class="sv-t sv-cb" data-size="\$\{size\}"/);
  assert.match(editor, /sv-kte-add/);
  assert.match(editor, /cls:'sv-kte-add'/);
  assert.match(editor, /closest\('\.sv-kte-add'\)/);
  assert.match(editor, /scaledTier\('compact',size(?:,referenceTier)?\)/);
  assert.match(html, /function squareIconButton\(/);
  assert.match(html, /class="sv-t sv-square-icon-button/);
  assert.match(html, /\.sv-kte \.sv-cb-x\{[^}]*border-radius:var\(--radius\)/);
  assert.doesNotMatch(a8, /initTagEditor|tag-editor\.js/i);
});

test("A10 and B6 use a new divided Studio primitive, never Bar Toggle or its cells", () => {
  const a10 = html.slice(html.indexOf("add({id:'A10'"), html.indexOf("add({id:'A11'"));
  const b6 = html.slice(html.indexOf("add({id:'B6'"), html.indexOf("add({id:'B7'"));
  assert.match(a10, /status:'PROVISIONAL'/);
  assert.match(a10, /studioDivision/);
  assert.match(a10, /wireDivision/);
  assert.match(b6, /studioDivision/);
  assert.doesNotMatch(a10 + b6, /barToggle|StudioBarToggle|data-v=/i);
  assert.match(html, /function studioDivision\(/);
  assert.match(html, /function wireDivision\(/);
  assert.match(html, /\.sv-division-segment/);
  assert.match(html, /\.sv-division-segment\[data-active=true\]\{background:#000/);
  assert.match(html, /background:color-mix\(in srgb,#fff 50%,var\(--pair-a\)\)/);
  assert.match(html, /const buttons=\$\$\('\.sv-division-segment\[aria-pressed\]',root\)/);
  assert.match(html, /role=\"\$\{editable\?'group':'img'\}\"/);
});

test("standalone specimen is self-contained and keeps the system demo separate from the selected inventory", () => {
  assert.doesNotMatch(html, /<link[^>]+stylesheet/);
  assert.doesNotMatch(html, /<script[^>]+src=/);
  assert.match(html, /System integration demo/);
  assert.match(html, /selected A\/B\/C designs/);
});

test("C1 card is a Standard-reference composition with tiered Mini-origin child controls", () => {
  const c1 = html.slice(html.indexOf("add({id:'C1'"), html.indexOf("add({id:'C2'"));
  const card = html.slice(html.indexOf("function cardHTML("), html.indexOf("const KB="));
  assert.match(c1, /Standard is the immutable composition reference tier/i);
  assert.match(c1, /compositionRefTier:'standard',scalingPolicy:'preserve-ratios'/);
  assert.match(card, /referenceTier=o\.referenceTier\|\|'standard'/);
  assert.match(c1, /tiers:ALL/);
  assert.match(card, /const childTier=scaledTier\('mini',compositionTier(?:,referenceTier)?\)/);
  assert.match(card, /tag\(f\.label,\{tier:childTier,solid:true,key:f\.key\}\)/);
  assert.match(card, /tag\(t,\{tier:childTier,solid:true\}\)/);
  assert.doesNotMatch(card, /size:20|size:16/);
  assert.match(html, /if\(tier\)\{const cls=`sv-t sv-tag sv-tag-tier/);
  assert.match(html, /\.sv-tag-tier\{height:var\(--h\)/);
  assert.match(html, /class="sv-t sv-division \$\{cls\}"/);
  assert.match(html, /cls:'sv-card-priority'/);
});

test("C5 stat grid is new and scales its value and label from immutable child tiers", () => {
  const c5 = html.slice(html.indexOf("add({id:'C5'"), html.indexOf("add({id:'C6'"));
  const grid = html.slice(html.indexOf("function statGrid("), html.indexOf("function slot("));
  assert.match(c5, /New Stat Grid composition/i);
  assert.match(c5, /compositionRefTier:'standard',scalingPolicy:'preserve-ratios'/);
  assert.doesNotMatch(c5, /Audit SubToolboxKpiCard/);
  assert.match(grid, /scaledTier\('compact',size(?:,referenceTier)?\)/);
  assert.match(grid, /scaledTier\('micro',size(?:,referenceTier)?\)/);
  assert.match(grid, /data-size="\$\{valueTier\}"/);
  assert.match(grid, /data-size="\$\{labelTier\}"/);
  assert.match(html, /\.sv-stat-face\{[^}]*gap:calc\(var\(--h\)\*\.04\);padding:0 var\(--pad\)/);
  assert.match(html, /\.sv-statgrid\{[^}]*grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(html, /@media\(max-width:720px\)\{\.sv-statgrid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\}\}/);
  assert.doesNotMatch(html.slice(html.indexOf(".sv-statgrid{"), html.indexOf("/* ---- PROVISIONAL: segment meter")), /font-size:10px/);
});

test("C3 is a read-only segmented meter and C7 preserves keyboard movement", () => {
  const c3 = html.slice(html.indexOf("add({id:'C3'"), html.indexOf("add({id:'C4'"));
  const c7 = html.slice(html.indexOf("add({id:'C7'"), html.indexOf("add({id:'C8'"));
  assert.match(c3, /meter\(/);
  const meter = html.slice(html.indexOf("function meter("), html.indexOf("function avatar("));
  assert.match(meter, /role="img"/);
  assert.match(c7, /Alt\+Left\/Right/);
  assert.match(c7, /shells must not move|Shells must not move/i);
});

test("C1 Kanban card resolves its child primitives from immutable Mini origins across all eight composition tiers", () => {
  const c1 = html.slice(html.indexOf("add({id:'C1'"), html.indexOf("add({id:'C2'"));
  const card = html.slice(html.indexOf("function cardHTML("), html.indexOf("const KB="));
  assert.match(c1, /tiers:ALL/);
  assert.match(c1, /render:s=>/);
  assert.match(c1, /compositionTier:s/);
  assert.match(card, /scaledTier\('mini',compositionTier(?:,referenceTier)?\)/);
  assert.match(card, /studioDivision\(\{value:c\.prio/);
  assert.match(card, /data-size="\$\{compositionTier\}"/);
  assert.doesNotMatch(card, /class="sv-prio"|class="sv-card-top"[^>]*>\s*<div class="sv-prio"/);
  assert.doesNotMatch(html, /\.sv-card\{[^}]*border:2px[^}]*border-radius:4px/);
});

test("A12 preserves keyboard focus when a checklist item is checked or removed", () => {
  const composition = html.slice(html.indexOf("function initKanbanChecklist"), html.indexOf("function initTagEditor"));
  assert.match(composition, /typeof focus==='string'/);
  assert.match(composition, /draw\(focusTarget\)/);
  assert.match(composition, /focusTarget=items\.length\?/);
  assert.match(composition, /\.sv-kcl-row\[data-i=/);
  assert.match(composition, /\.sv-kcl-add input/);
});
