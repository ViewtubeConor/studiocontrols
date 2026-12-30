import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../initials-rail.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../initials-rail.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("C4 Initials Rail is a semantic, non-interactive owner marker", () => {
  assert.match(source, /role["']?,\s*["']img["']/);
  assert.match(source, /aria-label/);
  assert.match(source, /Owner/);
  assert.doesNotMatch(source, /createElement\(["']button["']\)/);
});

test("C4 accepts one to three initials and normalizes their display", () => {
  assert.match(source, /MAX_INITIALS\s*=\s*3/);
  assert.match(source, /trim\(\)/);
  assert.match(source, /toUpperCase\(\)/);
  assert.match(source, /Array\.from\(initials\)\.length/);
});

test("C4 inherits canonical global size, typography, pair and geometry tokens", () => {
  for (const token of ["--sc-height"]) {
    assert.ok(css.includes(token), "missing " + token);
  }
  for (const tier of ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"]) {
    assert.ok(tokens.includes('--sc-' + tier + '-height'), "missing global tier " + tier);
  }
  assert.match(source, /dataset\.size\s*=\s*"standard"/);
  assert.match(css, /var\(--sc-height\)/);
  assert.match(source, /sc-control sc-button sc-initials-rail/);
  const baseRule=css.match(/\.sc-initials-rail\s*\{([^}]*)\}/s)?.[1] || "";
  assert.doesNotMatch(baseRule,/font-size|font-weight|line-height|letter-spacing|text-transform|text-stroke|border:|border-radius|height:/);
});

test("C4 is registered in the Badges library group and loaded before library grouping", () => {
  assert.ok(html.indexOf("initials-rail.js") < html.indexOf("library-groups.js"));
  assert.ok(html.includes("initials-rail.css"));
  assert.match(groups, /StudioInitialsRail/);
  const badges = groups.slice(groups.indexOf('id: "badges"'), groups.indexOf('id: "compositions"'));
  assert.match(badges, /StudioInitialsRail/);
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "unique-designs"'));
  assert.doesNotMatch(elements.split("specimenTitles:")[0], /StudioInitialsRail/);
});

test("C4 inherits global typography and pair coloring without local overrides", () => {
  assert.match(source, /sc-control sc-button/);
  assert.doesNotMatch(css, /data-zone|--c[0-9]|data-owner-color|--sc-secondary|--sc-primary/);
});

test("C4 badges size to their content and expose rounded and pill variants",()=>{
  assert.match(source,/shape\s*=\s*["']rectangular["']/);
  assert.ok(source.includes("marker.dataset.shape = shape"));
  assert.ok(source.includes('shapes: Object.freeze(["rectangular","pill"])'));
  assert.match(css,/width:\s*max-content/);
  assert.match(css,/min-width:\s*var\(--sc-rail-size\)/);
  assert.match(css,/max-width:\s*none/);
  assert.match(css,/data-shape=["']pill["'][^}]*border-radius:\s*1000px/s);
  assert.match(css,/data-shape=["']rounded["']/);
  assert.match(css,/\.sc-initials-rail \.sc-button-face\s*\{[^}]*position:\s*relative[^}]*width:\s*max-content/s);
});

test("C4 resets the global button-face upward optical offset for true vertical centering", () => {
  const faceRule=css.match(/\.sc-initials-rail \.sc-button-face\s*\{([^}]*)\}/s)?.[1] || "";
  assert.match(faceRule,/transform:\s*none/);
  assert.match(faceRule,/align-items:\s*center/);
  assert.match(faceRule,/justify-content:\s*center/);
});

test("C4 exposes explicit rectangular and pill shape variants in the specimen", () => {
  assert.match(source,/shape\s*=\s*["']rectangular["']/);
  assert.ok(source.includes('shapes: Object.freeze(["rectangular","pill"])'));
  assert.match(css,/data-shape=["']rectangular["'][^}]*border-radius:\s*var\(--sc-radius\)/s);
  assert.match(css,/data-shape=["']pill["'][^}]*border-radius:\s*1000px/s);
  assert.match(source,/create\(\{ initials:"AMY", shape:"rectangular", avatarSrc:demoAvatar/);
  assert.match(source,/create\(\{ initials:"AMY", shape:"pill", avatarSrc:demoAvatar/);
  assert.doesNotMatch(source,/initials:"Q"/);
  assert.match(source,/:\s*["']rectangular["']/);
  assert.match(source,/shape:\s*["']pill["']/);
});


test("C4 supports profile-image badges with tier-matched circular geometry", () => {
  assert.match(source, /avatarSrc/);
  assert.match(source, /avatarAlt/);
  assert.match(source, /sc-initials-rail-avatar/);
  assert.match(source, /data-avatar/);
  assert.match(css, /\.sc-initials-rail\[data-avatar=["']true["']\]/);
  const avatarRule=css.match(/\.sc-initials-rail-avatar\s*\{([^}]*)\}/s)?.[1] || "";
  assert.match(avatarRule,/width:\s*var\(--sc-height\)/);
  assert.match(avatarRule,/height:\s*var\(--sc-height\)/);
  assert.match(avatarRule,/border:\s*var\(--sc-stroke\)\s+solid\s+var\(--sc-border\)/);
  assert.match(avatarRule,/border-radius:\s*50%/);
  assert.match(avatarRule,/left:\s*calc\(var\(--sc-height\)\s*\*\s*-.5\)/);
  assert.match(avatarRule,/top:\s*50%/);
  assert.match(avatarRule,/translateY\(-50%\)/);
  assert.match(css,/data-avatar=["']true["'][^}]*border-left-color:\s*transparent/s);
  assert.match(css,/data-avatar=["']true["'][^}]*overflow:\s*visible/s);
});

test("C4 profile-image badge keeps initials content clear of the overlapping avatar", () => {
  assert.match(css,/data-avatar=["']true["'][^}]*padding-left:\s*calc\(var\(--sc-height\)\s*\*\s*\.5\s*\+/s);
  assert.match(source,/image\.alt\s*=\s*accessibleAvatar/);
  assert.match(source,/image\.src\s*=\s*String\(avatarSrc\)/);
});


test("C4 profile avatar is included in the badge's outer layout footprint", () => {
  const avatarBadgeRule=css.match(/\.sc-initials-rail\[data-avatar="true"\]\s*\{([^}]*)\}/s)?.[1] || "";
  assert.match(avatarBadgeRule,/margin-inline-start:\s*calc\(var\(--sc-height\)\s*\*\s*\.5\)/);
  assert.match(avatarBadgeRule,/padding-left:\s*calc\(var\(--sc-height\)\s*\*\s*\.5\s*\+/);
  assert.match(css,/\.sc-initials-rail-variants\s*\{[^}]*display:\s*flex[^}]*gap:\s*8px/s);
});

test("C4 rectangular avatar badge keeps top and bottom rails starting at the circle's top and bottom tips", () => {
  const rule=css.match(/\.sc-initials-rail\[data-avatar="true"\]\[data-shape="rectangular"\][\s\S]*?\{([^}]*)\}/)?.[1] || "";
  assert.match(rule,/border-top-left-radius:\s*0/);
  assert.match(rule,/border-bottom-left-radius:\s*0/);
});
