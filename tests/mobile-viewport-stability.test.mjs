import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("playlist dropdown opening does not focus a text field or summon the mobile keyboard", async () => {
  const js = await read("../playlist-dropdown.js");
  assert.doesNotMatch(js, /trigger\.addEventListener\(["']click["'],\s*\(\)\s*=>\s*\{[\s\S]{0,180}?searchInput\.focus\(\)/);
  assert.doesNotMatch(js, /nameInput\.focus\(\)/);
  assert.match(js, /data-playlist-search-go[\s\S]{0,100}?searchInput\.focus\(\)/);
});

test("video catalog opening never auto-focuses search or moves the viewport", async () => {
  const js = await read("../video-catalog.js");
  assert.doesNotMatch(js, /if\s*\(open\)\s*\{\s*input\.focus\(\)/);
  assert.doesNotMatch(js, /\.scrollIntoView\s*\(/);
  assert.doesNotMatch(js, /\.scrollTo\s*\(/);
  assert.doesNotMatch(js, /addEventListener\(["']wheel["']/);
  assert.doesNotMatch(js, /list\.scrollTop\s*=/);
});

test("open video catalog menu escapes module and section clipping", async () => {
  const css = await read("../video-catalog-dropdown.css");
  assert.match(css, /\.sc-video-catalog\[data-open="true"\]\s*\{[^}]*z-index/s);
  assert.match(css, /\.sc-module:has\(\.sc-video-catalog\[data-open="true"\]\)\s*\{[^}]*overflow:\s*visible/s);
  assert.match(css, /\.sc-section:has\(\.sc-video-catalog\[data-open="true"\]\)\s*\{[^}]*overflow:\s*visible/s);
});

test("dropdown menu layering does not install a viewport-repositioning system", async () => {
  const html = await read("../index.html");
  assert.doesNotMatch(html, /dropdown-top-layer\.js/);
});

test("every dropdown family uses the shared native top layer when supported", async () => {
  const layer = await read("../dropdown-layer.js");
  const legend = await read("../legend-multi.js");
  const video = await read("../video-catalog.js");
  const spectrum = await read("../spectrum-tag-dropdowns.js");
  const html = await read("../index.html");
  assert.match(layer, /showPopover/);
  assert.match(layer, /position-anchor/);
  const anchorPath = layer.slice(layer.indexOf("if (supportsAnchors())"), layer.indexOf("// Do not remove the Popover attribute"));
  assert.doesNotMatch(anchorPath, /getBoundingClientRect|requestAnimationFrame/);
  assert.match(layer, /window\.addEventListener\("scroll", scheduleFallbackPosition, true\)/);
  assert.doesNotMatch(layer, /scrollIntoView|scrollTo\s*\(/);
  assert.match(legend, /StudioDropdownLayer\?\.attach\(trigger, menu\)/);
  assert.match(video, /StudioDropdownLayer\?\.attach\(trigger, menu\)/);
  assert.match(spectrum, /StudioDropdownLayer\?\.attach\(trigger, menu\)/);
  assert.ok(html.indexOf('src="./dropdown-layer.js"') < html.indexOf('src="./legend-multi.js"'));
});

test("global dropdown layer uses browser top-layer and anchor positioning instead of parent overflow exceptions", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-menu\[data-sc-native-top-layer="true"\]/);
  assert.match(css, /\.sc-video-catalog-menu\[data-sc-native-top-layer="true"\]/);
  assert.match(css, /\.sc-tagdd-menu\[data-sc-native-top-layer="true"\]/);
  assert.match(css, /top:\s*anchor\(bottom\)/);
  assert.match(css, /left:\s*anchor\(left\)/);
  assert.match(css, /width:\s*anchor-size\(width\)/);
  assert.match(css, /position-try-fallbacks:\s*flip-block,\s*flip-inline/);
});
