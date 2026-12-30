import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("composition is registered in Modules and Compositions without duplicating its specimen", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /StudioThumbnailTextAreaSegmentedComposition/);
  const modules = groups.slice(groups.indexOf('id: "modules"'), groups.indexOf('id: "number-controls"'));
  const compositions = groups.slice(groups.indexOf('id: "compositions"'));
  assert.match(modules, /StudioThumbnailTextAreaSegmentedComposition/);
  assert.match(compositions, /StudioThumbnailTextAreaSegmentedComposition/);
});

test("composition uses Standard outer shell and a Medium-origin multi-section interior", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  assert.match(js, /data-size="standard"/);
  assert.match(js, /data-size-tier-base="medium"/);
  assert.match(js, /data-size-tier-policy="preserve-ratios"/);
  assert.match(js, /data-section-kind="thumbnail"/);
  assert.match(js, /data-section-kind="textarea"/);
  assert.match(js, /data-section-kind="segmented"/);
  assert.match(js, /StudioThumbnailArtwork\.createDetailed/);
  assert.match(js, /sc-module-body-textarea/);
  assert.match(js, /sc-segmented-group/);
});

test("title remains visually disguised until hover, focus, or touch activation", async () => {
  const js = await read("../thumbnail-textarea-segmented-composition.js");
  const css = await read("../thumbnail-textarea-segmented-composition.css");
  assert.match(js, /data-disguised-title-input/);
  assert.match(js, /aria-label="Composition title"/);
  assert.match(css, /:hover/);
  assert.match(css, /:focus-within/);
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
