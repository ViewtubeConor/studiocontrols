import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the shared Legend Multi runtime loads before its consumers", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('src="./legend-multi.js"'));
  assert.ok(html.indexOf('src="./legend-multi.js"') < html.indexOf('src="./app.js"'));
  assert.ok(html.indexOf('src="./legend-multi.js"') < html.indexOf('src="./playlist-dropdown.js"'));
});

test("the shared runtime exposes one controlled multi-select API", async () => {
  const runtime = await read("../legend-multi.js");
  assert.match(runtime, /globalThis\.StudioLegendMulti = Object\.freeze\(\{ create: createLegendMulti \}\)/);
  for (const method of ["setSelected", "getSelected", "setItems", "addItem", "setFilter", "getVisibleValues", "open", "close", "destroy"]) {
    assert.ok(runtime.includes(`root.${method} =`), `missing shared API ${method}`);
  }
});

test("the shared runtime owns the trigger, menu, selection, badge and ARIA contract", async () => {
  const runtime = await read("../legend-multi.js");
  for (const token of [
    'root.className = "sc-dropdown sc-legend-multi"',
    'sc-dropdown-trigger sc-legend-trigger',
    'class="sc-menu sc-legend-menu"',
    'class="sc-legend-options"',
    'sc-option sc-legend-option',
    'sc-legend-count-badge',
    'aria-multiselectable="true"',
    "aria-expanded",
    "aria-selected",
    "dataset.selected",
    "StudioDropdownLayer",
    "studio-dropdown-dismiss",
    "Escape",
    "ArrowDown",
    "ArrowUp",
    "Home",
    "End",
    "aria-hidden"
  ]) {
    assert.ok(runtime.includes(token), `missing shared runtime contract: ${token}`);
  }
});

test("menu extension slots render above and below the shared options", async () => {
  const runtime = await read("../legend-multi.js");
  assert.match(runtime, /menuTop = null/);
  assert.match(runtime, /menuBottom = null/);
  assert.match(runtime, /menu\.insertBefore\(topSlot, optionsHost\)/);
  assert.match(runtime, /menu\.append\(bottomSlot\)/);
});

test("the Legend specimen and the playlist dropdown share one implementation", async () => {
  const app = await read("../app.js");
  const playlist = await read("../playlist-dropdown.js");
  assert.match(app, /StudioLegendMulti\.create\(\{/);
  assert.match(playlist, /StudioLegendMulti\.create\(\{/);
  assert.doesNotMatch(playlist, /sc-legend-trigger|sc-legend-count-badge|sc-legend-menu|sc-legend-options"|sc-legend-checkbox/);
  assert.doesNotMatch(app, /closeLegendDropdown|openLegendDropdown|toggleLegendOption|updateLegendDropdown/);
});

test("playlist styles keep only playlist-specific rows", async () => {
  const css = await read("../playlist-dropdown.css");
  assert.match(css, /\.sc-playlist-create\s*\{/);
  assert.match(css, /\.sc-playlist-search/);
  assert.match(css, /\.sc-playlist-actions\s*\{/);
  for (const duplicated of [".sc-playlist-trigger", ".sc-playlist-menu {", ".sc-playlist-option", ".sc-playlist-check", ".sc-playlist-count", ".sc-playlist-chevron", ".sc-playlist-label"]) {
    assert.ok(!css.includes(duplicated), `shared Legend styling should not be duplicated: ${duplicated}`);
  }
});

test("shared runtime and playlist adapter parse as valid JavaScript", async () => {
  for (const file of ["../legend-multi.js", "../playlist-dropdown.js"]) {
    const path = fileURLToPath(new URL(file, import.meta.url));
    const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr || result.stdout);
  }
});
