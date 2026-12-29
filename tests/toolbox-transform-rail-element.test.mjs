import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioRailElements exposes a native toolbox transform button using the two canonical four-arrow glyphs", async () => {
  const source = await read("../studio-rail-elements.js");
  assert.match(source, /function createToolboxTransformButton\s*\(/);
  assert.match(source, /createToolboxTransformButton/);
  assert.match(source, /button\.dataset\.railElement = "toolbox-transform"/);
  assert.match(source, /aria-pressed/);
  assert.match(source, /aria-label/);
  assert.match(source, /onChange/);
  assert.match(source, /M15 15 21 21M15 9l6-6/);
  assert.match(source, /m15 15 6 6m-6-6v4\.8m0-4\.8h4\.8/);
  assert.match(source, /sc-toolbox-transform-stack/);
  assert.match(source, /getExpanded/);
  assert.match(source, /setExpanded/);
  assert.match(source, /setDisabled/);
});

test("toolbox transform rail button keeps square global rail geometry and toolbox spin-fade timing", async () => {
  const css = await read("../studio-rail-elements.css");
  assert.match(css, /\.sc-rail-element--toolbox-transform[\s\S]*?flex:0 0 var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-toolbox-transform-stack[\s\S]*?transform:rotate\(45deg\)/);
  assert.match(css, /transition:transform 600ms ease-out/);
  assert.match(css, /transition:opacity 600ms ease-out,transform 600ms ease-out/);
  assert.match(css, /\.sc-rail-element--toolbox-transform\[aria-pressed="true"\]/);
  assert.match(css, /prefers-reduced-motion:reduce[\s\S]*?sc-toolbox-transform/);
  assert.match(css, /var\(--sc-icon-size\)/);
  assert.match(css, /var\(--sc-icon-stroke\)/);
});

test("the Toolbox Transform Rail Button is cataloged in Elements using the canonical rail factory", async () => {
  const gallery = await read("../studio-reusable-elements.js");
  const architecture = await read("../docs/skills/studio-controls-intelligence/references/element-architecture.md");
  const contract = await read("../docs/skills/studio-controls-intelligence/references/elements-design-and-authoring-system.md");
  const railContract = await read("../docs/skills/studio-controls-intelligence/references/element-chevron-rail-system.md");
  const groups = await read("../library-groups.js");
  assert.match(groups, /id: "elements"[\s\S]*?StudioReusableElements/);
  assert.match(gallery, /createToolboxTransformButton/);
  assert.match(gallery, /toolbox-transform-rail-button/);
  assert.match(gallery, /Toolbox Transform Rail Button/);
  assert.match(architecture, /Toolbox Transform Rail Button/);
  assert.match(contract, /toolbox-transform-rail-button/);
  assert.match(railContract, /createToolboxTransformButton/);
});
