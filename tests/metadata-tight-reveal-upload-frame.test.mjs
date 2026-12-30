import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../upload-frame.css", import.meta.url), "utf8");

test("Metadata Tight Reveal is a third upload-frame variant beside Standard and Publisher", () => {
  assert.ok(app.includes('StudioUploadFrame(id, "metadata")'));
  assert.ok(app.includes("TIGHT REVEAL"));
  assert.ok(app.includes('data-variant="metadata"'));
});

test("Metadata variant retains the seven nested 5px reveal bands and 16:9 canvas", () => {
  assert.ok(css.includes('.sc-upload-frame[data-variant="metadata"]'));
  for (const inset of ["inset: 0;", "inset: 5px;", "inset: 10px;", "inset: 15px;", "inset: 20px;", "inset: 25px;", "inset: 30px;"]) {
    assert.ok(css.includes(inset), `missing nested reveal band ${inset}`);
  }
  assert.ok(css.includes("aspect-ratio: 16 / 9"));
});

test("Metadata variant keeps shared upload, preview, keyboard and drag/drop hooks", () => {
  assert.ok(app.includes("data-upload-input"));
  assert.ok(app.includes("data-upload-preview"));
  assert.ok(app.includes("data-upload-video"));
  assert.ok(app.includes("sc-upload-tight-reveal-label"));
  assert.ok(app.includes("sc-upload-tight-reveal-layer"));
});
