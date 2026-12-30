import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Elements exposes one dedicated Attention & Animation subgroup for download and both four-arrow specimens", async () => {
  const groups = await read("library-groups.js");
  const attention = await read("studio-attention-elements.js");
  const rail = await read("studio-rail-elements.js");
  const html = await read("index.html");

  const elements = groups.match(/id: "elements",[\s\S]*?specimens: \[([\s\S]*?)\]/)?.[1] || "";
  assert.match(elements, /StudioAttentionElements/);
  assert.match(groups, /StudioAttentionElements\?\.mountGallery\?\.\(\)/);
  assert.match(attention, /section.dataset.primitive = "StudioAttentionElements"/);
  assert.match(attention, /section.dataset.subgroup = "04"/);
  assert.match(attention, /Attention & Animation/);
  assert.match(attention, /rail\.createDownloadButton/);
  assert.match(attention, /rail\.createToolboxTransformSpinButton/);
  assert.match(html, /studio-attention-elements\.js/);
  assert.ok(html.indexOf("studio-rail-elements.js") < html.indexOf("studio-attention-elements.js"));
  assert.ok(html.indexOf("studio-attention-elements.js") < html.indexOf("library-groups.js"));

  assert.doesNotMatch(rail, /"download-arrow-rail-button"/);
  assert.doesNotMatch(rail, /"toolbox-transform-spin-rail-button"/);
  assert.match(rail, /createDownloadButton/);
  assert.match(rail, /createToolboxTransformSpinButton/);
});

test("Attention & Animation specimens reuse canonical factories and preserve tier and motion contracts", async () => {
  const attention = await read("studio-attention-elements.js");
  const rail = await read("studio-rail-elements.js");
  const css = await read("studio-rail-elements.css");

  assert.match(attention, /tierSupport:\s*"all-eight"/);
  assert.match(attention, /download-arrow-cycle-3000ms/);
  assert.match(attention, /toolbox-spin-fade-loop-1200ms/);
  assert.match(rail, /createDownloadButton/);
  assert.match(rail, /createToolboxTransformSpinButton/);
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

test("four-arrow toggle reverses on click and continuous motion remains a separate specimen", async () => {
  const attention = await read("studio-attention-elements.js");
  const css = await read("studio-rail-elements.css");

  assert.match(attention, /Four-Arrow Attention Toggle/);
  assert.match(attention, /rail\.createToolboxTransformButton\(\{ expanded: false/);
  assert.match(attention, /Four-Arrow Continuous Animation/);
  assert.match(attention, /rail\.createToolboxTransformSpinButton\(\)/);
  assert.match(css, /\.sc-toolbox-transform-icon--inward \{ opacity:0; transform:rotate\(-180deg\) scale\(\.75\); \}/);
  assert.match(css, /\.sc-rail-element--toolbox-transform\[aria-expanded="true"\] \.sc-toolbox-transform-icon--outward \{[\s\S]*?transform:rotate\(180deg\) scale\(\.75\);/);
  assert.match(css, /\.sc-rail-element--toolbox-transform\[aria-expanded="true"\] \.sc-toolbox-transform-icon--inward \{[\s\S]*?transform:rotate\(0deg\) scale\(1\);/);
});
