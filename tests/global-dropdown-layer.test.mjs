import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const layer = readFileSync(new URL("../dropdown-layer.js", import.meta.url), "utf8");
const legend = readFileSync(new URL("../legend-multi.js", import.meta.url), "utf8");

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

test("shared dropdown layer prefers CSS anchors and native popovers without viewport polling", () => {
  assert.match(layer, /menu\.showPopover\(\)/);
  assert.match(layer, /menu\.style\.top = "anchor\(bottom\)"/);
  assert.match(layer, /menu\.style\.position = "fixed"/);
  assert.match(layer, /supportsAnchors\(\)/);
  assert.match(layer, /menu\.dataset\.scAnchorPositioned = "true"/);
  const nativePath = layer.slice(layer.indexOf("function supportsAnchors"), layer.indexOf("function positionFallback"));
  assert.doesNotMatch(nativePath, /getBoundingClientRect|requestAnimationFrame/);
  assert.doesNotMatch(layer, /scrollTo\(|scrollIntoView/);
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

test("browsers without Popover support retain trigger-relative CSS positioning", () => {
  const legacyBranch = layer.slice(layer.indexOf('if (typeof menu.showPopover !== "function")'), layer.indexOf('menu.setAttribute("popover"'));
  assert.doesNotMatch(legacyBranch, /position\s*=\s*"fixed"/);
  assert.match(legacyBranch, /scLayerLegacyFallback/);
});

test("fallback defaults to trigger width and preserves explicit wide-panel overrides", () => {
  assert.match(layer, /if \(!menu\.dataset\.scLayerWidth\) menu\.dataset\.scLayerWidth = "trigger"/);
  assert.match(layer, /const widthMode = menu\.dataset\.scLayerWidth \|\| "trigger"/);
  assert.match(layer, /menu\.dataset\.scLayerWidth = menu\.classList\.contains\(["']pb-panel["']\) \? ["']content["'] : ["']trigger["']/);
  assert.match(layer, /anchor\.width/);
  assert.match(layer, /menuRect\.width/);
});

test("fallback registry contains only open menus and releases detached menu references", () => {
  assert.match(layer, /const fallbackMenus = new Set\(\)/);
  assert.match(layer, /fallbackMenus\.add\(menu\)/);
  assert.match(layer, /fallbackMenus\.delete\(menu\)/);
  assert.match(layer, /function detach\(menu\)/);
  assert.match(layer, /StudioDropdownLayer = Object\.freeze\(\{ attach, open, close, detach \}\)/);
  assert.match(legend, /StudioDropdownLayer\?\.detach\(menu\)/);
});

test("short viewports constrain fallback menu height before placement", () => {
  assert.match(layer, /maxHeight = Math\.max\(0, viewportHeight - 16\)/);
  assert.match(layer, /menu\.style\.maxHeight = maxHeight \+ "px"/);
  assert.match(layer, /overflowY = "auto"/);
});
