import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Vault settings composition is loaded into the standalone library", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('href="./vault-card-field-toolbox-switches.css"'));
  assert.ok(html.includes('src="./vault-card-field-toolbox-switches.js"'));
});

test("Vault settings composition exposes the four card fields and twelve toolbox settings", async () => {
  const source = await read("../vault-card-field-toolbox-switches.js");
  for (const label of ["TAGS", "NOTES", "SIZE", "STAGE"]) assert.ok(source.includes('"' + label + '"'));
  for (const label of ["COMMAND", "UPLOAD", "TAGS", "FOLDERS", "LIBRARY", "BULK", "AUTO", "HEALTH", "ASK", "BRIDGE", "EXPORT", "SETTINGS"]) {
    assert.ok(source.includes('"' + label + '"'), "missing toolbox setting " + label);
  }
  assert.ok(source.includes('setAttribute("data-primitive", primitiveId)'));
  assert.ok(source.includes('data-setting-group="card-fields"'));
  assert.ok(source.includes('data-setting-group="toolboxes"'));
  assert.equal((source.match(/createSwitch\(/g) || []).length, 1, "the renderer should use one shared switch factory call site");
});

test("Vault settings composition reuses the canonical round Studio switch factory", async () => {
  const source = await read("../vault-card-field-toolbox-switches.js");
  const binary = await read("../binary-controls.js");
  assert.ok(binary.includes("globalThis.StudioBinaryControls"));
  assert.ok(binary.includes("createSwitch({"));
  assert.ok(binary.includes('shape: "round"'));
  assert.ok(source.includes("window.StudioBinaryControls.createSwitch"));
  assert.ok(source.includes('setAttribute("role", "group")'));
  assert.ok(source.includes("aria-labelledby"));
});

test("Vault settings composition inherits the eight-tier global composition scope", async () => {
  const source = await read("../vault-card-field-toolbox-switches.js");
  const css = await read("../vault-card-field-toolbox-switches.css");
  assert.ok(source.includes('setAttribute("data-size-tier-scope", "composition")'));
  assert.ok(source.includes('setAttribute("data-size-tier-base", "standard")'));
  assert.ok(source.includes('setAttribute("data-size-tier-policy", "dominant")'));
  assert.ok(source.includes('setAttribute("data-size", "standard")'));
  assert.ok(css.includes("var(--sc-height)"));
  assert.ok(css.includes("var(--sc-stroke)"));
  assert.ok(css.includes("var(--sc-radius)"));
  assert.ok(!css.includes("height:44px"));
  assert.ok(!css.includes("width:44px"));
});

test("each setting box contains its label and its own independent accessible switch", async () => {
  const source = await read("../vault-card-field-toolbox-switches.js");
  const binary = await read("../binary-controls.js");
  assert.ok(binary.includes("aria-checked"));
  assert.ok(binary.includes("switchchange"));
  assert.ok(binary.includes("setChecked = (next) => set(next, true)"));
  assert.ok(source.includes("data-setting-key"));
  assert.ok(source.includes("data-setting-group"));
  assert.ok(source.includes("checked: true"));
  assert.ok(source.includes('size: "medium"'), "round switches use the next smaller tier from the Standard composition reference");
  assert.ok(binary.includes("disabled"));
});

test("Vault settings styling respects Studio focus, disabled, reduced-motion and responsive contracts", async () => {
  const css = await read("../vault-card-field-toolbox-switches.css");
  const shared = await read("../studio-controls.css");
  assert.ok(css.includes("@media"));
  assert.ok(shared.includes(":focus-visible"));
  assert.ok(shared.includes(":disabled"));
  assert.ok(shared.includes("prefers-reduced-motion:reduce"));
  assert.ok(shared.includes("var(--pair-a"));
  assert.ok(shared.includes("var(--pair-b"));
});

test("the composition is classified in the Compositions library group", async () => {
  const groups = await read("../library-groups.js");
  const start = groups.indexOf('id: "compositions"');
  const end = groups.indexOf("\n    }\n  ];", start);
  const compositionGroup = groups.slice(start, end < 0 ? undefined : end);
  assert.ok(start >= 0);
  assert.ok(compositionGroup.includes('StudioVaultCardFieldToolboxSwitches'));
  assert.ok(compositionGroup.includes('StudioVaultCardFieldToolboxSwitches: "Vault Card Fields & Toolboxes"'));
});

test("the source-led reference specimen is indexed in both Vault HTML inventories", async () => {
  const root = await read("../reference-html/README.md");
  const vault = await read("../reference-html/vault/README.md");
  const path = "vault-card-field-toolbox-switches.html";
  assert.ok(root.includes(path));
  assert.ok(vault.includes(path));
});

test("the design contract records source provenance and composition ownership", async () => {
  const doc = await read("../docs/vault-card-field-toolbox-switches.md");
  assert.ok(doc.includes("viewtube_vault_libraryx 3.html"));
  assert.ok(doc.includes("StudioBinaryControls.createSwitch"));
  assert.ok(doc.includes("reference tier"));
  assert.ok(doc.includes("TAGS"));
  assert.ok(doc.includes("SETTINGS"));
});

test("Vault browser scripts parse as JavaScript", async () => {
  const composition = await read("../vault-card-field-toolbox-switches.js");
  const binary = await read("../binary-controls.js");
  assert.doesNotThrow(() => new Script(composition));
  assert.doesNotThrow(() => new Script(binary));
});

test("setting labels inherit global font weight and use the tier font size matching the switch height", async () => {
  const css = await read("../vault-card-field-toolbox-switches.css");
  assert.ok(css.includes("width: max-content"));
  assert.ok(css.includes("font-weight: var(--sc-weight)"));
  assert.ok(css.includes("font-size: calc(var(--sc-font-size) * .789474)"));
  assert.ok(!css.includes("font-weight: 900"));
  assert.ok(!css.includes(".315789"));
  assert.ok(!css.includes("min-width: calc(var(--sc-height) * 3.4)"));
});
