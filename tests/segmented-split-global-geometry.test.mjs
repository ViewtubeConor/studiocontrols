import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("segmented split icon rail uses the divider-inclusive global square rail track", () => {
  const section = css.match(/\.sc-segment-icon-section\s*\{([^}]+)\}/);
  assert.ok(section, "split icon section rule exists");
  assert.match(section[1], /flex:\s*0 0 var\(--sc-split-rail-track\)/);
  assert.match(section[1], /width:\s*var\(--sc-split-rail-track\)/);
  assert.match(section[1], /height:\s*100%/);
  assert.doesNotMatch(section[1], /height:\s*var\(--sc-rail-size\)/);
});

test("segmented split icons follow the shared split-rail icon scale", () => {
  const icon = css.match(/\.sc-segment-icon\s*\{([^}]+)\}/);
  assert.ok(icon, "segmented icon rule exists");
  assert.match(icon[1], /width:\s*min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/);
  assert.match(icon[1], /height:\s*min\(var\(--sc-icon-size,\s*var\(--sc-font-size\)\),90%\)/);
  assert.doesNotMatch(icon[1], /width:\s*100%/);
  assert.doesNotMatch(icon[1], /height:\s*100%/);
});
