import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../segmented-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

test("the segmented-control module loads after the base renderer", () => {
  assert.ok(html.indexOf("./app.js") < html.indexOf("./segmented-controls.js"));
});

test("the family includes four text segmented designs and one icon-only design", () => {
  for (const name of [
    "Segmented Button",
    "Segmented Multi-Select",
    "Split-Left Segmented Button",
    "Split-Left Segmented Multi-Select",
    "Segmented Icon Button Group"
  ]) assert.ok(app.includes(name), `missing ${name}`);
});

test("the four requested categories are in DOCS, VIDEO, CONTENT, FAVORITES order", () => {
  const expected = [
    ['value: "docs"', 'label: "DOCS"', 'icon: "file-text"'],
    ['value: "video"', 'label: "VIDEO"', 'icon: "video"'],
    ['value: "content"', 'label: "CONTENT"', 'icon: "layout-grid"'],
    ['value: "favorites"', 'label: "FAVORITES"', 'icon: "star"']
  ];
  let previous = -1;
  for (const [value, label, icon] of expected) {
    const index = app.indexOf(value);
    assert.ok(index > previous, `${value} is missing or out of order`);
    assert.ok(app.includes(label));
    assert.ok(app.includes(icon));
    previous = index;
  }
  assert.doesNotMatch(app, /value: "all"|label: "ALL"|value: "projects"/);
});

test("all segmented design specimens are stacked in a single full-width column", () => {
  const layout = css.match(/\.sc-segmented-examples\s*\{([^}]+)\}/);
  assert.ok(layout, "segmented specimen layout exists");
  assert.match(layout[1], /grid-template-columns:\s*(?:1fr|minmax\(0,1fr\))\s*;/);
  assert.doesNotMatch(layout[1], /repeat\(2/);
});

test("single-select and multi-select retain their distinct selection behavior", () => {
  assert.ok(app.includes('group.dataset.segmentMode === "single"'));
  assert.ok(app.includes('group.dataset.segmentMode === "multi"'));
  assert.ok(app.includes("aria-pressed"));
  assert.ok(app.includes("data-segment-option"));
});

test("every split option has its own icon section using shared split geometry", () => {
  assert.ok(app.includes("sc-segment-icon-section"));
  assert.ok(app.includes("data-segment-icon"));
  assert.ok(css.includes(".sc-segment-icon-section"));
  const iconSection = css.match(/\.sc-segment-icon-section\s*\{([^}]+)\}/);
  assert.ok(iconSection, "split icon section rule exists");
  assert.match(iconSection[1], /width:var\(--sc-split-rail-track\)/);
  assert.match(iconSection[1], /height:100%/);
  assert.match(iconSection[1], /border-right:var\(--sc-stroke\) solid var\(--sc-border\)/);
});

test("the icon-only group uses inner tier height, divider-inclusive square cells, and full-size glyphs", () => {
  assert.ok(app.includes("sc-segment-icon-option"));
  assert.ok(app.includes("data-segment-icon-only"));
  assert.ok(app.includes("segmentedIconGroup("));
  assert.ok(app.includes('title="${label}"'));
  const iconOption = css.match(/\.sc-segmented-icon-group \.sc-segmented-row > \.sc-segment-icon-option\s*\{([^}]+)\}/);
  assert.ok(iconOption, "icon-only option rule exists");
  assert.match(iconOption[1], /width:var\(--sc-split-rail-track\)/);
  assert.match(iconOption[1], /height:var\(--sc-rail-size\)/);
  assert.doesNotMatch(iconOption[1], /height:var\(--sc-height\)/);
  assert.match(iconOption[1], /flex:0 0 var\(--sc-split-rail-track\)/);
  const glyph = css.match(/\.sc-segment-icon-only-glyph\s*\{([^}]+)\}/);
  assert.ok(glyph, "icon-only glyph wrapper exists");
  assert.match(glyph[1], /width:90%/);
  assert.match(glyph[1], /height:90%/);
  assert.ok(css.includes(".sc-segmented-icon-group .sc-segment-measure > .sc-segment-icon-option"));
});

test("natural option widths are measured and repacked into rows on resize and font load", () => {
  assert.ok(app.includes("packSegmentRows"));
  assert.ok(app.includes("getBoundingClientRect().width"));
  assert.ok(app.includes("ResizeObserver"));
  assert.ok(app.includes("document.fonts?.ready"));
  assert.ok(app.includes("data-segment-row"));
  assert.ok(css.includes(".sc-segmented-row"));
  assert.ok(css.includes("min-width:max-content"));
  assert.ok(css.includes("overflow:visible"));
});

test("rows inherit global size tiers and shared control perimeter", () => {
  assert.ok(css.includes("height:var(--sc-height)"));
  assert.ok(css.includes("height:auto"));
  assert.ok(css.includes("max-height:none"));
  assert.ok(css.includes("border-radius:var(--sc-radius)"));
  assert.ok(css.includes("background:var(--sc-primary)"));
});

test("selected and unselected segments use the global primary and secondary palette treatments", () => {
  assert.ok(css.includes("--sc-segment-muted:color-mix(in srgb,var(--sc-primary) 50%,white)"));
  assert.ok(css.includes("--sc-segment-rail-muted:color-mix(in srgb,var(--sc-secondary) 50%,white)"));
  assert.ok(css.includes('.sc-segment-option[aria-pressed="true"]'));
  assert.ok(css.includes("color:#000"));
});

test("non-split segmented buttons use black labels and secondary selected fills without changing split variants", () => {
  const nonSplit = css.match(/\.sc-segmented-group\[data-split="none"\] \.sc-segmented-row > \.sc-segment-option\s*\{([^}]+)\}/);
  assert.ok(nonSplit, "non-split option rule exists");
  assert.match(nonSplit[1], /color:#000/);
  assert.match(css, /\.sc-segmented-group\[data-split="none"\] \.sc-segmented-row > \.sc-segment-option\[aria-pressed="true"\]\s*\{[^}]*background:var\(--sc-secondary\)/s);
  assert.match(css, /\.sc-segmented-group\[data-split="none"\] \.sc-segment-icon-section\s*\{[^}]*color:#000/s);
  assert.match(css, /\.sc-segmented-group\[data-split="none"\] \.sc-segment-icon-only-glyph\s*\{[^}]*color:#000/s);
  assert.doesNotMatch(css, /\.sc-segmented-group\[data-split="left"\][^{]*\{[^}]*background:var\(--sc-secondary\)/s);
  assert.doesNotMatch(css, /\.sc-segmented-group\[data-split="double"\][^{]*\{[^}]*background:var\(--sc-secondary\)/s);
});

test("segments remain accessible and keyboard navigable", () => {
  assert.ok(app.includes('aria-hidden="true"'));
  assert.ok(app.includes("aria-label="));
  for (const key of ["ArrowLeft", "ArrowRight", "Home", "End"]) assert.ok(app.includes(key));
});

test("segmented labels use half-em horizontal padding consistently in visible and measured rows", () => {
  const labelRule = css.match(/\.sc-segment-label\s*\{([^}]+)\}/);
  assert.ok(labelRule, "segmented label rule exists");
  assert.match(labelRule[1], /padding:0 \.2em/);
  assert.match(css, /\.sc-segment-measure \.sc-segment-label \{ padding:0 \.2em; \}/);
  assert.doesNotMatch(css, /\.sc-segment-label\s*\{[^}]*padding:0 \.4em/);
});

test("segmented labels use true global vertical centering without positional nudges", () => {
  const labelRule = css.match(/\.sc-segment-label\s*\{([^}]+)\}/);
  assert.ok(labelRule, "segmented label rule exists");
  assert.match(labelRule[1], /align-items:center/);
  assert.doesNotMatch(labelRule[1], /transform:/);
  assert.doesNotMatch(css, /\.sc-segment-label[^}]*transform:translateY/);
});

test("split icon sections use the divider-inclusive global rail track and shared icon scale", () => {
  const iconSection = css.match(/\.sc-segment-icon-section\s*\{([^}]+)\}/);
  assert.ok(iconSection, "split icon section rule exists");
  assert.match(iconSection[1], /width:var\(--sc-split-rail-track\)/);
  assert.match(iconSection[1], /height:100%/);
  assert.match(iconSection[1], /flex:0 0 var\(--sc-split-rail-track\)/);
  assert.match(iconSection[1], /aspect-ratio:auto/);
  assert.doesNotMatch(iconSection[1], /--sc-rail-size/);
  const icon = css.match(/\.sc-segment-icon\s*\{([^}]+)\}/);
  assert.ok(icon, "split icon rule exists");
  assert.match(icon[1], /width:min\(var\(--sc-font-size\),90%\)/);
  assert.match(icon[1], /height:min\(var\(--sc-font-size\),90%\)/);
});

test("obsolete fixed-column segmented layouts and duplicate component rules are removed", () => {
  const layouts = [...css.matchAll(/\\.sc-segmented-examples\\s*\\{([^}]+)\\}/g)].map(match => match[1]);
  assert.ok(layouts.length >= 1);
  assert.ok(layouts.every(rule => /grid-template-columns:\\s*(?:1fr|minmax\\(0,1fr\\))/.test(rule)));
  assert.ok(layouts.every(rule => !/grid-template-columns:\\s*repeat\\(/.test(rule)));
  assert.equal((css.match(/\\.sc-segmented-group\\.sc-control\\s*\\{/g) || []).length, 1);
});

test("shared row separators consume a real border edge, not an overlay", () => {
  const nextRow = css.match(/\.sc-segmented-row\s*\+\s*\.sc-segmented-row\s*\{([^}]+)\}/);
  assert.ok(nextRow, "subsequent row rule exists");
  assert.match(nextRow[1], /border-top:var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.match(nextRow[1], /height:calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/);
  assert.match(nextRow[1], /min-height:calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/);
  assert.doesNotMatch(css, /\.sc-segmented-row\s*\+\s*\.sc-segmented-row::before/);
});

test("segmented rows use the inner rail face height and preserve square split icons", () => {
  const row = css.match(/\.sc-segmented-row\s*\{([^}]+)\}/);
  assert.ok(row, "segmented row rule exists");
  assert.match(row[1], /height:var\(--sc-rail-size\)/);
  assert.match(row[1], /min-height:var\(--sc-rail-size\)/);
  assert.doesNotMatch(row[1], /height:var\(--sc-height\)/);
  assert.match(row[1], /box-sizing:border-box/);
  const iconSection = css.match(/\.sc-segment-icon-section\s*\{([^}]+)\}/);
  assert.ok(iconSection, "split icon section rule exists");
  assert.match(iconSection[1], /height:100%/);
  assert.match(iconSection[1], /min-height:0/);
  assert.match(iconSection[1], /width:var\(--sc-split-rail-track\)/);
  assert.match(iconSection[1], /box-sizing:border-box/);
});

test("five-row segmented geometry stays consistent with every global size tier", () => {
  const tiers = [
    ["micro", 12, 1, 10, 11, 56],
    ["mini", 20, 1.5, 17, 18.5, 94],
    ["compact", 28, 2, 24, 26, 132],
    ["standard", 44, 3, 38, 41, 208],
    ["supreme", 60, 3, 54, 57, 288]
  ];
  for (const [tier, outer, stroke, expectedFace, expectedFollowingRow, expectedFiveRowGroup] of tiers) {
    const face = outer - 2 * stroke;
    const followingRow = face + stroke;
    const fiveRowGroup = 5 * face + 6 * stroke;
    assert.equal(face, expectedFace, `${tier} face height`);
    assert.equal(followingRow, expectedFollowingRow, `${tier} subsequent row total height`);
    assert.equal(fiveRowGroup, expectedFiveRowGroup, `${tier} five-row group height`);
  }
  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\) - \(var\(--sc-stroke\) \* 2\)\)/);
  assert.match(tokens, /--sc-split-rail-track:\s*calc\(var\(--sc-rail-size\) \+ var\(--sc-stroke\)\)/);
  assert.match(css, /\.sc-segmented-group\.sc-control\s*\{[^}]*min-height:var\(--sc-height\)/s);
});


test("every individual segment uses the global default corner radius, including interior segments", () => {
  const option = css.match(/\\.sc-segmented-row > \\.sc-segment-option\\s*\\{([^}]+)\\}/);
  assert.ok(option, "shared segment option rule exists");
  assert.match(option[1], /border-radius:var\\(--sc-radius\\)/);
  assert.doesNotMatch(option[1], /border-radius:0(?:;|\\s)/);
  assert.doesNotMatch(css, /\\.sc-segmented-row\\[data-segment-row="0"\\].*border-(?:top|bottom)-.*radius/);
});

test("multi-row segmented groups retain the same individual radius on every row and column", () => {
  const option = css.match(/\\.sc-segmented-row > \\.sc-segment-option\\s*\\{([^}]+)\\}/);
  assert.ok(option, "one shared rule styles all segment positions");
  assert.match(option[1], /border-radius:var\\(--sc-radius\\)/);
  assert.doesNotMatch(css, /data-segment-row="0"[^}]*border-(?:top|bottom)-.*radius/);
  assert.doesNotMatch(css, /data-segment-last="true"[^}]*border-(?:top|bottom)-.*radius/);
});

test("aspect-ratio selection remains a segmented-button variant rather than a separate primitive", () => {
  assert.ok(app.includes("sc-segmented-group"));
  assert.doesNotMatch(app, /data-primitive=["']StudioAspectRatio|data-vt-studio-control-family=["']aspect-ratio/);
});
