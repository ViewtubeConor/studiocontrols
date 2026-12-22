import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../segmented-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the system loads a dedicated segmented-control module after the base renderer", () => {
  assert.match(html, /<script defer src="\.\/app\.js"><\/script>[\\s\\S]*<script defer src="\.\/segmented-controls\.js"><\/script>/);
});

test("the four requested segmented button designs are registered", () => {
  for (const name of [
    "Segmented Button",
    "Segmented Multi-Select",
    "Split-Left Segmented Button",
    "Split-Left Segmented Multi-Select"
  ]) assert.ok(app.includes(name), `missing ${name}`);
});

test("each segmented design exposes six labels with deliberately varied text lengths", () => {
  for (const label of ["VIDEO", "IMAGE", "AUDIO", "DOCUMENTS", "PROJECT FILES", "FAVORITES"]) {
    assert.ok(app.includes(label), `missing ${label}`);
  }
  assert.match(app, /SEGMENTED_OPTIONS[\\s\\S]*value: "documents"/);
  assert.match(app, /value: "project-files"/);
  assert.match(app, /value: "favorites"/);
  assert.doesNotMatch(app, /data-segment-all|segmented-all/);
});

test("segmented groups keep exclusive and independent selection behavior", () => {
  assert.match(app, /mode === "single"/);
  assert.match(app, /mode === "multi"/);
  assert.match(app, /aria-pressed=/);
  assert.match(app, /data-segment-option/);
  assert.match(app, /selectedValues/);
});

test("split variants give every option its own shared-geometry icon section", () => {
  assert.match(app, /sc-segment-icon-section/);
  assert.match(app, /data-segment-icon/);
  assert.match(app, /split === "left"[\\s\\S]*sc-segment-icon-section/);
  assert.match(css, /\.sc-segment-icon-section[\\s\\S]*width:\\s*var\\(--sc-split-rail-track\\)/);
  assert.match(css, /\.sc-segment-icon-section[\\s\\S]*height:\\s*100%/);
});

test("segments are measured and packed into additional rows instead of clipping labels", () => {
  assert.match(app, /packSegmentRows/);
  assert.match(app, /getBoundingClientRect\(\)\.width/);
  assert.match(app, /ResizeObserver/);
  assert.match(app, /document\.fonts\?\.ready/);
  assert.match(app, /data-segment-row/);
  assert.match(css, /\.sc-segmented-row/);
  assert.match(css, /overflow:\\s*visible/);
  assert.match(css, /min-width:\\s*max-content/);
});

test("segmented groups inherit global size tokens and canonical split-left rail geometry", () => {
  assert.match(css, /\.sc-segmented-group[^{]*\{[^}]*height:\\s*auto/s);
  assert.match(css, /\.sc-segmented-group[^{]*\{[^}]*overflow:\\s*visible/s);
  assert.match(css, /\.sc-segmented-row[^{]*\{[^}]*height:\\s*var\\(--sc-height\\)/s);
  assert.match(css, /\.sc-segment-option[^{]*\{[^}]*background:\\s*var\\(--sc-primary\\)/s);
  assert.match(css, /\.sc-segmented-row \\.sc-segment-option \\.sc-segment-icon-section/);
});

test("selected and unselected segments use the primary and secondary palette treatments", () => {
  assert.match(css, /--sc-segment-muted:\\s*color-mix\(in srgb,var\(--sc-primary\)/);
  assert.match(css, /--sc-segment-rail-muted:\\s*color-mix\(in srgb,var\(--sc-secondary\)/);
  assert.match(css, /\.sc-segment-option\[aria-pressed="true"\][^{]*\{[^}]*color:\\s*#000/s);
});

test("split icons and segment labels remain accessible and keyboard navigable", () => {
  assert.match(app, /aria-hidden="true"/);
  assert.match(app, /aria-label=/);
  assert.match(app, /ArrowLeft/);
  assert.match(app, /ArrowRight/);
  assert.match(app, /Home/);
  assert.match(app, /End/);
});
