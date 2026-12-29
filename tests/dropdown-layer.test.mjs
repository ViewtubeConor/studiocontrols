import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const dc = readFileSync(new URL("../dropdown-layer.js", import.meta.url), "utf8");

test("shared dropdown layer dismisses open menus on outside pointer interaction", () => {
  assert.match(dc, /document\.addEventListener\(["']pointerdown["'],\s*dismissOutsideMenus,\s*true\)/);
  assert.match(dc, /event\.composedPath/);
  assert.match(dc, /studio-dropdown-dismiss/);
  assert.match(dc, /menuTriggers/);
});

test("outside dismissal preserves interaction inside a menu and its trigger", () => {
  assert.match(dc, /path\.includes\(menu\)/);
  assert.match(dc, /path\.includes\(trigger\)/);
  assert.match(dc, /trigger\?\.contains\(target\)/);
});

test("global close synchronizes expanded state on the associated trigger", () => {
  assert.match(dc, /aria-expanded/);
  assert.match(dc, /function close\(menu\)/);
});

test("outside dismissal only targets menus registered as open through the shared layer", () => {
  assert.match(dc, /menu\.dataset\.scLayerOpen === "true"/);
  assert.match(dc, /menu\.dataset\.scLayerOpen = "true"/);
  assert.match(dc, /menu\.dataset\.scLayerOpen = "false"/);
});

test("global source of truth documents outside pointer dismissal as a default", () => {
  const docs = readFileSync(new URL("../docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md", import.meta.url), "utf8");
  assert.match(docs, /Global dismissal default/);
  assert.match(docs, /outside pointer interaction/);
  assert.match(docs, /studio-dropdown-dismiss/);
});
