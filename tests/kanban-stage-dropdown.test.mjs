import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const js = readFileSync(new URL("../kanban-stage-dropdown.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../kanban-stage-dropdown.css", import.meta.url), "utf8");
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const spectrum = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");

test("A9 loads as a dedicated library specimen after the Studio dropdown and Spectrum Checklist sources", () => {
  assert.ok(html.includes("./kanban-stage-dropdown.css"));
  assert.ok(html.indexOf("./app.js") < html.indexOf("./kanban-stage-dropdown.js"));
  assert.ok(html.indexOf("./spectrum-tag-dropdowns.js") < html.indexOf("./kanban-stage-dropdown.js"));
  assert.ok(html.indexOf("./kanban-stage-dropdown.js") < html.indexOf("./library-groups.js"));
  assert.match(groups, /\[data-primitive="StudioKanbanStageDropdown"\]/);
  assert.match(js, /data-primitive\s*=\s*"StudioKanbanStageDropdown"/);
});

test("A9 builds its trigger from the existing StudioDropdown factory", () => {
  assert.match(app, /window\.StudioDropdownPrimitive\s*=\s*Object\.freeze/);
  assert.match(js, /DD\.create/);
  assert.match(app, /const StudioDropdown = \(split, id\) => \{/);
  assert.match(app, /create:\s*\(split = "right", id = "studio-dropdown-menu"\)\s*=>\s*StudioDropdown\(split, id\)/);
  assert.match(js, /classList\.add\("sc-kanban-stage-dropdown"\)/);
});

test("A9 menu and option rows inherit the global open-menu perimeter and row defaults", () => {
  assert.match(js, /\.sc-menu/);
  assert.match(js, /sc-option sc-kanban-stage-option/);
  assert.match(css, /grid-template-columns:\s*var\(--tagdd-check\) minmax\(0,\s*1fr\)/);
  assert.doesNotMatch(css, /\.sc-kanban-stage-dropdown\s+\.sc-menu\s*\{/);
  assert.doesNotMatch(css, /\.sc-kanban-stage-dropdown\s+\.sc-option\s*\{[^}]*background:/s);
  const global = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
  assert.match(global, /\.sc-menu\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(global, /\.sc-option\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/s);
});

test("A9 reuses the Spectrum Checklist X checkbox square markup and spectrum color resolver", () => {
  assert.match(spectrum, /checkboxMarkup/);
  assert.match(js, /CHECKLIST\.checkboxMarkup/);
  assert.match(spectrum, /checkboxMarkup:\s*\(\)\s*=>\s*CHECK_X/);
  assert.match(js, /getAlphabeticalSpectrumColor/);
  assert.match(js, /sc-tagdd-check/);
  assert.match(css, /\.sc-tagdd-check\s*\{/);
  assert.match(css, /\.sc-kanban-stage-dropdown\s+\.sc-option\[aria-selected="true"\].*\.sc-tagdd-check/s);
});

test("A9 preserves the seven Kanban stages and uses the shared dropdown interaction contract", () => {
  for (const stage of ["Ideas", "Scripting", "Storyboard", "Filming", "Editing", "Review", "Published"]) {
    assert.ok(js.includes(stage), stage);
  }
  assert.match(js, /setAttribute\("role", "option"\)/);
  assert.match(js, /aria-selected/);
  assert.match(js, /dataset\.value = stage\.value/);
  assert.match(js, /data-dropdown-trigger/);
  assert.match(app, /StudioDropdownLayer\?\.open\(menu\)/);
  assert.match(js, /studio-dropdown-change/);
});

test("A9 browser module parses as valid JavaScript", () => {
  assert.doesNotThrow(() => new Script(js));
});
