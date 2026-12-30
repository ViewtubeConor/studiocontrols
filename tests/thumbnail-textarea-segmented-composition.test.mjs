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

test("every composition building block and module is assigned the Standard tier", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  assert.ok(js.includes('composition.dataset.size = "standard"'));
  assert.ok(js.includes('shell.dataset.sizeTierBase = "standard"'));
  assert.ok(js.includes('shell.dataset.sizeTierPolicy = "preserve-ratios"'));
  assert.ok(js.includes('node.dataset.size = "standard"'));
  assert.ok(js.includes('node.dataset.sizeTierOrigin = "standard"'));
  for (const selector of [".sc-ms-section", ".sc-ms-header", ".sc-ms-rail", ".sc-ms-label", ".sc-ms-panel", ".sc-ms-panel-inner", ".sc-segmented-row", ".sc-thumbnail-module-panel", ".sc-module-head"]) {
    assert.ok(js.includes(selector), `Standard sizing selector missing: ${selector}`);
  }
});

test("interior uses canonical StudioMultiSectionModule and a StudioTopSplitTextAreaModule body", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const app = await read("../app.js");
  assert.ok(js.includes("factory.multiSection"));
  assert.ok(js.includes("factory.topSplitTextArea"));
  assert.ok(js.includes('key:"textarea"'));
  assert.ok(app.includes("multiSection: StudioMultiSectionModule"));
  assert.ok(app.includes("topSplitTextArea: StudioTopSplitTextAreaModule"));
  assert.ok(app.includes("section.content ??"));
  assert.ok(app.includes('data-vt-library-component="StudioMultiSectionModule"'));
  assert.ok(app.includes("sc-top-split-textarea-module"));
  assert.doesNotMatch(js, /createElement\("details"\)/);
  assert.doesNotMatch(js, /sc-inner-section/);
});

test("thumbnail and segmented building blocks remain present in their own sections", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  assert.ok(js.includes('key:"thumbnail"'));
  assert.ok(js.includes('key:"segmented"'));
  assert.ok(js.includes("artwork.createDetailed"));
  assert.ok(js.includes(".sc-thumbnail-module-segments"));
  assert.ok(js.includes(".sc-thumbnail-module-detail"));
});

test("title editor remains disguised at rest and revealed on hover or explicit activation", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.ok(js.includes('titleInput.dataset.disguisedTitleInput = "true"'));
  assert.ok(js.includes('setAttribute("aria-label", "Composition title")'));
  assert.ok(css.includes(":hover"));
  assert.ok(css.includes(".sc-title-editing"));
  assert.ok(css.includes("@media (hover:none)"));
  assert.ok(js.includes("shell.insertBefore(titleInput, composition)"));
  assert.ok(js.includes("host.append(shell)"));
  assert.ok(css.includes(".sc-thumbnail-textarea-segmented-shell:hover > .sc-composition-title-input"));
});

test("composition CSS keeps canonical Standard geometry and the thumbnail 16:9 ratio", async () => {
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.doesNotMatch(css, /,\s*\n\s*\}/);
  assert.doesNotMatch(css, /,\s*\n\s*\n\s*\}/);
  assert.doesNotMatch(css, /--sc-medium-(?:height|stroke|radius|font|text-stroke|icon-stroke)/);
  assert.match(css, /\.sc-ms-section/);
  assert.match(css, /\.sc-ms-panel-inner/);
  assert.match(css, /\.sc-top-split-textarea-module/);
  assert.match(css, /aspect-ratio:16 \/ 9/);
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
