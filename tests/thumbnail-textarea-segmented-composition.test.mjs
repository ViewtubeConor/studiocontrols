import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("composition is registered in Compositions and cross-linked from Modules", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /StudioThumbnailTextAreaSegmentedComposition/);
  const modules = groups.slice(groups.indexOf('id: "modules"'), groups.indexOf('id: "number-controls"'));
  const compositions = groups.slice(groups.indexOf('id: "compositions"'));
  assert.match(modules, /secondaryReferences:[\\s\\S]*Thumbnail \\+ Text Area \\+ Segmented/);
  assert.match(compositions, /StudioThumbnailTextAreaSegmentedComposition/);
});

test("composition uses Standard outer shell and a Medium-origin multi-section interior", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  assert.match(js, /header\\.dataset\\.size = "standard"/);
  assert.match(js, /composition\\.dataset\\.sizeTierBase = "medium"/);
  assert.match(js, /composition\\.dataset\\.sizeTierPolicy = "preserve-ratios"/);
  assert.match(js, /key: "thumbnail"/);
  assert.match(js, /key: "textarea"/);
  assert.match(js, /key: "segmented"/);
  assert.match(js, /StudioThumbnailArtwork\.createDetailed/);
  assert.match(js, /sc-module-body-textarea/);
  assert.match(js, /sc-segmented-group/);
});

test("title remains visually disguised until hover, focus, or touch activation", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.match(js, /dataset\\.disguisedTitleInput = "true"/);
  assert.match(js, /aria-label="Composition title"/);
  assert.match(css, /:hover/);
  assert.ok(css.includes(".sc-title-editing"));
  assert.match(css, /@media\s*\(hover:\s*none\)/);
});

test("composition script parses and loads after its dependencies but before library grouping", async () => {
  const scriptPath = fileURLToPath(new URL("../thumbnail-textarea-segmented-composition.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const html = await read("../index.html");
  assert.ok(html.indexOf("./app.js") < html.indexOf("./thumbnail-textarea-segmented-composition.js"));
  assert.ok(html.indexOf("./studio-thumbnail-container.js") < html.indexOf("./thumbnail-textarea-segmented-composition.js"));
  assert.ok(html.indexOf("./thumbnail-textarea-segmented-composition.js") < html.indexOf("./library-groups.js"));
  assert.ok(html.includes("./thumbnail-textarea-segmented-composition.css"));
});
