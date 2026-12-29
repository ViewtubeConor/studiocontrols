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

test("all dropdown families and custom pickers register with the shared layer", () => {
  const fieldLabels = readFileSync(new URL("../field-labels.js", import.meta.url), "utf8");
  const componentGrid = readFileSync(new URL("../component-grid.js", import.meta.url), "utf8");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const legend = readFileSync(new URL("../legend-multi.js", import.meta.url), "utf8");
  const spectrum = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
  const catalog = readFileSync(new URL("../video-catalog.js", import.meta.url), "utf8");
  for (const source of [fieldLabels, componentGrid, app, legend, spectrum, catalog]) {
    assert.match(source, /StudioDropdownLayer\?\.attach/);
  }
});

test("custom dropdown owners synchronize their state after global dismissal", () => {
  const fieldLabels = readFileSync(new URL("../field-labels.js", import.meta.url), "utf8");
  const componentGrid = readFileSync(new URL("../component-grid.js", import.meta.url), "utf8");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const legend = readFileSync(new URL("../legend-multi.js", import.meta.url), "utf8");
  const catalog = readFileSync(new URL("../video-catalog.js", import.meta.url), "utf8");
  for (const source of [fieldLabels, componentGrid, app, legend]) {
    assert.match(source, /studio-dropdown-dismiss/);
    assert.match(source, /dataset\.open = "false"/);
  }
  assert.match(catalog, /studio-dropdown-dismiss[\s\S]*?setOpen\(false, false\)/);
});

test("Legend Multi and Video Catalog use the shared layer without local outside listeners", () => {
  const legend = readFileSync(new URL("../legend-multi.js", import.meta.url), "utf8");
  const catalog = readFileSync(new URL("../video-catalog.js", import.meta.url), "utf8");
  for (const source of [legend, catalog]) {
    assert.match(source, /StudioDropdownLayer\?\.attach/);
    assert.match(source, /studio-dropdown-dismiss/);
    assert.doesNotMatch(source, /document\.addEventListener\(["']pointerdown["']/);
  }
});

test("Studio app dropdowns rely on the shared layer instead of duplicate document listeners", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.match(app, /StudioDropdownLayer\?\.attach/);
  assert.match(app, /studio-dropdown-dismiss/);
  assert.doesNotMatch(app, /document\.addEventListener\(["']pointerdown["']/);
});
