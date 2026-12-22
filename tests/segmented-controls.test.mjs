import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../segmented-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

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

test("all six requested categories are in the requested order and use appropriate Lucide icons", () => {
  const expected = [
    ['value: "all"', 'label: "ALL"', 'icon: "layers"'],
    ['value: "projects"', 'label: "PROJECTS"', 'icon: "folder"'],
    ['value: "content"', 'label: "CONTENT"', 'icon: "layout-grid"'],
    ['value: "docs"', 'label: "DOCS"', 'icon: "file-text"'],
    ['value: "video"', 'label: "VIDEO"', 'icon: "video"'],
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
  assert.ok(css.includes("width:var(--sc-rail-size)"));
  assert.ok(css.includes("height:var(--sc-rail-size)"));
  assert.ok(css.includes("border-right:var(--sc-stroke) solid var(--sc-border)"));
});

test("the icon-only group uses accessible icon buttons and global square tier geometry", () => {
  assert.ok(app.includes("sc-segment-icon-option"));
  assert.ok(app.includes("data-segment-icon-only"));
  assert.ok(app.includes("segmentedIconGroup("));
  assert.ok(app.includes('title="${label}"'));
  assert.ok(css.includes(".sc-segmented-icon-group .sc-segmented-row > .sc-segment-icon-option"));
  assert.ok(css.includes("width:var(--sc-height)"));
  assert.ok(css.includes("height:var(--sc-height)"));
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

test("segments remain accessible and keyboard navigable", () => {
  assert.ok(app.includes('aria-hidden="true"'));
  assert.ok(app.includes("aria-label="));
  for (const key of ["ArrowLeft", "ArrowRight", "Home", "End"]) assert.ok(app.includes(key));
});

test("segmented labels use true global vertical centering without positional nudges", () => {
  const labelRule = css.match(/\\.sc-segment-label\\s*\\{([^}]+)\\}/);
  assert.ok(labelRule, "segmented label rule exists");
  assert.match(labelRule[1], /align-items:center/);
  assert.doesNotMatch(labelRule[1], /transform:/);
  assert.doesNotMatch(css, /\\.sc-segment-label[^}]*transform:translateY/);
});

test("split icon sections are square at every global size tier and use the shared split icon scale", () => {
  const iconSection = css.match(/\\.sc-segment-icon-section\\s*\\{([^}]+)\\}/);
  assert.ok(iconSection, "split icon section rule exists");
  assert.match(iconSection[1], /width:var\\(--sc-rail-size\\)/);
  assert.match(iconSection[1], /height:var\\(--sc-rail-size\\)/);
  assert.match(iconSection[1], /flex:0 0 var\\(--sc-rail-size\\)/);
  assert.doesNotMatch(iconSection[1], /--sc-split-rail-track/);
  const icon = css.match(/\\.sc-segment-icon\\s*\\{([^}]+)\\}/);
  assert.ok(icon, "split icon rule exists");
  assert.match(icon[1], /width:min\\(var\\(--sc-font-size\\),90%\\)/);
  assert.match(icon[1], /height:min\\(var\\(--sc-font-size\\),90%\\)/);
});

test("obsolete fixed-column segmented rules and duplicate layout overrides are removed", () => {
  assert.doesNotMatch(css, /grid-template-columns:repeat\\(3,minmax\\(0,1fr\\)\\)/);
  assert.doesNotMatch(css, /grid-template-columns:var\\(--sc-split-rail-track\\) repeat\\(3,minmax\\(0,1fr\\)\\)/);
  assert.equal((css.match(/\\.sc-segmented-group\\.sc-control\\s*\\{/g) || []).length, 1);
});
