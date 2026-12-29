import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Vault Asset Grid declares a Standard reference and Supreme-origin scalable row faces", async () => {
  const js = await read("../vault-asset-grid.js");
  const css = await read("../vault-asset-grid.css");
  assert.match(js, /sizeTierScope:"composition"/);
  assert.match(js, /sizeTierBase:"standard"/);
  assert.match(js, /sizeTierReference:"standard"/);
  assert.match(js, /sizeTierPolicy:"preserve-ratios"/);
  assert.match(js, /sizeTierOrigin=size/);
  assert.match(js, /sizeTierScaling="preserve-ratio"/);
  assert.match(css, /--vault-face:/);
  assert.match(css, /--vault-preview-width:var\(--vault-face\)/);
  assert.match(css, /var\(--sc-standard-height/);
  assert.doesNotMatch(css, /min-width:\s*760px/);
  assert.doesNotMatch(css, /--sc-height:var\(--sc-supreme-height\)/);
});
test("Publisher preserves its compact three-day row and two-column time controls", async () => {
  const js = await read("../publish-bar.js");
  const css = await read("../publish-bar.css");
  assert.match(js, /dataset\.sizeTierScope\s*=\s*"composition"/);
  assert.match(js, /\[\["TODAY", today\], \["TOMORROW", addDays\(today, 1\)\], \["NEXT DAY", addDays\(today, 2\)\]\]/);
  assert.match(css, /grid-template-columns:\s*repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /grid-template-columns:\s*repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(js, /data-go>SCHEDULE NOW<\/button>/);
  assert.doesNotMatch(js, /dateText\(s\.date\).*pb-foot/);
});

test("all five canonical tier token sets reach nested composition scopes", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(tokens.includes(':root[data-size="' + tier + '"]'));
    assert.ok(tokens.includes(':is(.sc-tier-scope,.sc-scope)[data-size="' + tier + '"]'));
    assert.ok(tokens.includes('[data-size="' + tier + '"] {'));
  }
  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\)\s*-\s*\(var\(--sc-stroke\)\s*\*\s*2\)\)/);
  assert.match(tokens, /--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
});

test("the seven library intermodule shells retain their fixed tier contracts", async () => {
  const groups = await read("../library-groups.js");
  const css = await read("../library-groups.css");
  assert.match(groups, /section\.dataset\.fixedSize\s*=\s*"supreme"/);
  assert.match(groups, /subgroup\.dataset\.fixedSize\s*=\s*"standard"/);
  assert.match(css, /--vt-im-face:var\(--sc-supreme-height\)/);
  assert.match(css, /--vt-im-stroke:var\(--sc-supreme-stroke\)/);
});
