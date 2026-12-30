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
  assert.match(time, /border-left:0/);
});

test("publisher time option columns remain constrained to the trigger-width panel", async () => {
  const css = await read("../publish-bar.css");
  const options = css.match(/\.pb-time-options\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(options, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /\.pb-time-options \.sc-option\s*\{[^}]*width:100%[^}]*min-width:0/s);
});

test("video catalog menu keeps donor header spacing around the search input and filter toggle", async () => {
  const css = await read("../video-catalog-dropdown.css");
  assert.match(css, /\.sc-video-catalog-menu__search\s*\{[^}]*padding:\s*var\(--sc-dropdown-menu-padding\)/s);
  assert.match(css, /\.sc-video-catalog-menu__filters\s*\{[^}]*padding:\s*var\(--sc-dropdown-menu-padding\)\s+0\s+0/s);
  assert.match(css, /\.sc-video-catalog-reel\s*\{[^}]*margin:\s*var\(--sc-dropdown-menu-padding\)\s+calc\(-1 \* var\(--sc-dropdown-menu-padding\)\)\s+calc\(-1 \* var\(--sc-dropdown-menu-padding\)\)/s);
});

test("video catalog reel contains pinned videos only and fills unused slots with pin hints", async () => {
  const js = await read("../video-catalog.js");
  const start = js.indexOf("function renderReel()");
  const end = js.indexOf("function renderList()", start);
  const render = js.slice(start, end);
  assert.match(render, /state\.pins\.map\(\(id\) => VIDEOS\.find/);
  assert.match(render, /VISIBLE_PIN_SLOTS - pinned\.length/);
  assert.match(render, /sc-video-catalog-reel__placeholder/);
  assert.match(render, /icon\("pin"\)/);
  assert.match(js, /StudioScrollStrip/);
  assert.match(await read("../studio-scroll-strip.js"), /const VISIBLE_SLOTS = 5/);
  assert.match(await read("../video-catalog-dropdown.css"), /--sc-vc-per:\s*5/);
  assert.doesNotMatch(js, /MAX_PINS/);
  assert.doesNotMatch(render, /const rows = visible\(\)/);
});

test("reel scrollbar is an interactive control that stays synced with the pinned reel", async () => {
  const css = await read("../studio-scroll-strip.css");
  const js = await read("../studio-scroll-strip.js");
  const catalog = await read("../video-catalog.js");
  assert.match(js, /track\.addEventListener\("scroll", update, \{ passive: true \}\)/);
  assert.match(js, /role", "scrollbar"/);
  assert.match(js, /data-scroll-strip-bar/);
  assert.match(js, /scrollFromBarX/);
  assert.match(js, /setPointerCapture/);
  assert.match(js, /aria-disabled/);
  assert.match(js, /clientWidth \/ Math\.max\(track\.scrollWidth, 1\)/);
  assert.match(catalog, /StudioScrollStrip\.createStrip/);
  assert.match(catalog, /StudioScrollStrip\.bind/);
  assert.match(css, /\.sc-scroll-strip__bar\s*\{[^}]*display:\s*block/s);
  assert.match(css, /\.sc-scroll-strip__bar\s*\{[^}]*background:\s*#000/s);
  assert.match(css, /\.sc-scroll-strip__bar\[aria-disabled="true"\] > i\s*\{[^}]*--sc-rail-disabled-foreground/s);
  assert.doesNotMatch(css, /\.sc-scroll-strip__bar\s*\{[^}]*display:\s*none/s);
  assert.doesNotMatch(css, /!important/);
  assert.doesNotMatch(js, /!important/);
});

test("empty pinned thumbnail cells use a black field and a centered white pin at three times the previous size", async () => {
  const css = await read("../studio-scroll-strip.css");
  const placeholder = css.match(/\.sc-scroll-strip__placeholder\s*\{([^}]*)\}/s)?.[1] ?? "";
  const icon = css.match(/\.sc-scroll-strip__placeholder > svg\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(placeholder, /background:\s*#000/);
  assert.match(placeholder, /color:\s*#fff/);
  assert.match(placeholder, /place-items:\s*center/);
  assert.match(icon, /width:\s*72%/);
  assert.match(icon, /height:\s*72%/);
  assert.match(icon, /stroke:\s*currentColor/);
});

test("pinning or unpinning refreshes the pinned reel immediately", async () => {
  const js = await read("../video-catalog.js");
  const start = js.indexOf("const togglePin");
  const end = js.indexOf("// The reel is user-scrollable", start);
  assert.ok(start >= 0 && end > start);
  assert.match(js.slice(start, end), /renderReel\(\)/);
});
