import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("mainline primitive inventory is assigned exactly once across the expandable library families", async () => {
  const registry = await read("library-groups.js");
  const expectedSelectors = [
    '[data-primitive="StudioSplitButton"]',
    '[data-primitive="StudioSquareIconButton"]',
    '[data-primitive="StudioButton"]',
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
    '[data-primitive-family="word-toggle-controls"]',
    '[data-primitive-family="publish-bar"]',
    '[data-primitive-family="number-controls"]',
    '[data-primitive-family="sliders"]',
    '[data-primitive-family="rect-switch"]',
    '[data-primitive="StudioDropdown"]',
    '[data-primitive-family="legend-multi-dropdown"]',
    '[data-primitive-family="playlist-multi-dropdown"]',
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

  assert.equal(expectedSelectors.length, 36, "the current library inventory contains 36 assigned specimens");
  const groupRegistry = registry.slice(registry.indexOf("const GROUPS = ["), registry.indexOf("\n  ];"));
  const selectorCounts = expectedSelectors.map((selector) => ({
    selector,
    count: groupRegistry.split(selector).length - 1
  }));
  assert.deepEqual(
    selectorCounts.filter(({ count }) => count !== 1),
    [],
    "every current mainline specimen must be assigned exactly once"
  );
});

test("library grouping loads after every mainline specimen factory", async () => {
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

test("all library groups retain fixed Supreme and Standard Studio tiers", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.equal((source.match(/id: "(buttons|text-fields|elements|modules|controls|dropdowns|tags-badges|compositions)"/g) || []).length, 8);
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

test("new mainline families are independent inner-section specimens", async () => {
  const registry = await read("library-groups.js");
  const html = await read("index.html");
  const app = await read("app.js");
  const playlist = await read("playlist-dropdown.js");
  const wordToggle = await read("word-toggle-controls.js");
  const buttonSpecimen = await read("studio-button-specimen.js");

  for (const selector of [
    '[data-primitive="StudioButton"]',
    '[data-primitive-family="legend-multi-dropdown"]',
    '[data-primitive-family="playlist-multi-dropdown"]',
    '[data-primitive-family="word-toggle-controls"]',
    '[data-primitive-family="publish-bar"]'
  ]) assert.ok(registry.includes(selector), selector + " must have its own subgroup");

  assert.match(app, /dataset\.primitiveFamily = "legend-multi-dropdown"/);
  assert.doesNotMatch(app, /dropdownExamples\.append\(legendStage\)/);
  assert.match(playlist, /dataset\.primitiveFamily = "playlist-multi-dropdown"/);
  assert.match(wordToggle, /primitiveFamily = "word-toggle-controls"/);
  assert.match(buttonSpecimen, /data-primitive = "StudioButton"/);
  assert.match(html, /studio-button-specimen\.js/);
});

test("organized mainline retains the PR 199 intermodule navigation and specimen descriptions", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.match(source, /className = "sc-library-group-nav"/);
  assert.match(source, /navigation\.setAttribute\("aria-label", "Library groups"\)/);
  assert.match(source, /specimenDescription = specimenHeading\?\.querySelector\("p"\)/);
  assert.match(source, /className = "sc-library-subgroup-description"/);
  assert.match(css, /\.sc-library-group-nav a:focus-visible/);
  assert.match(css, /\.sc-library-subgroup-description/);
});

test("PR 199 intermodule rail geometry is retained alongside current mainline inventory", async () => {
  const source = await read("library-groups.js");
  const css = await read("library-groups.css");
  assert.match(source, /startRail\.dataset\.rail = "start"/);
  assert.match(source, /endRail\.dataset\.rail = "end"/);
  assert.match(css, /--vt-im-copy-pad:12px/);
  assert.match(css, /--sc-rail-size:calc\(var\(--sc-standard-height\) - \(var\(--sc-standard-stroke\) \* 2\)\)/);
  assert.match(source, /StudioSquareIconButton/);
  assert.match(source, /ai-tanks/);
  assert.match(source, /rect-switch/);
  assert.match(source, /\.sc-section:has\(\.sc-video-catalog\)/);
});


test("Elements owns reusable interface details rather than standalone controls", async () => {
  const source = await read("library-groups.js");
  const elementsStart = source.indexOf('id: "elements"');
  const modulesStart = source.indexOf('id: "modules"');
  const textFieldsStart = source.indexOf('id: "text-fields"');
  assert.ok(elementsStart > textFieldsStart && elementsStart < modulesStart, "Elements is a first-class group after Text fields");
  const elementsBlock = source.slice(elementsStart, modulesStart);
  const textFieldsBlock = source.slice(textFieldsStart, elementsStart);
  assert.match(elementsBlock, /title: "Elements"/);
  assert.match(elementsBlock, /\[data-primitive="StudioFieldLabel"\]/);
  assert.doesNotMatch(textFieldsBlock, /StudioFieldLabel/);
  assert.match(source, /tooltips|tooltip/i, "the Elements taxonomy documents tooltip-style reusable details");
});


test("zero-level intermodules are flush to the viewport and stacked borders are shared", async () => {
  const css = await read("library-groups.css");
  assert.match(css, /\.sc-page\s*\{[^}]*padding:\s*0(?:px)?[^}]*\}/s);
  assert.match(css, /\.vt-studio-inter-module\s*\{[^}]*margin:\s*0[^}]*\}/s);
  assert.match(css, /\.vt-studio-inter-module\s*\+\s*\.vt-studio-inter-module\s*>\s*\.vt-studio-inter-module__head\s*\{[^}]*border-top:\s*0[^}]*\}/s);
  assert.match(css, /\.sc-library-subgroup\s*\{[^}]*width:\s*100%[^}]*\}/s);
});

test("dropdown menus use a shared top-layer controller instead of relying on local z-index", async () => {
  const html = await read("index.html");
  const controller = await read("dropdown-top-layer.js");
  assert.ok(html.indexOf("dropdown-top-layer.js") > html.indexOf("video-catalog.js"));
  assert.match(controller, /showPopover/);
  assert.match(controller, /hidePopover/);
  assert.match(controller, /getBoundingClientRect/);
  assert.match(controller, /\.sc-menu/);
  assert.match(controller, /\.sc-video-menu/);
  assert.match(controller, /\.sc-tagdd-menu/);
  assert.match(controller, /\.sc-video-catalog-menu/);
  assert.match(controller, /data-vc-menu/);
  assert.match(controller, /ResizeObserver|addEventListener\(["']resize/);
  assert.match(controller, /addEventListener\(["']scroll/);
});

test("dropdown overlay styles escape clipping without changing module content clipping globally", async () => {
  const css = await read("library-groups.css");
  assert.match(css, /:popover-open/);
  assert.match(css, /position:\s*fixed/);
  assert.match(css, /z-index:\s*2147483647/);
  assert.match(css, /max-height:\s*min\(/);
  assert.match(css, /\.sc-library-subgroup\s*\{[^}]*overflow:\s*visible[^}]*\}/s);
});
