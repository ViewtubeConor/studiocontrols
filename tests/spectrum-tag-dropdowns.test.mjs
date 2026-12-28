import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../spectrum-tag-dropdowns.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the dropdown module and stylesheet load after the spectrum tag module", () => {
  assert.ok(html.includes("./spectrum-tag-dropdowns.css"));
  assert.ok(html.indexOf("./spectrum-tags.js") < html.indexOf("./spectrum-tag-dropdowns.js"));
});

test("exactly designs 1, 3 and 4 are shipped", () => {
  for (const name of ["Spectrum Rail", "Tag Swatch Matrix", "Spectrum Checklist"]) assert.ok(js.includes(name), name);
  assert.equal((js.match(/className: "sc-tagdd--/g) || []).length, 3);
});

test("tags come from the shared StudioSpectrumTag port at its 20px bracket", () => {
  assert.ok(js.includes("StudioSpectrumTag"));
  assert.ok(js.includes("createStudioSpectrumTag"));
  assert.ok(js.includes("getAlphabeticalSpectrumColor"));
  assert.ok(js.includes('size: "20px"') || js.includes('size = "20px"'));
});

test("labels are alphabetical, which is also spectrum order", () => {
  assert.ok(js.includes("localeCompare"));
});

test("multi-select toggles and deselects, with clear-all", () => {
  assert.ok(js.includes("selected.has(label)"));
  assert.ok(js.includes("selected.delete(label)"));
  assert.ok(js.includes("selected.clear()"));
});

test("accessibility: checkbox rows, pressed tags, expanded trigger", () => {
  assert.ok(js.includes('role="checkbox"'));
  assert.ok(js.includes("aria-checked"));
  assert.ok(js.includes("aria-pressed"));
  assert.ok(js.includes("aria-expanded"));
});

test("geometry follows the global tier tokens and has no fixed tier sizes", () => {
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-text-stroke", "--sc-secondary"]) {
    assert.ok(css.includes(token), token);
  }
  assert.doesNotMatch(css, /height:\s*44px/);
  assert.doesNotMatch(css, /box-shadow:\s*[^n]/);
});

test("selected tag state is the saturated spectrum tag, not a new colour", () => {
  assert.ok(css.includes("color-mix(in srgb, var(--tagdd-c) 35%, white)"));
  assert.ok(css.includes("is-on"));
  assert.ok(js.includes("is-selected"));
});

test("the trigger and the open menu are white", () => {
  assert.match(css.match(/\.sc-tagdd-trigger\s*\{([^}]+)\}/)[1], /background:\s*#fff/);
  assert.match(css.match(/\.sc-tagdd-menu\s*\{([^}]+)\}/)[1], /background:\s*#fff/);
});

test("extra selected tags show as text-free tint squares using the unselected tag styling", () => {
  assert.ok(js.includes("squareMarkup"));
  assert.ok(js.includes("labels.slice(full)"));
  const rule = css.match(/\.sc-tagdd-sq\s*\{([^}]+)\}/)[1];
  assert.ok(rule.includes("color-mix(in srgb, var(--vt-spectrum-tag-color) 35%, white)"));
  assert.ok(rule.includes("color-mix(in srgb, var(--vt-spectrum-tag-color) 50%, var(--tagdd-sq-fill))"));
  assert.doesNotMatch(js.match(/const squareMarkup[^\n]+/)[0], /\$\{label\}<\/i>/);
});

test("overflow falls back from first tag + squares, to all squares, to the black count badge", () => {
  assert.ok(js.includes("scrollWidth"));
  assert.ok(js.includes("ResizeObserver"));
  const first = js.indexOf("labels.slice(full)");
  const all = js.indexOf("squares(labels)");
  const badge = js.indexOf('class="sc-tagdd-count"');
  assert.ok(first > -1 && first < all && all < badge);
  assert.match(css, /\.sc-tagdd-count\s*\{[^}]*background:\s*#000/);
});

test("trigger contents are centered and the chevron is pinned right", () => {
  const trig = css.match(/\.sc-tagdd-trigger\s*\{([^}]+)\}/)[1];
  assert.match(trig, /justify-content:\s*center/);
  assert.match(trig, /padding:\s*0 calc\(var\(--tagdd-chevron\) \+ 14px\)/);
  assert.match(css.match(/\.sc-tagdd-chevron\s*\{([^}]+)\}/)[1], /position:\s*absolute/);
  assert.match(css, /\.sc-tagdd-value > :first-child\s*\{\s*margin-left:\s*auto/);
  assert.match(css, /\.sc-tagdd-value > :last-child\s*\{\s*margin-right:\s*auto/);
});

test("the menu has rounded corners on all four sides", () => {
  assert.match(css.match(/\.sc-tagdd-menu\s*\{([^}]+)\}/)[1], /border-radius:\s*var\(--sc-radius\);/);
});

test("matrix tags grow so every wrapped row has equal width", () => {
  assert.match(css.match(/\.sc-tagdd-matrix > \.vt-studio-spectrum-tag\s*\{([^}]+)\}/)[1], /flex:\s*1 1 auto/);
});

test("trigger shows up to three full tags in spectrum order, trying fewer before going all squares", () => {
  assert.ok(js.includes("MAX_FULL_TAGS = 3"));
  assert.ok(js.includes("LABELS.filter((label) => selected.has(label))"));
  assert.match(js, /full >= 1; full -= 1/);
  assert.ok(js.indexOf("full -= 1") < js.indexOf("squares(labels)"));
});

test("the three spectrum dropdowns mount as their own Dropdowns subgroup specimen", () => {
  assert.match(js, /dataset\.primitiveFamily = "spectrum-tag-dropdowns"/);
  assert.match(js, /className = "sc-stage sc-tagdd-stage"/);
  assert.match(js, /collapsed:\s*true/);
  assert.doesNotMatch(js, /document\.querySelector\('\[data-primitive="StudioDropdown"\] \.sc-family-container'\)/);
  assert.doesNotMatch(js, /sc-tagdd-specimen-label/);
  assert.doesNotMatch(js, /sc-tagdd-family/);
});

test("the spectrum dropdown family adds only the three controls without intervening headings or captions", () => {
  assert.match(js, /const dropdowns = DESIGNS\.map\(\(design\) => createDropdown\(design, \{ collapsed: true \}\)\)/);
  assert.match(js, /dropdowns\.forEach\(\(dropdown\) => dropdown\._refresh\(\)\)/);
  assert.doesNotMatch(js, /MULTI-SELECT · TAP A SELECTED TAG AGAIN/);
});

test("all three spectrum dropdown menus start closed and their triggers report collapsed", () => {
  assert.match(js, /aria-expanded="\$\{String\(!collapsed\)\}"/);
  assert.match(js, /\$\{collapsed \? "hidden" : ""\}/);
  assert.match(js, /function createDropdown\(design, \{ collapsed = true/);
});

test("the family specimens contain no repeated floating TAGS labels or explanatory headings", () => {
  assert.doesNotMatch(js, /<span class="sc-tagdd-label">TAGS<\/span>/);
  assert.doesNotMatch(js, /<h2>Spectrum tag dropdowns<\/h2>|sc-tagdd-specimen-label/);
});
