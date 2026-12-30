import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("composition is registered in Compositions and cross-linked from Modules", async () => {
  const groups = await read("../library-groups.js");
  const modules = groups.slice(groups.indexOf('id: "modules"'), groups.indexOf('id: "number-controls"'));
  const compositions = groups.slice(groups.indexOf('id: "compositions"'));
  assert.ok(modules.includes("Thumbnail + Text Area + Segmented"));
  assert.ok(compositions.includes("StudioThumbnailTextAreaSegmentedComposition"));
});

test("composition uses Standard size for every building block and module", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  assert.ok(js.includes('header.dataset.size = "standard"'));
  assert.ok(js.includes('querySelector(".sc-split-label")'));
  assert.ok(js.includes('composition.dataset.sizeTierBase = "standard"'));
  assert.ok(js.includes('composition.dataset.sizeTierPolicy = "preserve-ratios"'));
  assert.ok(js.includes('setStandardSizeTree(composition)'));
  assert.ok(js.includes('factory.multiSection'));
  assert.ok(js.includes('factory.topSplitTextArea'));
  for (const section of ['key: "thumbnail"', 'key: "textarea"', 'key: "segmented"']) assert.ok(js.includes(section));
  assert.ok(js.includes("artwork.createDetailed"));
  assert.ok(js.includes("sc-top-split-textarea-module"));
  assert.ok(js.includes(".sc-thumbnail-module-segments"));
});

test("title editor is disguised at rest and revealed by hover or explicit title activation", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.ok(js.includes('titleInput.dataset.disguisedTitleInput = "true"'));
  assert.ok(js.includes('setAttribute("aria-label", "Composition title")'));
  assert.ok(css.includes(":hover"));
  assert.ok(css.includes(".sc-title-editing"));
  assert.ok(css.includes("@media (hover:none)"));
});

test("composition script parses and loads after dependencies and before library grouping", async () => {
  const scriptPath = fileURLToPath(new URL("../thumbnail-textarea-segmented-composition.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const html = await read("../index.html");
  assert.ok(html.indexOf("./app.js") < html.indexOf("./thumbnail-textarea-segmented-composition.js"));
  assert.ok(html.indexOf("./studio-thumbnail-container.js") < html.indexOf("./thumbnail-textarea-segmented-composition.js"));
  assert.ok(html.indexOf("./thumbnail-textarea-segmented-composition.js") < html.indexOf("./library-groups.js"));
  assert.ok(html.includes("./thumbnail-textarea-segmented-composition.css"));
});

test("interior is the canonical StudioMultiSectionModule with a StudioTopSplitTextAreaModule section body", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const app = await read("../app.js");
  assert.ok(js.includes("factory.multiSection"));
  assert.ok(js.includes("factory.topSplitTextArea"));
  assert.ok(js.includes('key:"textarea"'));
  assert.ok(app.includes("multiSection: StudioMultiSectionModule"));
  assert.ok(app.includes("topSplitTextArea: StudioTopSplitTextAreaModule"));
  assert.ok(app.includes("section.content"));
  assert.ok(app.includes('data-vt-library-component="StudioMultiSectionModule"'));
  assert.doesNotMatch(js, /createElement\("details"\)/);
  assert.doesNotMatch(js, /sc-inner-section/);
});

test("composition CSS has no invalid trailing-comma selector lists and leaves child geometry canonical", async () => {
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.doesNotMatch(css, /,\s*\n\s*\}/);
  assert.doesNotMatch(css, /,\s*\n\s*\n\s*\}/);
  assert.doesNotMatch(css, /\.sc-composition-section-rail/);
  assert.doesNotMatch(css, /--sc-medium-(?:height|stroke|radius|font|text-stroke|icon-stroke)/);
  assert.match(css, /\.sc-ms-section/);
  assert.match(css, /\.sc-ms-panel-inner/);
  assert.match(css, /\.sc-top-split-textarea-module/);
});

test("interior uses the canonical StudioMultiSectionModule with a top-split text-area module body", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const app = await read("../app.js");
  assert.ok(js.includes("factory.multiSection"));
  assert.ok(js.includes("factory.topSplitTextArea"));
  assert.ok(js.includes('key:"textarea"'));
  assert.ok(app.includes("multiSection: StudioMultiSectionModule"));
  assert.ok(app.includes("topSplitTextArea: StudioTopSplitTextAreaModule"));
  assert.ok(app.includes("section.content"));
  assert.ok(app.includes("data-vt-library-component=\\"StudioMultiSectionModule\\""));
});

test("all composition descendants are explicitly normalized to Standard without changing the thumbnail ratio", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.ok(js.includes('node.dataset.size = "standard"'));
  assert.ok(js.includes('node.dataset.sizeTierOrigin = "standard"'));
  assert.ok(css.includes("var(--sc-standard-focus)"));
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes('[data-size="standard"]'));
  assert.ok(css.includes("aspect-ratio:16 / 9"));
  assert.doesNotMatch(css, /--sc-medium-(?:height|stroke|radius|font|text-stroke|icon-stroke)/);
});
