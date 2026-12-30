import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("closed trigger is a double split: 16:9 thumbnail rail, title, chevron rail at 1.75 x tier height", async () => {
  const css = await read("../video-catalog-dropdown.css");
  const js = await read("../video-catalog.js");
  assert.match(css, /--sc-vc-closed-h:\s*calc\(var\(--sc-height\) \* 1\.75\)/);
  assert.match(css, /--sc-vc-thumb-track:\s*calc\(\(var\(--sc-vc-closed-h\) - 2 \* var\(--sc-stroke\)\) \* 16 \/ 9 \+ var\(--sc-stroke\)\)/);
  assert.match(css, /\.sc-video-trigger\.sc-split-shell\s*\{[^}]*grid-template-columns:\s*var\(--sc-vc-thumb-track\) minmax\(0, 1fr\) var\(--sc-split-rail-track\)/s);
  assert.ok(js.includes('data-split="double"'));
  assert.ok(js.includes('data-chevron-rail="true"'));
  assert.ok(js.includes("sc-video-thumb-rail"));
});

test("menu opens with a double-split search input (X left, magnifier right) above the compact labeled toggle", async () => {
  const js = await read("../video-catalog.js");
  assert.ok(js.includes('inputField(id, "simple", "double")'));
  assert.ok(js.includes('data-rail="start" data-vc-clear'));
  assert.ok(js.includes('icon("x")'));
  assert.ok(js.includes('data-rail="end" data-vc-search'));
  assert.ok(js.includes('icon("search")'));
  assert.ok(js.includes("SEARCH BY TITLE"));
  const search = js.indexOf("sc-video-catalog-menu__search");
  const filters = js.indexOf("data-vc-filters", search);
  assert.ok(search >= 0 && filters > search, "filters must sit inside the search area, under the input");
  assert.ok(js.includes('filterToggle.dataset.size = "compact"'));
  assert.ok(js.includes('filterToggle.dataset.fixedSize = "compact"'));
  assert.ok(js.includes("window.StudioWordToggles.labeledDoubleSideToggle("));
});

test("filter toggle keeps ViewTube's two-line SORT BY: / :VIDEOS label and option sets", async () => {
  const js = await read("../video-catalog.js");
  assert.ok(js.includes("SORT BY:"));
  assert.ok(js.includes(":VIDEOS"));
  assert.ok(js.includes('["ALL VIDEOS", "SHORTS ONLY", "LONG FORM ONLY"]'));
  assert.ok(js.includes('["DATE", "VIEWS", "LENGTH", "TITLE"]'));
  assert.doesNotMatch(js, /<select/);
  assert.ok(js.includes('filterToggle.addEventListener("wordchange"'));
  const togglePrimitive = await read("../word-toggles.js");
  for (const hook of ["sc-word-control", "sc-word-face", "sc-word-rail", "sc-side-action"]) assert.ok(togglePrimitive.includes(hook), "canonical primitive is missing hook " + hook);
});

test("search area is primary filled, rows are divider-only with a thumbnail, index badge, title and three icon tags", async () => {
  const css = await read("../video-catalog-dropdown.css");
  const js = await read("../video-catalog.js");
  assert.match(css, /\.sc-video-catalog-menu__search\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-video-catalog-option \+ \.sc-video-catalog-option\s*\{[^}]*border-top/s);
  assert.match(css, /\.sc-video-catalog-option\s*\{[^}]*grid-template-columns:\s*calc\(var\(--sc-vc-row-h\) \* 16 \/ 9 \+ var\(--sc-stroke\)\) minmax\(0, 1fr\)/s);
  assert.match(css, /\.sc-video-catalog-option__index\s*\{[^}]*background:\s*#000[^}]*color:\s*#fff/s);
  assert.match(css, /--sc-vc-row-selected:\s*color-mix\(in srgb, var\(--sc-primary\) 25%, white\)/);
  assert.match(css, /\.sc-video-catalog-option\[data-selected="true"\]\s*\{[^}]*var\(--sc-vc-row-selected\)/s);
  assert.match(css, /\.sc-video-catalog-option:hover\s*\{[^}]*15%/s);
  assert.match(css, /nth-child\(2\)\s*\{[^}]*var\(--sc-secondary\)/s);
  for (const kind of ['tag("eye"', 'tag("clock"', 'tag("calendar"']) assert.ok(js.includes(kind), "missing tag " + kind);
  assert.doesNotMatch(js, /check/i);
});

test("catalog keeps filter, sort and search behaviour and does not leak clicks to the generic dropdown handlers", async () => {
  const js = await read("../video-catalog.js");
  const strip = await read("../studio-scroll-strip.js");
  assert.ok(js.includes("event.stopPropagation()"));
  for (const key of ["Escape", "ArrowDown", "ArrowUp", "aria-expanded", "aria-selected"]) assert.ok(js.includes(key), "missing behavior " + key);
  assert.ok(strip.includes("pointerdown"), "shared thumbnail strip owns reel pointer dragging");
  for (const sort of ["VIEWS", "LENGTH", "TITLE"]) assert.ok(js.includes('state.sort === "' + sort + '"'), "missing sort " + sort);
  assert.ok(js.includes('"SHORTS ONLY"') && js.includes('"LONG FORM ONLY"'));
});

test("page loads the catalog script after app.js and word-toggles.js, and it parses", async () => {
  const html = await read("../index.html");
  const app = html.indexOf('src="./app.js"');
  const toggles = html.indexOf('src="./word-toggles.js"');
  const catalog = html.indexOf('src="./video-catalog.js"');
  assert.ok(app >= 0 && toggles > app && catalog > toggles, "video-catalog.js must load after app.js and word-toggles.js");
  assert.ok(html.includes('href="./video-catalog-dropdown.css"'));
  const path = fileURLToPath(new URL("../video-catalog.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
