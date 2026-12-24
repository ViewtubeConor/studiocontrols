import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the direct StudioDropdown primitive opens and closes through the shared top-layer helper", async () => {
  const js = await read("../app.js");
  assert.match(js, /globalThis\.StudioDropdownLayer\?\.attach\(trigger, menu\)/);
  assert.match(js, /globalThis\.StudioDropdownLayer\?\.open\(menu\)/);
  assert.match(js, /globalThis\.StudioDropdownLayer\?\.close\(dropdown\.querySelector\("\.sc-menu"\)\)/);
});

test("the legacy video catalog uses the top layer and does not focus search on open", async () => {
  const js = await read("../app.js");
  assert.match(js, /StudioDropdownLayer\?\.attach\(videoTrigger, videoMenu\)/);
  assert.match(js, /StudioDropdownLayer\?\.open\(videoMenu\)/);
  assert.match(js, /StudioDropdownLayer\?\.close\(videoMenu\)/);
  assert.doesNotMatch(js, /if\s*\(open\)\s*catalog\.querySelector\("\[data-video-search\]"\)\?\.focus/);
});
