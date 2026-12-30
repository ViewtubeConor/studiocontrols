import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../upload-frame.css", import.meta.url), "utf8");

test("Metadata Tight Reveal is a third upload-frame variant beside Standard and Publisher", () => {
  assert.ok(app.includes('StudioUploadFrame(id + "-metadata", "metadata")'));
  assert.ok(app.includes("TIGHT REVEAL"));
  assert.ok(css.includes('.sc-upload-frame[data-variant="metadata"]'));
});

test("Metadata variant retains seven nested 5px reveal bands and a 16:9 canvas", () => {
  assert.ok(css.includes("inset: calc(var(--layer) * 5px)"));
  assert.ok(css.includes("inset: 30px"));
  assert.ok(css.includes(".sc-upload-layer:nth-child(n+8):not(.sc-upload-layer-core)"));
  assert.ok(css.includes("aspect-ratio: 16 / 9"));
});

test("Metadata variant keeps shared upload, image/video preview and keyboard/drag-drop hooks", () => {
  assert.ok(app.includes("data-upload-input"));
  assert.ok(app.includes("data-upload-preview"));
  assert.ok(app.includes("data-upload-video"));
  assert.ok(app.includes("sc-upload-layers"));
  assert.ok(app.includes("sc-upload-layer-core"));
  assert.ok(app.includes('event.key === "Enter" || event.key === " "'));
  assert.ok(app.includes('frame.dataset.dragging = "true"'));
});
