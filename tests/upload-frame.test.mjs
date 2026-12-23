import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("uploaded images and videos occupy the full centered 16:9 media canvas without circular clipping", async () => {
  const css = await read("../upload-frame.css");
  assert.match(css, /\.sc-upload-frame\[data-mode="image"\] \.sc-upload-disc\s*\{[^}]*position:\s*absolute[^}]*inset:\s*0[^}]*border-radius:\s*0/s);
  assert.match(css, /\.sc-upload-frame\[data-mode="image"\] \.sc-upload-disc img\s*\{[^}]*object-fit:\s*cover[^}]*object-position:\s*center/s);
  assert.match(css, /\.sc-upload-frame\[data-mode="image"\] \.sc-upload-disc::before/);
  assert.match(css, /\.sc-upload-frame\[data-mode="image"\] \.sc-upload-disc::after/);
  assert.match(css, /\.sc-upload-frame\[data-mode="video"\] \.sc-upload-disc\s*\{[^}]*position:\s*absolute[^}]*inset:\s*0/s);
  assert.match(css, /\.sc-upload-disc video[^}]*object-fit:\s*cover/s);
  assert.match(css, /display:\s*none/);
});

test("upload frame switches to image and video media modes after selection", async () => {
  const js = await read("../app.js");
  assert.match(js, /frame\.dataset\.mode\s*=\s*"image"/);
  assert.match(js, /frame\.dataset\.mode\s*=\s*"video"/);
  assert.match(js, /preview\.src\s*=\s*url/);
  assert.match(js, /video\.src\s*=\s*url/);
});

test("upload frame source script parses", async () => {
  const path = fileURLToPath(new URL("../app.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
