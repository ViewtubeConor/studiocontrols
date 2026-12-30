import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../upload-frame.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("Publisher upload frame is registered as a distinct variant beside the existing frame", () => {
  assert.match(app, /StudioUploadFrame\(id, variant = "default"\)/);
  assert.match(app, /StudioUploadFrameVariants/);
  assert.match(app, /StudioUploadFrame\(id \+ "-publisher", "publisher"\)/);
  assert.match(app, /PUBLISHER VARIANT/);
});

test("Publisher variant carries the ViewTube pair-colored perimeter and circular media preview", () => {
  assert.match(css, /\.sc-upload-frame\[data-variant="publisher"\]/);
  assert.match(css, /conic-gradient/);
  assert.match(css, /68\.75cqw/);
  assert.match(css, /border-radius:\s*50%/);
});

test("Publisher filename badge supports upload/image rails and measured two-line names", () => {
  assert.match(app, /icon\("image"\)/);
  assert.match(app, /data-two-line/);
  assert.match(css, /data-two-line="true"/);
  assert.match(css, /sc-upload-publisher-rail/);
});

test("the existing upload frame remains available and shared eight-tier sizing is unchanged", () => {
  assert.match(app, /StudioUploadFrame\(id, "default"\)/);
  assert.match(app, /const SIZE_TIERS = Object\.freeze\(\["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"\]\)/);
  assert.ok(html.includes("./upload-frame.css"));
});
