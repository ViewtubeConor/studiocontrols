import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");

test("split rails use a centralized Lucide SVG registry", () => {
  assert.match(app, /const ICONS\s*=\s*\{/);
  assert.match(app, /data-icon-source="lucide"/);
});

test("each split primitive has distinct left and right icon assignments", () => {
  const expected = [
    ['StudioSplitButton', 'sliders-horizontal', 'panel-top'],
    ['inputField', 'search', 'scan-search'],
    ['StudioDropdown', 'list-filter', 'chevron'],
    ['StudioTopSplitModule', 'layers', 'layout-dashboard'],
    ['StudioCollapsingTopSplitModule', 'folder-tree', 'chevron']
  ];
  for (const [owner, left, right] of expected) {
    const start = app.indexOf(`const ${owner}`);
    assert.notEqual(start, -1, `missing ${owner}`);
    const next = app.indexOf("\nconst ", start + 1);
    const block = app.slice(start, next === -1 ? app.length : next);
    assert.ok(block.includes(`rail("${left}", "start")`), `${owner} left icon`);
    assert.ok(block.includes(`rail("${right}", "end"`), `${owner} right icon`);
  }
});

test("chevron remains a Lucide icon with its existing dropdown rail behavior", () => {
  assert.match(app, /chevron:.*<path/s);
  assert.match(app, /kind === "chevron"/);
  assert.match(app, /disclosureRailMarkup/);
  assert.match(app, /data-chevron-rail="true"/);
});
