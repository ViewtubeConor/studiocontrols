import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("five global size tiers match the upstream token contract", async () => {
  const css = await read("../tokens.css");
  const tiers = [
    ["supreme", "60px", "3px", "6px", "52px", "1.95px"],
    ["standard", "44px", "3px", "6px", "38px", "1.95px"],
    ["compact", "28px", "2px", "4px", "24px", "1.3px"],
    ["mini", "20px", "1.5px", "3px", "17.5px", ".975px"],
    ["micro", "12px", "1px", "2px", "10px", ".65px"],
  ];
  for (const [tier, height, stroke, radius, font, focus] of tiers) {
    assert.ok(css.includes(`--sc-${tier}-height: ${height}`));
    assert.ok(css.includes(`--sc-${tier}-stroke: ${stroke}`));
    assert.ok(css.includes(`--sc-${tier}-radius: ${radius}`));
    assert.ok(css.includes(`--sc-${tier}-font: ${font}`));
    assert.ok(css.includes(`--sc-${tier}-focus: ${focus}`));
  }
  assert.ok(css.includes("--sc-primary: var(--pair-a"));
  assert.ok(css.includes("--sc-secondary: var(--pair-b"));
  assert.ok(css.includes("--sc-focus-ratio: .65"));
  assert.ok(css.includes("--sc-focus-fade: 500ms"));
});

test("only the five named direct primitive designs are implemented", async () => {
  const app = await read("../app.js");
  for (const name of ["StudioSplitButton", "StudioTextInput", "StudioDropdown", "StudioTopSplitModule", "StudioCollapsingTopSplitModule"]) {
    assert.ok(app.includes(name), `missing ${name}`);
  }
  assert.doesNotMatch(app, /StudioSlider|StudioCheckbox|StudioSwitch|StudioSplitAccordion/);
});

test("text input preserves the native three-variant family and field exceptions", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const variant of ["simple", "floating-label", "fixed-label"]) {
    assert.ok(app.includes(`data-variant="${variant}"`), `missing input variant ${variant}`);
  }
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes("--sc-floating-label-scale: .8"));
  assert.ok(css.includes("padding:0 0 0 calc(var(--sc-stroke)*2)"));
  assert.ok(css.includes("caret-color:var(--sc-primary)"));
  assert.ok(css.includes("letter-spacing:0"));
});

test("split buttons use one perimeter with square secondary rails and single dividers", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.ok(app.includes("data-vt-studio-button-face"));
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr)"));
  assert.ok(css.includes("border-right:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("background:var(--sc-secondary)"));
  assert.ok(css.includes("box-shadow:none"));
});

test("dropdown exposes the production menu spacing, selection and keyboard contract", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "pointerdown", "aria-expanded", "aria-selected"]) {
    assert.ok(app.includes(key), `missing dropdown behavior ${key}`);
  }
  assert.ok(css.includes("top:calc(100% + var(--sc-dropdown-menu-gap))"));
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes("--sc-dropdown-menu-gap: 8px"));
  assert.ok(tokens.includes("--sc-dropdown-menu-padding: 4px"));
  assert.ok(tokens.includes("--sc-dropdown-row-gap: 3px"));
});

test("top split modules use a separate white body and default/accent header tones", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes("data-tone"));
  assert.ok(app.includes("applyTone"));
  assert.ok(css.includes("background:#fff"));
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes("--sc-accent-tone: #ffda47"));
  assert.ok(css.includes('data-split="double"'));
});

test("collapsing module uses native details and summary disclosure semantics", async () => {
  const app = await read("../app.js");
  assert.ok(app.includes("<details"));
  assert.ok(app.includes("<summary"));
  assert.ok(app.includes("data-open"));
});

test("research document records source paths, versions and unresolved discrepancies", async () => {
  const doc = await read("../docs/source-research-and-implementation-blueprint.md");
  for (const source of [
    "src/studio-ui/tokens.ts",
    "src/studio-ui/primitives/StudioControls.tsx",
    "src/studio-ui/primitives/StudioTextInput.tsx",
    "src/styles/studio-control-entry.css",
    "src/styles/studio-control-system.css",
    "src/styles/studio-split-foundation.css",
    "src/styles/studio-split-button-geometry.css",
  ]) assert.ok(doc.includes(source), `missing source reference ${source}`);
  assert.ok(doc.includes("0.65"));
  assert.ok(doc.includes("--pair-a"));
  assert.ok(doc.includes("--pair-b"));
});
