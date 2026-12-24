import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("global size picker exposes only the five canonical ViewTube tiers", async () => {
  const html = await read("../index.html");
  const options = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(options.slice(0, 5), ["supreme", "standard", "compact", "mini", "micro"]);
  assert.equal(options.filter((value) => ["titanic", "macro", "medium"].includes(value)).length, 0);
});

test("global tier application updates every responsive size surface but preserves explicit local overrides", async () => {
  const app = await read("../app.js");
  assert.match(app, /function applyTier\(tier\)/);
  assert.match(app, /document\.documentElement\.dataset\.size\s*=\s*tier/);
  assert.match(app, /querySelectorAll\("\[data-size\]"\)/);
  assert.match(app, /node\.dataset\.fixedSize\s*\|\|\s*tier/);
  assert.match(app, /data-size-tier-scope/);
});

test("canonical tier token contract includes all geometry and typographic dimensions", async () => {
  const tokens = await read("../tokens.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) {
    for (const property of ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"]) {
      assert.match(tokens, new RegExp("--sc-" + tier + "-" + property + ":"));
    }
    assert.match(tokens, new RegExp(':root\\[data-size="' + tier + '"\\]'));
  }
  for (const retired of ["titanic", "macro", "medium"]) {
    assert.doesNotMatch(tokens, new RegExp("--sc-" + retired + "-height:"));
    assert.doesNotMatch(tokens, new RegExp(':root\\[data-size="' + retired + '"\\]'));
  }
});

test("compositions declare an inheritable tier scope while their internal fixed-size controls remain local", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  const grid = await read("../component-grid.js");
  const publish = await read("../publish-bar.js");
  assert.match(html, /data-size-tier-scope/);
  assert.match(app, /data-size-tier-scope/);
  assert.match(grid, /data-size-tier-scope/);
  assert.match(publish, /data-size-tier-scope/);
  assert.match(app, /data-fixed-size/);
});
