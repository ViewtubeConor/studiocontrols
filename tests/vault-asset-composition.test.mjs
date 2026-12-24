import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Vault list and filmstrip composition is registered as a first-class composition", async () => {
  const html = await read("index.html");
  const groups = await read("library-groups.js");
  assert.match(html, /vault-asset-composition\.css/);
  assert.match(html, /vault-asset-composition\.js/);
  assert.match(groups, /vault-asset-list-filmstrip/);
});

test("composition reuses the canonical X checkbox, split icon rail, text input and spectrum tag APIs", async () => {
  const source = await read("vault-asset-composition.js");
  const controls = await read("binary-controls.js");
  const app = await read("app.js");
  assert.match(source, /StudioXCheckbox\.create/);
  assert.match(source, /StudioIcon\.rail/);
  assert.match(source, /StudioSpectrumTag\.createStudioSpectrumTag/);
  assert.match(source, /sc-input vault-assets__title-input/);
  assert.match(source, /size:"supreme"/);
  assert.match(controls, /globalThis\.StudioXCheckbox/);
  assert.match(app, /globalThis\.StudioIcon/);
});

test("list view keeps shared selection and pin state, spectrum tags, type-only icon cells and ratio control", async () => {
  const source = await read("vault-asset-composition.js");
  for (const token of [
    "data-ratio", "data-asset-select", "data-asset-pin",
    "data-asset-type", "data-asset-tags", "data-asset-name",
    "aria-checked", "aria-pressed", "16:9", "1:1"
  ]) assert.ok(source.includes(token), token + " must be present");
  assert.match(source, /data-view-kind=["']list["']/);
  assert.match(source, /data-view-kind=["']filmstrip["']/);
});

test("filmstrip navigation glides and honors reduced motion", async () => {
  const source = await read("vault-asset-composition.js");
  const css = await read("vault-asset-composition.css");
  assert.match(source, /requestAnimationFrame/);
  assert.match(source, /prefers-reduced-motion/);
  assert.match(css, /scroll-snap-type/);
  assert.match(css, /prefers-reduced-motion/);
});

test("list headers use one segmented row and thumbnail ratio fills the cell without inset whitespace", async () => {
  const css = await read("vault-asset-composition.css");
  assert.match(css, /\.vault-assets__column-heads/);
  assert.match(css, /grid-template-columns/);
  assert.match(css, /object-fit:\s*cover/);
  assert.match(css, /padding:\s*0/);
  assert.match(css, /border-radius:\s*0/);
});

test("title editing, three contiguous tags, favorite pinning and original row shading are represented", async () => {
  const source = await read("vault-asset-composition.js");
  const css = await read("vault-asset-composition.css");
  assert.match(source, /make\("input"/);
  assert.match(source, /data-asset-pin/);
  assert.match(css, /grid-template-columns:\s*repeat\(3/);
  assert.match(css, /nth-child\(even\)|nth-child\(odd\)/);
});
