import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("StudioRailElements exposes one accessible disclosure button with outward and inward four-arrow states", async () => {
  const source = await read("../studio-rail-elements.js");
  assert.match(source, /function createToolboxTransformButton\s*\(/);
  assert.match(source, /button\.dataset\.railElement = "toolbox-transform"/);
  assert.match(source, /aria-expanded/);
  assert.match(source, /aria-label/);
  assert.match(source, /onChange/);
  assert.match(source, /M15 15 21 21M15 9l6-6/);
  assert.match(source, /m15 15 6 6m-6-6v4\.8m0-4\.8h4\.8/);
  assert.match(source, /getExpanded/);
  assert.match(source, /setExpanded/);
  assert.match(source, /setDisabled/);
  const factory = source.slice(source.indexOf("function createToolboxTransformButton"), source.indexOf("function createToolboxTransformSpinButton"));
  assert.doesNotMatch(factory, /aria-pressed/);
});

test("Toolbox transform button keeps square rail geometry and 600ms spin-fade motion", async () => {
  const css = await read("../studio-rail-elements.css");
  assert.match(css, /\.sc-rail-element--toolbox-transform[\s\S]*?flex:0 0 var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-toolbox-transform-stack[\s\S]*?transform:rotate\(45deg\)/);
  assert.match(css, /transition:transform 600ms ease-out/);
  assert.match(css, /transition:opacity 600ms ease-out,transform 600ms ease-out/);
  assert.match(css, /\.sc-rail-element--toolbox-transform\[aria-expanded="true"\]/);
  assert.match(css, /prefers-reduced-motion:reduce[\s\S]*?sc-toolbox-transform/);
  assert.match(css, /var\(--sc-icon-size\)/);
  assert.match(css, /var\(--sc-icon-stroke\)/);
});

test("Toolbox transform is catalogued only in the dedicated Rail Elements subgroup", async () => {
  const reusable = await read("../studio-reusable-elements.js");
  const rail = await read("../studio-rail-elements.js");
  const architecture = await read("../docs/skills/studio-controls-intelligence/references/element-architecture.md");
  const authoring = await read("../docs/skills/studio-controls-intelligence/references/elements-design-and-authoring-system.md");
  const railContract = await read("../docs/skills/studio-controls-intelligence/references/element-chevron-rail-system.md");
  const groups = await read("../library-groups.js");
  assert.match(groups, /id: "elements"[\s\S]*?StudioRailElements/);
  assert.match(rail, /createToolboxTransformButton/);
  assert.match(rail, /toolbox-transform-toggle-rail-button/);
  assert.match(rail, /Four-Arrow Attention Toggle/);
  assert.match(rail, /motion: "toolbox-toggle-spin-600ms"/);
  assert.match(rail, /toolbox-transform-spin-rail-button/);
  assert.match(rail, /Four-Arrow Continuous Animation/);
  assert.match(rail, /motion: "toolbox-spin-fade-loop-1200ms"/);
  assert.doesNotMatch(reusable, /toolbox-transform-rail-button/);
  assert.doesNotMatch(reusable, /split-icon-rail-cell/);
  assert.match(architecture, /Four-Arrow Attention Toggle/);
  assert.match(architecture, /Four-Arrow Continuous Animation/);
  assert.match(authoring, /toolbox-transform-toggle-rail-button/);
  assert.match(authoring, /toolbox-transform-spin-rail-button/);
  assert.match(railContract, /createToolboxTransformButton/);
});

test("Elements group receives a dedicated Rail Elements subgroup with the standalone transform specimen", async () => {
  const source = await read("../studio-rail-elements.js");
  const groups = await read("../library-groups.js");
  assert.match(groups, /\[data-primitive="StudioRailElements"\]/);
  assert.match(source, /section\.dataset\.primitive = "StudioRailElements"/);
  assert.match(source, /<h2>Rail Elements<\/h2>/);
  assert.match(source, /createToolboxTransformButton/);
  for (const id of [
    "download-arrow-rail-button",
    "toolbox-transform-toggle-rail-button",
    "toolbox-transform-spin-rail-button"
  ]) assert.match(source, new RegExp(id));
  assert.match(source, /section\.dataset\.subgroup = "03"/);
  assert.match(source, /section\.dataset\.subgroupTitle = "Rail Elements"/);
  assert.match(source, /row\.className = "sc-reusable-element"/);
  assert.match(source, /stage\.className = "sc-reusable-element__stage"/);
  assert.match(source, /preview\.dataset\.elementPreview = id/);
});
