import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../upload-frame.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("Publisher upload frame is registered as a distinct variant beside the existing frame", () => {
  assert.ok(app.includes('const StudioUploadFrame = (id, variant = "default") => ['));
  assert.ok(app.includes("const StudioUploadFrameVariants"));
  assert.ok(app.includes('StudioUploadFrame(id + "-publisher", "publisher")'));
  assert.ok(app.includes("PUBLISHER VARIANT"));
});

test("Publisher variant carries the ViewTube pair-colored perimeter and circular media preview", () => {
  assert.ok(css.includes('.sc-upload-frame[data-variant="publisher"]'));
  assert.ok(css.includes("conic-gradient"));
  assert.ok(css.includes("68.75cqw"));
  assert.ok(css.includes("border-radius: 50%"));
});

test("Publisher filename badge supports upload/image rails and measured two-line names", () => {
  assert.ok(app.includes('variant === "publisher" ? icon("image") : icon("layers")'));
  assert.ok(app.includes('badge.setAttribute("data-two-line", "true")'));
  assert.ok(css.includes('data-two-line="true"'));
  assert.ok(css.includes("sc-upload-publisher-rail"));
});

test("the existing upload frame remains available and shared eight-tier sizing is unchanged", () => {
  assert.ok(app.includes('StudioUploadFrame(id, "default")'));
  assert.ok(app.includes('const SIZE_TIERS = Object.freeze(["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"])'));
  assert.ok(html.includes("./upload-frame.css"));
});
