import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("shared thumbnail strip and scrollbar are registered as Elements specimens", async () => {
  const groups = await read("../library-groups.js");
  const html = await read("../index.html");
  const js = await read("../studio-scroll-strip.js");
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"') >= 0 ? groups.indexOf('id: "unique-designs"') : groups.indexOf('id: "overlays-feedback"'));
  assert.match(elements, /StudioThumbnailStrip/);
  assert.match(elements, /StudioScrollbar/);
  assert.match(js, /section\.dataset\.primitive = primitive/);
  assert.match(js, /StudioThumbnailStrip/);
  assert.match(js, /StudioScrollbar/);
  assert.ok(html.includes('href="./studio-scroll-strip.css"'));
  assert.ok(html.indexOf('src="./studio-scroll-strip.js"') < html.indexOf('src="./video-catalog.js"'));
});

test("video catalog rows after the tenth use the shared 60 percent compact scale and a one-line title", async () => {
  const js = await read("../video-catalog.js");
  const css = await read("../video-catalog-dropdown.css");
  assert.match(js, /index >= 10 \? ' data-compact="true"'/);
  assert.match(css, /--sc-vc-compact-scale:\s*0\.6/);
  assert.match(css, /--sc-vc-row-h-compact:\s*calc\(var\(--sc-vc-row-h\) \* var\(--sc-vc-compact-scale\)\)/);
  assert.match(css, /\.sc-video-catalog-option\[data-compact="true"\][\s\S]*text-overflow:\s*ellipsis/);
  assert.match(css, /\.sc-video-catalog-option\[data-compact="true"\][\s\S]*white-space:\s*nowrap/);
});

test("studio-scroll-strip.js parses", () => {
  const path = fileURLToPath(new URL("../studio-scroll-strip.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
