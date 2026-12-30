import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Vault Card Fields and Toolboxes are registered as a composition specimen", async () => {
  const html = await read("index.html");
  const groups = await read("library-groups.js");
  const js = await read("vault-card-field-toolboxes.js");
  assert.ok(html.includes('href="./vault-card-field-toolboxes.css"'));
  assert.ok(html.includes('src="./vault-card-field-toolboxes.js"'));
  assert.ok(groups.includes('[data-primitive="StudioVaultCardFieldToolboxes"]'));
  assert.ok(js.includes('section.dataset.primitive = "StudioVaultCardFieldToolboxes"'));
});

test("all four Card Fields and twelve Toolbox labels are present exactly once", async () => {
  const js = await read("vault-card-field-toolboxes.js");
  for (const label of ["TAGS", "NOTES", "SIZE", "STAGE", "COMMAND", "UPLOAD", "FOLDERS", "LIBRARY", "BULK", "AUTO", "HEALTH", "ASK", "BRIDGE", "EXPORT", "SETTINGS"]) {
    assert.equal(js.split('"'+label+'"').length - 1, label === "TAGS" ? 2 : 1, "unexpected label definition count for " + label);
  }
  assert.ok(js.includes('"CARD FIELDS"'));
  assert.ok(js.includes('"TOOLBOXES"'));
});

test("each boxed setting reuses the canonical round Studio binary switch", async () => {
  const js = await read("vault-card-field-toolboxes.js");
  const css = await read("vault-card-field-toolboxes.css");
  assert.ok(js.includes('"sc-binary-control sc-binary-switch is-round is-solid"'));
  assert.ok(js.includes("sc-binary-switch-handle"));
  assert.ok(js.indexOf("sc-binary-switch is-round is-solid") < js.indexOf("sc-vault-setting-label"), "switch must precede its text label inside each box");
  assert.ok(js.includes('aria-checked'));
  assert.ok(js.includes('addEventListener("click"'));
  assert.ok(css.includes(".sc-vault-setting-card"));
  assert.ok(css.includes("var(--sc-height)"));
  assert.ok(!css.includes("!important"));
});

test("Vault setting cards inherit all eight live global size tiers and global color/focus behavior", async () => {
  const js = await read("vault-card-field-toolboxes.js");
  const css = await read("vault-card-field-toolboxes.css");
  const tokens = await read("tokens.css");
  assert.ok(js.includes('section.dataset.sizeTierScope = "specimen"'));
  assert.ok(js.includes('section.dataset.sizeTierPolicy = "largest"'));
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(tokens.includes(':root[data-size="' + tier + '"]'), "missing " + tier);
  }
  assert.ok(css.includes("var(--sc-primary)"));
  assert.ok(css.includes("var(--sc-secondary)"));
  assert.ok(css.includes("var(--sc-focus)"));
});

test("the composition exposes independent accessible switch states without persistence side effects", async () => {
  const js = await read("vault-card-field-toolboxes.js");
  assert.ok(js.includes('role", "switch"') || js.includes('role="switch"'));
  assert.ok(js.includes('aria-checked'));
  assert.ok(js.includes('button.addEventListener("click"'));
  assert.ok(!js.includes("localStorage"));
});
