import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const layer = readFileSync(new URL("../dropdown-layer.js", import.meta.url), "utf8");

test("direct StudioDropdown uses the shared native top-layer helper on open and close", () => {
  assert.match(app, /StudioDropdownLayer\?\.attach\(trigger, menu\)/);
  assert.match(app, /StudioDropdownLayer\?\.open\(menu\)/);
  assert.match(app, /StudioDropdownLayer\?\.close\(dropdown\.querySelector\("\.sc-menu"\)\)/);
});

test("legacy video menu uses the shared top layer and preserves reachable scrolling", () => {
  assert.match(app, /StudioDropdownLayer\?\.attach\(videoTrigger, videoMenu\)/);
  assert.match(app, /StudioDropdownLayer\?\.open\(videoMenu\)/);
  assert.match(app, /StudioDropdownLayer\?\.close\(videoMenu\)/);
  assert.match(css, /\.sc-video-menu\[data-sc-native-top-layer="true"\]/);
  assert.match(css, /\.sc-video-menu\[data-sc-native-top-layer="true"\][^{]*\{[^}]*max-height:[^}]*overflow-y:\s*auto/s);
});

test("shared dropdown layer uses CSS anchors and native popovers, not scroll-position polling", () => {
  assert.match(layer, /menu\.showPopover\(\)/);
  assert.match(layer, /menu\.style\.top = "anchor\(bottom\)"/);
  assert.match(layer, /menu\.style\.position = "fixed"/);
  assert.doesNotMatch(layer, /getBoundingClientRect|requestAnimationFrame|scrollTo\(|scrollIntoView/);
});

test("unsupported CSS anchor positioning still keeps menus in the native top layer", () => {
  assert.doesNotMatch(layer, /menu\.removeAttribute\(["']popover["']\)/);
  assert.match(layer, /menu\.setAttribute\(["']popover["'],\s*["']manual["']\)/);
  assert.match(layer, /menu\.showPopover\(\)/);
  assert.match(layer, /getBoundingClientRect\(\)/);
  assert.match(layer, /requestAnimationFrame/);
});

test("fallback menu anchoring tracks trigger scroll without scripted page movement", () => {
  assert.match(layer, /addEventListener\(["']scroll["']/);
  assert.match(layer, /addEventListener\(["']resize["']/);
  assert.match(layer, /trigger\.getBoundingClientRect\(\)/);
  assert.doesNotMatch(layer, /scrollTo\(|scrollIntoView\(/);
});

test("native popovers are opened in interaction order so the newest menu occupies the top layer", () => {
  assert.match(layer, /menu\.showPopover\(\)/);
  assert.match(layer, /menu\.matches\(["']:popover-open["']\)/);
  assert.match(layer, /menu\.hidePopover\(\)/);
});
