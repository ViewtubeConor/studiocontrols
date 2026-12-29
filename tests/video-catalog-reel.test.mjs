import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("film strip reel sits last in the primary search area, below the filters, and runs full bleed", async () => {
  const js = await read("../video-catalog.js");
  const css = await read("../video-catalog-dropdown.css");
  const search = js.indexOf("sc-video-catalog-menu__search");
  const filters = js.indexOf("data-vc-filters", search);
  const reel = js.indexOf("data-vc-reelbox", filters);
  const list = js.indexOf("data-vc-list", reel);
  assert.ok(search >= 0 && filters > search && reel > filters && list > reel, "reel must follow the filters inside the search area");
  assert.match(css, /\.sc-video-catalog-reel\s*\{[^}]*margin:\s*var\(--sc-dropdown-menu-padding\)\s+calc\(-1 \* var\(--sc-dropdown-menu-padding\)\)\s+calc\(-1 \* var\(--sc-dropdown-menu-padding\)\)/s);
});

test("reel thumbnails are flush: no padding, no white frame, only the selected one has the primary border", async () => {
  const css = await read("../video-catalog-dropdown.css");
  const frame = css.match(/\.sc-video-catalog-reel__frame\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(frame, /padding:\s*0/);
  assert.match(frame, /border:\s*0/);
  assert.match(frame, /background:\s*none/);
  assert.doesNotMatch(frame, /background:\s*#fff/);
  assert.match(css, /\.sc-video-catalog-reel__frame\[data-selected="true"\]::after\s*\{[^}]*border:\s*var\(--sc-stroke\) solid var\(--sc-primary\)/s);
  assert.equal((css.match(/\.sc-video-catalog-reel__frame[^{]*::after/g) || []).length, 1, "the border exists only on the selected frame");
});

test("reel scrolls natively on touch with scroll snap, and only a mouse drags by script", async () => {
  const css = await read("../video-catalog-dropdown.css");
  const js = await read("../video-catalog.js");
  const track = css.match(/\.sc-video-catalog-reel__track\s*\{([^}]*)\}/s)?.[1] ?? "";
  assert.match(track, /overflow-x:\s*auto/);
  assert.match(track, /scroll-snap-type:\s*x mandatory/);
  assert.match(track, /touch-action:\s*pan-x pan-y/);
  assert.match(track, /overscroll-behavior-x:\s*contain/);
  assert.match(css, /\.sc-video-catalog-reel__frame\s*\{[^}]*scroll-snap-align:\s*start/s);
  assert.ok(js.includes('event.pointerType !== "mouse"'), "script drag is mouse only");
  assert.ok(js.includes("pointercancel"));
  assert.doesNotMatch(js, /addEventListener\(["']wheel["']/);
});

test("pin badge is the last badge on each row, capped at five, persisted, and keyboard reachable", async () => {
  const js = await read("../video-catalog.js");
  const css = await read("../video-catalog-dropdown.css");
  assert.ok(js.includes("const MAX_PINS = 5"));
  assert.ok(js.includes("localStorage"));
  assert.ok(js.includes('data-vc-pin="'));
  assert.ok(js.indexOf('tag("calendar"') < js.indexOf('class="sc-video-catalog-pin"'), "pin follows the three icon tags");
  assert.match(css, /\.sc-video-catalog-pin\[aria-pressed="true"\]/);
  assert.ok(js.includes("UNPIN ONE FIRST"));
  assert.ok(js.includes('event.key === "Enter" || event.key === " "'));
});

test("video-catalog.js still parses", () => {
  const path = fileURLToPath(new URL("../video-catalog.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
