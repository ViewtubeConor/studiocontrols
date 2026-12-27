import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("publisher panel is trigger-width and stacks calendar above the two time columns", async () => {
  const css = await read("../publish-bar.css");
  const js = await read("../publish-bar.js");
  const dropdownLayer = await read("../dropdown-layer.js");
  const sides = css.match(/\.pb-sides\s*\{([^}]*)\}/s)?.[1] ?? "";
  const time = css.match(/\.pb-time\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(css, /\.pb \.sc-menu\.pb-panel\s*\{[^}]*width:100%/s);
  assert.match(dropdownLayer, /if \(!menu\.dataset\.scLayerWidth\) menu\.dataset\.scLayerWidth = "trigger"/);
  assert.doesNotMatch(js, /panel\.style\.width = "max-content"/);
  assert.match(sides, /grid-template-columns:minmax\(0,1fr\)/);
  assert.match(time, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(time, /border-top:var\(--sc-stroke\)/);
  assert.doesNotMatch(time, /border-left:/);
});

test("publisher time option columns remain constrained to the trigger-width panel", async () => {
  const css = await read("../publish-bar.css");
  const options = css.match(/\.pb-time-options\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(options, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /\.pb-time-options \.sc-option\s*\{[^}]*width:100%[^}]*min-width:0/s);
});

test("video catalog menu removes interior padding and reel bleed margins", async () => {
  const css = await read("../video-catalog-dropdown.css");
  assert.match(css, /\.sc-video-catalog-menu\s*\{[^}]*padding:0/s);
  assert.match(css, /\.sc-video-catalog-menu__search\s*\{[^}]*padding:0/s);
  assert.match(css, /\.sc-video-catalog-menu__filters\s*\{[^}]*padding:0/s);
  assert.match(css, /\.sc-video-catalog-reel\s*\{[^}]*margin:0/s);
});

test("video catalog reel contains pinned videos only and fills unused slots with pin hints", async () => {
  const js = await read("../video-catalog.js");
  const start = js.indexOf("function renderReel()");
  const end = js.indexOf("function updateBar()", start);
  const render = js.slice(start, end);
  assert.match(render, /state\.pins\.map\(\(id\) => VIDEOS\.find/);
  assert.match(render, /VISIBLE_PIN_SLOTS - pinned\.length/);
  assert.match(render, /sc-video-catalog-reel__placeholder/);
  assert.match(render, /icon\("pin"\)/);
  assert.match(js, /const VISIBLE_PIN_SLOTS = 3/);
  assert.doesNotMatch(render, /const rows = visible\(\)/);
});

test("reel scrollbar tracks scroll position and is hidden unless the reel overflows", async () => {
  const css = await read("../video-catalog-dropdown.css");
  const js = await read("../video-catalog.js");
  assert.match(js, /reel\.addEventListener\("scroll", updateBar, \{ passive: true \}\)/);
  assert.match(js, /reel\.scrollLeft \/ maxScroll/);
  assert.match(js, /dataset\.overflow = String\(hasOverflow\)/);
  assert.match(css, /\.sc-video-catalog-reel__bar\s*\{[^}]*display:none/s);
  assert.match(css, /\.sc-video-catalog-reel__bar\[data-overflow="true"\]\s*\{[^}]*display:block/s);
});

test("pinning or unpinning refreshes the pinned reel immediately", async () => {
  const js = await read("../video-catalog.js");
  const start = js.indexOf("const togglePin");
  const end = js.indexOf("// The reel is user-scrollable", start);
  assert.ok(start >= 0 && end > start);
  assert.match(js.slice(start, end), /renderReel\(\)/);
});
