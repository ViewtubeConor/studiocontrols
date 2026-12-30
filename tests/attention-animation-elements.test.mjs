import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Elements exposes one dedicated Attention & Animation subgroup for the two motion specimens", async () => {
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
  assert.match(attention, /StudioRailElements\.createDownloadButton/);
  assert.match(attention, /StudioRailElements\.createToolboxTransformSpinButton/);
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
