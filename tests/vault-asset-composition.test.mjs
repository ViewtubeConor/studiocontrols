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
  assert.ok(html.indexOf("spectrum-tags.js") < html.indexOf("vault-asset-composition.js"));
  assert.ok(html.indexOf("vault-asset-composition.js") < html.indexOf("library-groups.js"));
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

test("list and filmstrip share selection, title, favorite and asset type state", async () => {
  const source = await read("vault-asset-composition.js");
  for (const token of [
    "data-ratio", "assetSelect", "assetPin",
    "assetType", "assetTags", "assetName",
    "aria-checked", "aria-pressed", "16:9", "1:1"
  ]) assert.ok(source.includes(token), token + " must be present");
  assert.match(source, /data-view-kind=["']list["']/);
  assert.match(source, /data-view-kind=["']filmstrip["']/);
  assert.match(source, /state\.selected/);
  assert.match(source, /state\.pinned/);
});

test("filmstrip navigation glides and honors reduced motion", async () => {
  const source = await read("vault-asset-composition.js");
  const css = await read("vault-asset-composition.css");
  assert.match(source, /requestAnimationFrame/);
  assert.match(source, /prefers-reduced-motion/);
  assert.match(css, /scroll-snap-type/);
  assert.match(css, /prefers-reduced-motion/);
});

test("list columns use Standard labels, Supreme rows and edge-to-edge thumbnails", async () => {
  const css = await read("vault-asset-composition.css");
  assert.match(css, /\.vault-assets__column-heads/);
  assert.match(css, /height:var\(--sc-standard-height\)/);
  assert.match(css, /height:var\(--vault-row-height\)/);
  assert.match(css, /--vault-row-height:var\(--sc-supreme-height\)/);
  assert.match(css, /object-fit:\s*cover/);
  assert.match(css, /padding:\s*0/);
  assert.match(css, /border-radius:\s*0/);
});

test("list tags stack vertically, filmstrip tags run horizontally, and tags have no spacing or corner radius", async () => {
  const css = await read("vault-asset-composition.css");
  assert.match(css, /\.vault-assets__list-tags\s*\{[^}]*grid-template-rows:\s*repeat\(3/s);
  assert.match(css, /\.vault-assets__filmstrip-tags\s*\{[^}]*grid-template-columns:\s*repeat\(3/s);
  assert.match(css, /\.vault-assets \.vt-studio-spectrum-tag\.vault-assets__tag\s*\{\s*border-radius:0/);
  assert.match(css, /\.vault-assets__list-tags\s*\{[^}]*gap:0/s);
  assert.match(css, /\.vault-assets__filmstrip-tags\s*\{[^}]*gap:0/s);
});

test("title editing, favorite pinning and alternating row shading are represented", async () => {
  const source = await read("vault-asset-composition.js");
  const css = await read("vault-asset-composition.css");
  assert.match(source, /make\("input"/);
  assert.match(source, /data-asset-pin|assetPin/);
  assert.match(css, /nth-child\(even\)|nth-child\(odd\)/);
  assert.match(css, /\.vault-assets__title-input--filmstrip/);
});


test("Vault composition participates in the five-tier global selector", async () => {
  const source = await read("vault-asset-composition.js");
  const css = await read("vault-asset-composition.css");
  const binary = await read("binary-controls.js");
  assert.match(source, /root\.className = "sc-section sc-tier-scope vault-assets"/);
  assert.match(source, /root\.dataset\.sizeTierScope = "composition"/);
  assert.match(source, /applyTier\(document\.querySelector\("#size-tier"\)\?\.value \|\| "standard"\)/);
  assert.match(css, /--vault-row-height:var\(--sc-height\)/);
  assert.match(css, /--vault-label-height:calc\(var\(--sc-height\)\*\.733333\)/);
  assert.doesNotMatch(css, /--sc-(?:supreme|standard)-[a-z-]+/);
  assert.doesNotMatch(binary, /control\.dataset\.fixedSize = size/);
});
