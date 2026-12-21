import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("five global size tiers match the upstream token contract", async () => {
  const css = await read("../tokens.css");
  for (const [tier, height, stroke, radius, font, focus] of [
    ["supreme", 60, 3, 6, 52, "1.95"],
    ["standard", 44, 3, 6, 38, "1.95"],
    ["compact", 28, 2, 4, 24, "1.3"],
    ["mini", 20, 1.5, 3, 17.5, ".975"],
    ["micro", 12, 1, 2, 10, ".65"],
  ]) {
    assert.match(css, new RegExp(`--sc-${tier}-height:\\s*${height}px`));
    assert.match(css, new RegExp(`--sc-${tier}-stroke:\\s*${stroke}px`));
    assert.match(css, new RegExp(`--sc-${tier}-radius:\\s*${radius}px`));
    assert.match(css, new RegExp(`--sc-${tier}-font:\\s*${font}px`));
    assert.ok(css.includes(`--sc-${tier}-focus:${focus}px`), `wrong focus width for ${tier}`);
  }
  assert.match(css, /--sc-primary:\\s*var\\(--pair-a/);
  assert.match(css, /--sc-secondary:\\s*var\\(--pair-b/);
  assert.match(css, /--sc-focus-ratio:\\s*\\.65/);
  assert.match(css, /--sc-focus-fade:\\s*500ms/);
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
  for (const variant of ["simple", "floating-label", "fixed-label"]) assert.ok(app.includes(variant), `missing input variant ${variant}`);
  const tokens = await read("../tokens.css");
  assert.match(tokens, /--sc-floating-label-scale:\\s*\\.8/);
  assert.match(css, /padding-right:\\s*0/);
  assert.match(css, /caret-color:\\s*var\\(--sc-primary\\)/);
  assert.match(css, /letter-spacing:\\s*0/);
});

test("split buttons use one perimeter with square secondary rails and single dividers", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.match(app, /data-vt-studio-button-face/);
  assert.match(css, /grid-template-columns:\\s*var\\(--sc-height\\)\\s+minmax\\(0,\\s*1fr\\)/);
  assert.match(css, /border-right:\\s*var\\(--sc-stroke\\) solid var\\(--sc-border\\)/);
  assert.match(css, /background:\\s*var\\(--sc-secondary\\)/);
  assert.match(css, /box-shadow:\\s*none/);
});

test("dropdown exposes the production menu spacing, selection and keyboard contract", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "pointerdown", "aria-expanded", "aria-selected"]) {
    assert.ok(app.includes(key), `missing dropdown behavior ${key}`);
  }
  assert.match(css, /top:\\s*calc\\(100% \\+ var\\(--sc-dropdown-menu-gap\\)\\)/);
  assert.match(tokens, /--sc-dropdown-menu-gap:\\s*8px/);
  assert.match(tokens, /--sc-dropdown-menu-padding:\\s*4px/);
  assert.match(tokens, /--sc-dropdown-row-gap:\\s*3px/);
  assert.match(css, /sc-chevron-drop-rise/);
  assert.match(css, /sc-chevron-pop/);
});

test("top split modules use a separate white body and default/accent header tones", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  assert.match(app, /data-tone/);
  assert.match(app, /applyTone/);
  assert.match(css, /background:\\s*#fff/);
  assert.match(tokens, /--sc-accent-tone:\\s*#ffda47/);
  assert.match(css, /data-split="double"/);
});

test("collapsing module uses native details and summary disclosure semantics", async () => {
  const app = await read("../app.js");
  assert.match(app, /<details/);
  assert.match(app, /<summary/);
  assert.match(app, /aria-expanded/);
  assert.match(app, /data-open/);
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
  assert.match(doc, /0\\.65/);
  assert.match(doc, /--pair-a/);
  assert.match(doc, /--pair-b/);
});
