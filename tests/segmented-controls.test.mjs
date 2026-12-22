import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../segmented-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the segmented-control module loads after the base renderer", () => {
  assert.ok(html.indexOf('./app.js') < html.indexOf('./segmented-controls.js'));
});

test("all four segmented button designs are registered", () => {
  for (const name of [
    "Segmented Button",
    "Segmented Multi-Select",
    "Split-Left Segmented Button",
    "Split-Left Segmented Multi-Select"
  ]) assert.ok(app.includes(name), `missing ${name}`);
});

test("each design exposes six options with varied label lengths", () => {
  for (const label of ["VIDEO", "IMAGE", "AUDIO", "DOCUMENTS", "PROJECT FILES", "FAVORITES"]) {
    assert.ok(app.includes(label), `missing ${label}`);
  }
  assert.ok(app.includes('value: "documents"'));
  assert.ok(app.includes('value: "project-files"'));
  assert.ok(app.includes('value: "favorites"'));
  assert.ok(!app.includes("data-segment-all"));
});

test("single-select and multi-select retain their distinct selection behavior", () => {
  assert.ok(app.includes('group.dataset.segmentMode === "single"'));
  assert.ok(app.includes('group.dataset.segmentMode === "multi"'));
  assert.ok(app.includes("aria-pressed"));
  assert.ok(app.includes("data-segment-option"));
});

test("every split option has an icon section using the shared split rail geometry", () => {
  assert.ok(app.includes("sc-segment-icon-section"));
  assert.ok(app.includes("data-segment-icon"));
  assert.ok(css.includes(".sc-segment-icon-section"));
  assert.ok(css.includes("width:var(--sc-split-rail-track)"));
  assert.ok(css.includes("height:100%"));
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

test("rows inherit global size tiers and the shared control perimeter", () => {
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


test("the six segmented options use the requested categories and matching Lucide icons", () => {
  for (const label of ["ALL", "PROJECTS", "CONTENT", "DOCS", "VIDEO", "FAVORITES"]) {
    assert.ok(app.includes(label), `missing ${label}`);
  }
  for (const icon of ["layers", "folder", "layout-grid", "file-text", "video", "star"]) {
    assert.ok(app.includes(`icon: "${icon}"`), `missing Lucide icon ${icon}`);
  }
});

test("the family includes a keyboard-accessible icon-only segmented button group", () => {
  assert.ok(app.includes("Segmented Icon Button Group"));
  assert.ok(app.includes("sc-segment-icon-option"));
  assert.ok(app.includes("data-segment-icon-only"));
  assert.ok(app.includes("aria-label="));
  assert.ok(css.includes(".sc-segment-icon-option"));
  assert.ok(css.includes("var(--sc-height)"));
});
