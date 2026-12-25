import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Vault asset list and filmstrip are registered as a global tier composition", async () => {
  const js = await read("../vault-asset-composition.js");
  const css = await read("../vault-asset-composition.css");
  assert.match(js, /dataset\.sizeTierScope\s*=\s*"composition"/);
  assert.match(js, /dataset\.sizeTierBase\s*=\s*"standard"/);\n  assert.match(js, /dataset\.sizeTierPolicy\s*=\s*"dominant"/);
  assert.match(css, /var\(--sc-height\)/);
  assert.match(css, /var\(--sc-stroke\)/);
  assert.match(css, /var\(--sc-radius\)/);\n  assert.match(css, /var\(--sc-composition-space/);\n  assert.doesNotMatch(css, /min-width:760px/);
});

test("Publisher remains tier-aware while retaining the three-day quick-date row", async () => {
  const js = await read("../publish-bar.js");
  const css = await read("../publish-bar.css");
  assert.match(js, /dataset\.sizeTierScope\s*=\s*"composition"/);
  assert.match(js, /\[\["TODAY", today\], \["TOMORROW", addDays\(today, 1\)\], \["NEXT DAY", addDays\(today, 2\)\]\]/);
  assert.match(css, /grid-template-columns:\s*repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});

test("all five tier tokens are inherited by nested scopes and preserve split-rail geometry", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    assert.match(tokens, new RegExp(':root\[data-size="' + tier + '"\]'));
    assert.match(tokens, new RegExp(':is\(\.sc-tier-scope,\.sc-scope\)\[data-size="' + tier + '"\]'));
  }
  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\)\s*-\s*\(var\(--sc-stroke\)\s*\*\s*2\)\)/);
  assert.match(tokens, /--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
});

test("the original intermodule shells remain fixed and outside the tier-scaling rewrite", async () => {
  const groups = await read("../library-groups.js");
  const css = await read("../library-groups.css");
  assert.match(groups, /section\.dataset\.fixedSize\s*=\s*"supreme"/);
  assert.match(groups, /subgroup\.dataset\.fixedSize\s*=\s*"standard"/);
  assert.match(css, /--vt-im-face:var\(--sc-supreme-height\)/);
  assert.match(css, /--vt-im-stroke:var\(--sc-supreme-stroke\)/);
});
