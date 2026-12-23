import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("mainline primitive inventory is fully represented in the seven library groups", async () => {
  const registry = await read("library-groups.js");
  const expectedSelectors = [
    '[data-primitive="StudioSplitButton"]',
    '[data-primitive="StudioSquareIconButton"]',
    '[data-primitive="StudioTextInput"]',
    '[data-primitive="StudioTextArea"]',
    '[data-primitive="StudioTextBox"]',
    '[data-primitive="StudioFieldLabel"]',
    '[data-primitive="StudioContainer"]',
    '[data-primitive="StudioMultiSectionModule"]',
    '[data-primitive="StudioThumbnailSegmentedModule"]',
    '[data-primitive="StudioThumbnailTextInputHeaderModule"]',
    '[data-primitive="StudioPanelModule"]',
    '[data-primitive="StudioTopSplitModule"]',
    '[data-primitive="StudioTopSplitInputModule"]',
    '[data-primitive="StudioTopSplitTextAreaModule"]',
    '[data-primitive="StudioCollapsingTopSplitModule"]',
    '[data-primitive="StudioSegmentedControls"]',
    '[data-primitive-family="binary-controls"]',
    '[data-primitive-family="word-toggles"]',
    '[data-primitive-family="number-controls"]',
    '[data-primitive-family="sliders"]',
    '[data-primitive-family="rect-switch"]',
    '[data-primitive="StudioDropdown"]',
    '.sc-section:has(.sc-video-catalog)',
    '[data-primitive="StudioSpectrumTag"]',
    '[data-primitive="StudioCloseableBadge"]',
    '[data-primitive="StudioTagEditor"]',
    '[data-primitive="StudioUploadFrame"]',
    '[data-primitive-family="ai-tanks"]',
    '[data-primitive-family="ai-settings"]',
    '[data-primitive-family="ai-admin"]',
    "#component-grid"
  ];

  assert.equal(expectedSelectors.length, 31, "the current library inventory contains 31 assigned specimens");
  const selectorCounts = expectedSelectors.map((selector) => ({
    selector,
    count: registry.split(selector).length - 1
  }));
  assert.deepEqual(
    selectorCounts.filter(({ count }) => count !== 1),
    [],
    "every current mainline specimen must be assigned exactly once"
  );
});

test("seven-group integration loads after every mainline specimen factory", async () => {
  const html = await read("index.html");
  const styles = html.indexOf('<link rel="stylesheet" href="./library-groups.css">');
  const lastFactory = html.indexOf('<script defer src="./component-grid.js"></script>');
  const registry = html.indexOf('<script defer src="./library-groups.js"></script>');
  assert.ok(styles > html.indexOf('<link rel="stylesheet" href="./ai-components.css">'));
  assert.ok(registry > lastFactory);
});

test("the full-width page override is active CSS rather than commented-out text", async () => {
  const css = await read("library-groups.css");
  assert.match(css, /\.sc-page\s*\{[^}]*width:\s*100%[^}]*max-width:\s*none[^}]*\}/s);
  assert.doesNotMatch(css, /\/\*[\s\S]*?\.sc-page\s*\{[^}]*max-width:\s*none[\s\S]*?\*\//);
});

test("all seven groups retain fixed Supreme and Standard Studio tiers", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.equal((source.match(/id: "(buttons|text-fields|modules|controls|dropdowns|tags-badges|compositions)"/g) || []).length, 7);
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
