import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("current primitive inventory is represented by thirteen primary library groups", async () => {
  const source = await read("library-groups.js");
  const start = source.indexOf("const GROUPS = [");
  const end = source.indexOf("\n  ];", start);
  const inventory = source.slice(start, end);
  const ids = [...inventory.matchAll(/^\\s{6}id:\\s*"([^"]+)"/gm)].map((match) => match[1]);
  assert.equal(ids.length, 13);
  assert.equal(new Set(ids).size, 13);
  assert.deepEqual(ids, [
    "buttons", "text-fields", "elements", "unique-designs", "overlays-feedback", "modules",
    "number-controls", "controls", "word-controls-toggles", "dropdowns",
    "tags", "badges", "compositions"
  ]);
  const selectors = [...inventory.matchAll(/^\s*'([^']+)'|^\s*"(#component-grid)"/gm)]
    .map((match) => match[1] || match[2]);
  assert.ok(selectors.length >= 50, "all direct specimen selectors remain represented");
  assert.equal(new Set(selectors).size, selectors.length, "no specimen selector is registered twice");
});

test("library integration loads after all direct specimen factories", async () => {
  const html = await read("index.html");
  const styles = html.indexOf('<link rel="stylesheet" href="./library-groups.css">');
  const lastFactory = html.indexOf('<script defer src="./library-groups.js"></script>');
  const buttonFactory = html.indexOf('<script defer src="./studio-button-specimen.js"></script>');
  assert.ok(styles > html.indexOf('<link rel="stylesheet" href="./ai-components.css">'));
  assert.ok(lastFactory > buttonFactory);
});

test("the full-width page override is active CSS rather than commented-out text", async () => {
  const css = await read("library-groups.css");
  assert.match(css, /\.sc-page\s*\{[^}]*width:\s*100%[^}]*max-width:\s*none[^}]*\}/s);
  assert.doesNotMatch(css, /\/\*[\s\S]*?\.sc-page\s*\{[^}]*max-width:\s*none[\s\S]*?\*\//);
});

test("all thirteen groups retain fixed Supreme and Standard Studio tiers", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.match(source, /setAttribute\("data-size", "supreme"\)/);
  assert.match(source, /section\.dataset\.fixedSize = "supreme"/);
  assert.match(source, /subgroup\.dataset\.fixedSize = "standard"/);
  assert.match(source, /setAttribute\("data-size", "standard"\)/);
  assert.match(css, /--vt-im-face:\s*var\(--sc-supreme-height\)/);
  assert.match(css, /grid-template-rows:\s*var\(--sc-standard-height\) 0fr/);
});

test("the component grid is moved outside the delegated primitive event host", async () => {
  const source = await read("library-groups.js");
  assert.match(source, /host\.parentNode\.insertBefore\(compositionGroup, host\.nextSibling\)/);
  assert.match(source, /#component-grid/);
});

test("composed dropdown and button factories remain mounted through their real owners", async () => {
  const registry = await read("library-groups.js");
  const html = await read("index.html");
  const app = await read("app.js");
  const playlist = await read("playlist-dropdown.js");
  const wordToggle = await read("word-toggle-controls.js");
  const button = await read("studio-button.js");
  const publishBar = await read("publish-bar.js");

  for (const selector of [
    '[data-primitive="StudioDropdown"]',
    '[data-primitive-family="word-toggle-controls"]',
    '[data-primitive-family="publish-bar"]'
  ]) assert.ok(registry.includes(selector), selector + " must have a library group");

  assert.match(app, /StudioLegendMulti\.create/);
  assert.match(playlist, /data-playlist-dropdown-stage/);
  assert.match(playlist, /data-primitive-family="playlist-multi-dropdown"/);
  assert.match(wordToggle, /sc-word-toggle-library/);
  assert.match(button, /data-vt-studio-button="true"/);
  assert.match(html, /studio-button\.js/);
  assert.match(publishBar, /primitiveFamily = "publish-bar"/);
});

test("Elements is a dedicated intermodule for reusable labels and interface details", async () => {
  const source = await read("library-groups.js");
  const elements = source.slice(source.indexOf('id: "elements"'), source.indexOf('id: "overlays-feedback"'));
  const textFields = source.slice(source.indexOf('id: "text-fields"'), source.indexOf('id: "elements"'));
  assert.match(elements, /title: "Elements"/);
  assert.match(elements, /StudioFieldLabel/);
  assert.doesNotMatch(textFields, /StudioFieldLabel/);
  assert.match(source, /helper-text|tooltip|indicator|element/);
});
