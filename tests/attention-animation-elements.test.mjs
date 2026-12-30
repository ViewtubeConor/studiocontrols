import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Download and four-arrow specimens are registered inside Elements > 03 Rail Elements", async () => {
  const groups = await read("library-groups.js");
  const rail = await read("studio-rail-elements.js");
  const html = await read("index.html");
  const reusableCss = await read("studio-reusable-elements.css");

  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"'));
  assert.match(elements, /StudioRailElements/);
  assert.doesNotMatch(elements, /StudioAttentionElements/);
  assert.doesNotMatch(groups, /StudioAttentionElements\?\.mountGallery/);
  assert.doesNotMatch(html, /studio-attention-elements\.js/);

  assert.match(rail, /section\.dataset\.subgroup = "03"/);
  assert.match(rail, /section\.dataset\.subgroupTitle = "Rail Elements"/);
  assert.match(rail, /"download-arrow-rail-button"/);
  assert.match(rail, /"toolbox-transform-toggle-rail-button"/);
  assert.match(rail, /"toolbox-transform-spin-rail-button"/);
  assert.match(rail, /row.className = "sc-reusable-element"/);
  assert.match(rail, /stage.className = "sc-reusable-element__stage"/);
  assert.match(reusableCss, /border-bottom:\s*var\(--sc-stroke\) solid var\(--sc-border\)/);
});

test("Rail Elements uses the canonical download and four-arrow factories with all-tier support", async () => {
  const rail = await read("studio-rail-elements.js");
  const css = await read("studio-rail-elements.css");

  assert.match(rail, /createDownloadButton\(\{ label: "Download" \}\)/);
  assert.match(rail, /createToolboxTransformButton\(\{ expanded: false/);
  assert.match(rail, /createToolboxTransformSpinButton\(\)/);
  assert.match(rail, /download-arrow-cycle-1500ms-3x-4500ms/);
  assert.match(rail, /toolbox-toggle-spin-600ms/);
  assert.match(rail, /toolbox-spin-fade-loop-1200ms/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /sc-download-arrow-cycle/);
  assert.match(css, /sc-toolbox-transform-spin-fade-stack/);
});

test("download animation runs three 1.5-second cycles without changing Fill Bar timing", async () => {
  const rail = await read("studio-rail-elements.js");
  const css = await read("studio-rail-elements.css");

  assert.match(rail, /completedArrowAnimations/);
  assert.match(rail, /event\.animationName !== "sc-download-arrow-cycle"/);
  assert.match(rail, /setTimeout\(\(\) => finishAnimation\(control\), 4500\)/);
  assert.match(css, /\.sc-rail-element--download\[data-animating="true"\][\s\S]*?animation:sc-download-arrow-cycle 1\.5s linear 3;/);
  assert.match(css, /\.sc-fillbar-control\[data-animating="true"\][\s\S]*?animation:sc-download-arrow-cycle 3s linear infinite;/);
});

test("four-arrow toggle reverses on click and continuous motion remains a separate Rail Elements specimen", async () => {
  const rail = await read("studio-rail-elements.js");
  const css = await read("studio-rail-elements.css");

  assert.match(rail, /Four-Arrow Attention Toggle/);
  assert.match(rail, /Four-Arrow Continuous Animation/);
  assert.match(css, /\.sc-toolbox-transform-icon--inward \{ opacity:0; transform:rotate\(-180deg\) scale\(\.75\); \}/);
  assert.match(css, /\.sc-rail-element--toolbox-transform\[aria-expanded="true"\] \.sc-toolbox-transform-icon--outward \{[\s\S]*?transform:rotate\(180deg\) scale\(\.75\);/);
  assert.match(css, /\.sc-rail-element--toolbox-transform\[aria-expanded="true"\] \.sc-toolbox-transform-icon--inward \{[\s\S]*?transform:rotate\(0deg\) scale\(1\);/);
});
